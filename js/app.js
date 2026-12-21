/* ==========================================================================
   Projects Hub Interactive Renderer, Filters, Search, Theme & Details Modal
   ========================================================================== */

(function () {
  'use strict';

  const THEME_KEY = 'hub_theme';
  const catalog = Array.isArray(window.PROJECTS_CATALOG) ? window.PROJECTS_CATALOG : [];
  const devContact = window.DEVELOPER_CONTACT || null;

  const CONTACT_ICONS = {
    whatsapp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`
  };

  function renderDeveloperContact() {
    const host = document.getElementById('developer-contact-grid');
    if (!host || !devContact || !Array.isArray(devContact.channels)) return;

    host.innerHTML = devContact.channels
      .map(
        (ch) => `
          <article class="contact-card">
            <div class="contact-card-head">
              <span class="contact-ico is-${escapeHtml(ch.accent || 'indigo')}" aria-hidden="true">
                ${CONTACT_ICONS[ch.id] || CONTACT_ICONS.github}
              </span>
              <div>
                <h3 class="contact-card-title">${escapeHtml(ch.label)}</h3>
                <p class="contact-card-handle" dir="ltr" style="text-align:right;">${escapeHtml(ch.handle)}</p>
              </div>
            </div>
            <div class="contact-card-actions">
              <a href="${escapeHtml(ch.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" style="flex:1;">
                مراسلة / فتح الحساب
              </a>
              ${ch.rawNumber ? `<button type="button" class="btn btn-secondary btn-sm" data-copy-contact="${escapeHtml(ch.rawNumber)}">نسخ الرقم</button>` : ''}
            </div>
          </article>
        `
      )
      .join('');

    host.querySelectorAll('[data-copy-contact]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const val = btn.getAttribute('data-copy-contact') || '';
        try {
          await navigator.clipboard.writeText(val);
          showToast('تم نسخ رقم الواتساب');
        } catch (_) {
          showToast('تعذر النسخ التلقائي');
        }
      });
    });
  }

  let activeCategory = 'الكل';
  let searchQuery = '';
  let toastTimer = null;

  function escapeHtml(val) {
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('visible'), 2500);
  }

  function applyTheme(next) {
    const clean = next === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', clean);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', clean === 'light' ? '#F8FAFC' : '#090D16');
    try {
      localStorage.setItem(THEME_KEY, clean);
    } catch (_) {}
  }

  function renderStats() {
    const projectsCountEl = document.getElementById('stat-projects-count');
    const platformsCountEl = document.getElementById('stat-platforms-count');
    const latestEl = document.getElementById('stat-latest-release');

    const platformSet = new Set();
    catalog.forEach((p) => (p.platforms || []).forEach((pl) => platformSet.add(pl)));

    if (projectsCountEl) projectsCountEl.textContent = String(catalog.length);
    if (platformsCountEl) platformsCountEl.textContent = String(platformSet.size || 1);
    if (latestEl && catalog[0]) {
      latestEl.textContent = `${catalog[0].title} — ${catalog[0].version}`;
    }
  }

  function renderCategoryFilters() {
    const container = document.getElementById('category-filters');
    if (!container) return;

    const cats = ['الكل', ...Array.from(new Set(catalog.map((p) => p.category).filter(Boolean)))];
    container.innerHTML = cats
      .map(
        (cat) => `
          <button type="button" class="filter-chip ${cat === activeCategory ? 'is-active' : ''}" data-category="${escapeHtml(cat)}">
            ${escapeHtml(cat)}
          </button>
        `
      )
      .join('');

    container.querySelectorAll('[data-category]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-category') || 'الكل';
        renderCategoryFilters();
        renderProjects();
      });
    });
  }

  function matchesProject(p) {
    if (activeCategory !== 'الكل' && p.category !== activeCategory) return false;
    if (!searchQuery) return true;
    const hay = [
      p.title,
      p.tagline,
      p.description,
      p.category,
      p.version,
      ...(p.platforms || []),
      ...(p.features || [])
    ]
      .join(' ')
      .toLowerCase();
    return hay.includes(searchQuery.toLowerCase());
  }

  function openProjectModal(project) {
    const backdrop = document.getElementById('project-modal');
    const content = document.getElementById('modal-content');
    if (!backdrop || !content || !project) return;

    const dlUrl = project.primaryDownload?.url || '#';
    content.innerHTML = `
      <div class="project-card-top" style="margin-bottom:14px;">
        <img class="project-icon" src="${escapeHtml(project.icon)}" alt="${escapeHtml(project.title)}" />
        <div class="project-head-copy">
          <div class="project-badges">
            <span class="badge badge-live">${escapeHtml(project.status)}</span>
            <span class="badge badge-ver">${escapeHtml(project.version)}</span>
            <span class="badge">${escapeHtml(project.category)}</span>
          </div>
          <h2 id="modal-project-title" class="project-title">${escapeHtml(project.title)}</h2>
          <p class="project-tagline">${escapeHtml(project.tagline)}</p>
        </div>
      </div>

      <p style="margin:0 0 14px;font-size:0.9rem;color:var(--text-secondary);line-height:1.75;">
        ${escapeHtml(project.description)}
      </p>

      <div class="project-meta-row" style="margin-bottom:14px;">
        <span>الحجم: <strong class="mono">${escapeHtml(project.size)}</strong></span>
        <span>التحديث: <strong class="mono">${escapeHtml(project.updatedAt)}</strong></span>
        <span>المنصات: <strong>${escapeHtml((project.platforms || []).join(' • '))}</strong></span>
      </div>

      <strong style="display:block;font-size:0.9rem;margin-bottom:8px;">أبرز المميزات</strong>
      <ul class="project-features" style="margin-bottom:18px;">
        ${(project.features || []).map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
      </ul>

      <div class="project-actions">
        <a href="${escapeHtml(dlUrl)}" class="btn btn-primary" download>
          <span>${escapeHtml(project.primaryDownload?.label || 'تحميل مباشر')}</span>
        </a>
        <div class="project-secondary-row">
          <button type="button" class="btn btn-secondary btn-sm" id="modal-copy-dl-btn">نسخ رابط التحميل</button>
          ${(project.secondaryLinks || [])
            .slice(0, 1)
            .map(
              (l) => `
                <a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                  ${escapeHtml(l.label)}
                </a>
              `
            )
            .join('')}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:4px;">
          ${(project.secondaryLinks || [])
            .slice(1)
            .map(
              (l) => `
                <a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer" class="badge">
                  ${escapeHtml(l.label)} ↗
                </a>
              `
            )
            .join('')}
        </div>
      </div>
    `;

    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');

    document.getElementById('modal-copy-dl-btn')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(dlUrl);
        showToast('تم نسخ رابط التحميل المباشر');
      } catch (_) {
        showToast('تعذر النسخ التلقائي، يمكنك استخدام زر التحميل مباشرة');
      }
    });
  }

  function closeProjectModal() {
    const backdrop = document.getElementById('project-modal');
    if (!backdrop) return;
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
  }

  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    const empty = document.getElementById('empty-state');
    if (!grid || !empty) return;

    const list = catalog.filter(matchesProject);
    if (!list.length) {
      grid.innerHTML = '';
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    grid.innerHTML = list
      .map((p) => {
        const webLink = (p.secondaryLinks || []).find((l) => l.url && l.label.includes('ويب'));
        return `
          <article class="project-card">
            <div class="project-card-top">
              <img class="project-icon" src="${escapeHtml(p.icon)}" alt="${escapeHtml(p.title)}" />
              <div class="project-head-copy">
                <div class="project-badges">
                  <span class="badge badge-live">${escapeHtml(p.status)}</span>
                  <span class="badge badge-ver">${escapeHtml(p.version)}</span>
                </div>
                <h3 class="project-title">${escapeHtml(p.title)}</h3>
                <p class="project-tagline">${escapeHtml(p.tagline)}</p>
              </div>
            </div>

            <div class="project-meta-row">
              <span>الحجم: <strong class="mono">${escapeHtml(p.size)}</strong></span>
              <span>التحديث: <strong class="mono">${escapeHtml(p.updatedAt)}</strong></span>
              <span>${escapeHtml((p.platforms || []).join(' • '))}</span>
            </div>

            <ul class="project-features">
              ${(p.features || []).slice(0, 3).map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
            </ul>

            <div class="project-actions">
              <a href="${escapeHtml(p.primaryDownload?.url || '#')}" class="btn btn-primary" download>
                <span>${escapeHtml(p.primaryDownload?.label || 'تحميل مباشر')}</span>
              </a>
              <div class="project-secondary-row">
                ${webLink
                  ? `<a href="${escapeHtml(webLink.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">${escapeHtml(webLink.label)}</a>`
                  : `<span class="badge">${escapeHtml(p.category)}</span>`}
                <button type="button" class="btn btn-ghost btn-sm" data-open-project="${escapeHtml(p.id)}">التفاصيل والمميزات</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    grid.querySelectorAll('[data-open-project]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.getAttribute('data-open-project');
        const found = catalog.find((item) => item.id === pid);
        if (found) openProjectModal(found);
      });
    });
  }

  function init() {
    let savedTheme = 'dark';
    try {
      savedTheme = localStorage.getItem(THEME_KEY) || 'dark';
    } catch (_) {}
    applyTheme(savedTheme);

    document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      applyTheme(cur === 'light' ? 'dark' : 'light');
    });

    const searchInput = document.getElementById('project-search');
    searchInput?.addEventListener('input', () => {
      searchQuery = String(searchInput.value || '').trim();
      renderProjects();
    });

    document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
      activeCategory = 'الكل';
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      renderCategoryFilters();
      renderProjects();
    });

    const modalBackdrop = document.getElementById('project-modal');
    modalBackdrop?.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeProjectModal();
    });
    document.getElementById('modal-close-btn')?.addEventListener('click', closeProjectModal);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeProjectModal();
    });

    renderStats();
    renderCategoryFilters();
    renderProjects();
    renderDeveloperContact();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
