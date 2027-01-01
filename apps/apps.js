(function () {
  const esc = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const cardHtml = (app, showDetailsBtn) => {
    const tags = (app.highlights || [])
      .map((t) => `<span class="app-tag">${esc(t)}</span>`)
      .join('');
    const detailsBtn = showDetailsBtn
      ? `<button type="button" class="btn btn-quiet app-detail-btn" data-slug="${esc(app.slug)}">About this app</button>`
      : `<a class="app-more" href="/apps/#${esc(app.slug)}">Read more</a>`;
    return `
      <article class="app-card" id="${esc(app.slug)}">
        <div class="app-card-top">
          <span class="label">${esc(app.category || 'Project')}</span>
          <span class="app-status">${esc(app.status || 'Live')}</span>
        </div>
        <h3>${esc(app.title)}</h3>
        <p class="muted">${esc(app.summary)}</p>
        ${tags ? `<div class="app-tags">${tags}</div>` : ''}
        <p class="app-audience"><strong>For:</strong> ${esc(app.audience || 'Students & clinicians')}</p>
        <div class="app-actions">
          <a class="btn" href="${esc(app.url)}">Open app →</a>
          ${detailsBtn}
        </div>
      </article>
    `;
  };

  async function init() {
    const homeGrid = document.getElementById('apps-home-grid');
    const catalogGrid = document.getElementById('apps-catalog-grid');
    if (!homeGrid && !catalogGrid) return;

    let apps = [];
    try {
      const res = await fetch('/apps/apps.json', { cache: 'no-cache' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      apps = await res.json();
    } catch (err) {
      const msg = '<p class="muted">Could not load apps registry right now. Please refresh.</p>';
      if (homeGrid) homeGrid.innerHTML = msg;
      if (catalogGrid) catalogGrid.innerHTML = msg;
      return;
    }

    if (homeGrid) {
      homeGrid.innerHTML = apps.map((a) => cardHtml(a, false)).join('');
    }

    if (catalogGrid) {
      const filtersEl = document.getElementById('apps-filters');
      const searchEl = document.getElementById('apps-search');
      const countEl = document.getElementById('apps-count');
      const modal = document.getElementById('app-modal');
      const modalTitle = document.getElementById('app-modal-title');
      const modalCat = document.getElementById('app-modal-cat');
      const modalBody = document.getElementById('app-modal-body');
      const modalTags = document.getElementById('app-modal-tags');
      const modalAud = document.getElementById('app-modal-aud');
      const modalOpen = document.getElementById('app-modal-open');

      const cats = ['All', ...new Set(apps.map((a) => a.category).filter(Boolean))];
      let activeCat = 'All';
      let term = '';

      const renderFilters = () => {
        if (!filtersEl) return;
        filtersEl.innerHTML = cats
          .map(
            (c) =>
              `<button type="button" class="filter-pill${c === activeCat ? ' is-active' : ''}" data-cat="${esc(c)}">${esc(c)}</button>`
          )
          .join('');
      };

      const renderGrid = () => {
        const q = term.trim().toLowerCase();
        const filtered = apps.filter((a) => {
          const catOk = activeCat === 'All' || a.category === activeCat;
          const hay = `${a.title} ${a.summary} ${a.details || ''} ${a.category || ''} ${(a.highlights || []).join(' ')} ${a.audience || ''}`.toLowerCase();
          return catOk && (!q || hay.includes(q));
        });
        if (countEl) countEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'app' : 'apps'} shown`;
        catalogGrid.innerHTML = filtered.length
          ? filtered.map((a) => cardHtml(a, true)).join('')
          : '<p class="muted">No apps match that filter.</p>';
      };

      const openModal = (slug) => {
        const app = apps.find((a) => a.slug === slug);
        if (!app || !modal) return;
        modalCat.textContent = `${app.category || 'Project'} · ${app.status || 'Live'}`;
        modalTitle.textContent = app.title;
        modalBody.textContent = app.details || app.summary;
        modalTags.innerHTML = (app.highlights || []).map((t) => `<span class="app-tag">${esc(t)}</span>`).join('');
        modalAud.innerHTML = `<strong>Who it's for:</strong> ${esc(app.audience || 'Students & clinicians')}`;
        modalOpen.href = app.url;
        modal.hidden = false;
        document.body.style.overflow = 'hidden';
      };

      const closeModal = () => {
        if (!modal) return;
        modal.hidden = true;
        document.body.style.overflow = '';
      };

      if (filtersEl) {
        filtersEl.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-cat]');
          if (!btn) return;
          activeCat = btn.getAttribute('data-cat');
          renderFilters();
          renderGrid();
        });
      }
      if (searchEl) {
        searchEl.addEventListener('input', () => {
          term = searchEl.value;
          renderGrid();
        });
      }
      catalogGrid.addEventListener('click', (e) => {
        const btn = e.target.closest('.app-detail-btn');
        if (btn) openModal(btn.getAttribute('data-slug'));
      });
      if (modal) {
        modal.addEventListener('click', (e) => {
          if (e.target.closest('[data-close]')) closeModal();
        });
        document.addEventListener('keydown', (e) => {
          if (e.key === 'Escape' && !modal.hidden) closeModal();
        });
      }

      renderFilters();
      renderGrid();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
