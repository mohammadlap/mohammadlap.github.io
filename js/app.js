/* ==========================================================================
   Projects Hub Interactive Renderer, Filters, Search, Theme & Details Modal
   ========================================================================== */

(function () {
  'use strict';

  const THEME_KEY = 'hub_theme';
  const catalog = Array.isArray(window.PROJECTS_CATALOG) ? window.PROJECTS_CATALOG : [];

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
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
