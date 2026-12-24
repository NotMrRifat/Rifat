/**
 * Omar Faruk Miah — Achievements Gallery Engine (v2.0)
 * 5-state 3D overlapping deck, auto-slide progress bar, 1-click Copy ID,
 * Verified Credential links, category filters & split-pane lightbox.
 */
(function () {
  'use strict';

  const DATA = window.ACHIEVEMENTS_DATA;
  if (!DATA || !Array.isArray(DATA.items) || !DATA.items.length) return;

  const ITEMS = DATA.items;
  const CATS = DATA.categories || [];
  const AUTO_MS = 3200;

  const getLang = () => ((document.documentElement.getAttribute('lang') || 'en').toLowerCase().startsWith('bn') ? 'bn' : 'en');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  const certSvg = `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="24" cy="19" r="11"/>
    <path d="M18 28l-2 14 8-4.2L32 42l-2-14"/>
    <path d="M24 13l1.7 3.5 3.9.6-2.8 2.7.7 3.8-3.5-1.8-3.5 1.8.7-3.8-2.8-2.7 3.9-.6z"/>
  </svg>`;

  const copyIcon = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
  const checkIcon = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><polyline points="20 6 9 17 4 12"/></svg>`;

  function showMiniToast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(showMiniToast._t);
    showMiniToast._t = setTimeout(() => t.classList.remove('show'), 2200);
  }

  function copyCredential(text, btn) {
    const done = () => {
      const orig = btn.dataset.origLabel || btn.innerHTML;
      if (!btn.dataset.origLabel) btn.dataset.origLabel = orig;
      btn.classList.add('is-copied');
      btn.innerHTML = `${checkIcon}<span>${getLang() === 'bn' ? 'কপি হয়েছে!' : 'Copied!'}</span>`;
      showMiniToast(`Copied ID: ${text}`);
      setTimeout(() => {
        btn.classList.remove('is-copied');
        btn.innerHTML = orig;
      }, 1700);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    cb();
  }

  function bindCopyButtons(root) {
    root.querySelectorAll('[data-copy-cred]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        copyCredential(btn.dataset.copyCred, btn);
      });
    });
  }

  function makeImageHtml(item, lang, eager) {
    const loc = item[lang] || item.en;
    const fileName = item.image.split('/').pop();
    return `
      <div class="ach-frame">
        <img src="${esc(item.image)}" alt="${esc(loc.title)}" loading="${eager ? 'eager' : 'lazy'}" decoding="async"
             onerror="this.style.display='none';var p=this.nextElementSibling;if(p)p.style.display='flex';"/>
        <div class="ach-placeholder" style="display:none">
          ${certSvg}
          <strong>${esc(loc.shortTitle || loc.title)}</strong>
          <span>${esc(fileName)}</span>
        </div>
      </div>`;
  }

  /* ── Shared Split-Pane Lightbox Modal ──────────────────────── */
  let modalEl = null;
  let activeModalList = ITEMS;
  let activeModalIdx = 0;

  function ensureModal() {
    if (modalEl) return modalEl;
    modalEl = document.createElement('div');
    modalEl.id = 'ach-modal';
    modalEl.className = 'ach-modal-overlay';
    modalEl.setAttribute('role', 'dialog');
    modalEl.setAttribute('aria-modal', 'true');
    modalEl.setAttribute('aria-label', 'Certificate details');
    modalEl.innerHTML = `<div class="ach-modal-dialog" id="ach-modal-dialog"></div>`;
    document.body.appendChild(modalEl);

    modalEl.addEventListener('click', (e) => { if (e.target === modalEl) closeModal(); });
    document.addEventListener('keydown', (e) => {
      if (!modalEl.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeModal();
      else if (e.key === 'ArrowLeft') stepModal(-1);
      else if (e.key === 'ArrowRight') stepModal(1);
    });
    return modalEl;
  }

  function renderModal() {
    const el = ensureModal();
    const dialog = el.querySelector('#ach-modal-dialog');
    const item = activeModalList[activeModalIdx];
    if (!item || !dialog) return;
    const lang = getLang();
    const loc = item[lang] || item.en;

    const extras = [];
    if (item.regNo) {
      extras.push(`<div class="ach-info-cell"><small>${lang === 'bn' ? 'রেজিস্ট্রেশন নং' : 'Reg No'}</small><span>${esc(item.regNo)}</span></div>`);
    }
    if (item.group) {
      extras.push(`<div class="ach-info-cell"><small>${lang === 'bn' ? 'সিরিজ' : 'Series'}</small><span>${esc(item.group)}</span></div>`);
    }

    const credBoxHtml = (item.credentialId && item.verifyUrl) ? `
      <div class="ach-modal-cred-box">
        <small style="font-family:var(--fmono);font-size:0.64rem;text-transform:uppercase;color:#4ade80;letter-spacing:0.06em">
          ${lang === 'bn' ? '✓ ভেরিফায়েড ক্রেডেনশিয়াল আইডি' : '✓ Verified Credential ID'}
        </small>
        <div class="ach-modal-cred-row">
          <code>${esc(item.credentialId)}</code>
          <div style="display:inline-flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="ach-copy-btn" data-copy-cred="${esc(item.credentialId)}">${copyIcon}<span>${lang === 'bn' ? 'আইডি কপি' : 'Copy ID'}</span></button>
            <a class="ach-verify-link" href="${esc(item.verifyUrl)}" target="_blank" rel="noopener noreferrer">${lang === 'bn' ? 'ভেরিফাই ↗' : 'Verify ↗'}</a>
          </div>
        </div>
      </div>`
      : (item.credentialId ? `
        <div class="ach-modal-cred-box">
          <small style="font-family:var(--fmono);font-size:0.64rem;text-transform:uppercase;color:var(--accent-bright,var(--accent))">${lang === 'bn' ? 'ক্রেডেনশিয়াল আইডি' : 'Credential ID'}</small>
          <div class="ach-modal-cred-row">
            <code>${esc(item.credentialId)}</code>
            <button type="button" class="ach-copy-btn" data-copy-cred="${esc(item.credentialId)}">${copyIcon}<span>${lang === 'bn' ? 'আইডি কপি' : 'Copy ID'}</span></button>
          </div>
        </div>` : '');

    dialog.innerHTML = `
      <button type="button" class="ach-modal-close" aria-label="Close certificate popup">&times;</button>
      <div class="ach-modal-grid">
        <div class="ach-modal-media">${makeImageHtml(item, lang, true)}</div>
        <div class="ach-modal-side">
          <span class="ach-modal-kicker">${esc(loc.categoryLabel)}</span>
          <h2>${esc(loc.title)}</h2>
          <p class="ach-modal-desc">${esc(loc.description)}</p>
          <div class="ach-modal-info">
            <div class="ach-info-cell"><small>${lang === 'bn' ? 'আয়োজক' : 'Issuer'}</small><span>${esc(loc.issuer)}</span></div>
            <div class="ach-info-cell"><small>${lang === 'bn' ? 'তারিখ' : 'Date'}</small><span>${esc(loc.date)}</span></div>
            <div class="ach-info-cell"><small>${lang === 'bn' ? 'ধরন' : 'Type'}</small><span>${esc(loc.type)}</span></div>
            ${extras.join('')}
          </div>
          ${credBoxHtml}
          <div class="ach-modal-actions">
            <span style="font-family:var(--fmono);font-size:0.7rem;color:var(--ink-dim)">${String(activeModalIdx + 1).padStart(2, '0')} / ${String(activeModalList.length).padStart(2, '0')}</span>
            <div class="ach-modal-nav">
              <button type="button" class="ach-modal-btn" data-ach-step="-1">&larr; ${lang === 'bn' ? 'আগেরটি' : 'Prev'}</button>
              <button type="button" class="ach-modal-btn" data-ach-step="1">${lang === 'bn' ? 'পরেরটি' : 'Next'} &rarr;</button>
            </div>
          </div>
        </div>
      </div>
    `;

    dialog.querySelector('.ach-modal-close').addEventListener('click', closeModal);
    dialog.querySelectorAll('[data-ach-step]').forEach((btn) => {
      btn.addEventListener('click', () => stepModal(Number(btn.dataset.achStep)));
    });
    bindCopyButtons(dialog);
  }

  function openModal(list, idx) {
    activeModalList = list;
    activeModalIdx = ((idx % list.length) + list.length) % list.length;
    renderModal();
    ensureModal().classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function stepModal(delta) {
    activeModalIdx = ((activeModalIdx + delta) % activeModalList.length + activeModalList.length) % activeModalList.length;
    renderModal();
  }

  function closeModal() {
    if (!modalEl) return;
    modalEl.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  /* ── Homepage 5-State 3D Overlapping Card Deck ─────────────── */
  function initCarousel() {
    const wrap = document.getElementById('achievements-carousel');
    if (!wrap) return;

    const lang = getLang();
    const list = ITEMS;
    const total = list.length;
    let current = 0;
    let timer = null;
    let paused = false;
    let touchStartX = 0;

    wrap.innerHTML = `
      <div class="ach-stage" id="ach-stage">
        ${list.map((item, i) => {
          const loc = item[lang] || item.en;
          return `
            <div class="ach-slide" data-ach-idx="${i}" role="button" tabindex="0" aria-label="${esc(loc.title)}">
              <div class="ach-slide-top">
                <span class="ach-pill-tag">${esc(item.year)}</span>
                ${item.verifyUrl ? `<span class="ach-pill-tag is-verified">&#10003; Verified</span>` : (item.featured ? `<span class="ach-pill-tag">Featured</span>` : '')}
              </div>
              ${makeImageHtml(item, lang, i < 3)}
              <div class="ach-hover-cap">
                <strong>${esc(loc.shortTitle || loc.title)}</strong>
                <span>${esc(loc.issuer)} &middot; ${lang === 'bn' ? 'বিস্তারিত দেখতে ক্লিক করুন' : 'Click to enlarge & verify'}</span>
              </div>
            </div>`;
        }).join('')}
        <button type="button" class="ach-nav-btn prev" id="ach-prev" aria-label="Previous certificate">&#8249;</button>
        <button type="button" class="ach-nav-btn next" id="ach-next" aria-label="Next certificate">&#8250;</button>
      </div>

      <div class="ach-control-bar">
        <div class="ach-meta-top">
          <span class="ach-counter" id="ach-counter">01 / ${String(total).padStart(2, '0')}</span>
          <span id="ach-meta-cat"></span>
        </div>
        <div class="ach-active-meta" id="ach-active-meta"></div>
        <div class="ach-quick-verify" id="ach-quick-verify"></div>
        <div class="ach-progress-track"><div class="ach-progress-fill" id="ach-progress-fill"></div></div>
        <div class="ach-dots" id="ach-dots">
          ${list.map((_, i) => `<button type="button" class="ach-dot" data-ach-dot="${i}" aria-label="Show certificate ${i + 1}"></button>`).join('')}
        </div>
      </div>
    `;

    const slides = Array.from(wrap.querySelectorAll('.ach-slide'));
    const dots = Array.from(wrap.querySelectorAll('.ach-dot'));
    const meta = wrap.querySelector('#ach-active-meta');
    const metaCat = wrap.querySelector('#ach-meta-cat');
    const counter = wrap.querySelector('#ach-counter');
    const quickVerify = wrap.querySelector('#ach-quick-verify');
    const progFill = wrap.querySelector('#ach-progress-fill');
    const prevBtn = wrap.querySelector('#ach-prev');
    const nextBtn = wrap.querySelector('#ach-next');

    function resetProgress() {
      if (!progFill) return;
      progFill.style.transition = 'none';
      progFill.style.width = '0%';
      void progFill.offsetWidth;
      if (!paused && !document.hidden) {
        progFill.style.transition = `width ${AUTO_MS}ms linear`;
        progFill.style.width = '100%';
      }
    }

    function update() {
      const prevIdx = (current - 1 + total) % total;
      const nextIdx = (current + 1) % total;
      const farPrevIdx = (current - 2 + total) % total;
      const farNextIdx = (current + 2) % total;

      slides.forEach((s, i) => {
        s.classList.remove('is-center', 'is-prev', 'is-next', 'is-far-prev', 'is-far-next');
        if (i === current) s.classList.add('is-center');
        else if (i === prevIdx) s.classList.add('is-prev');
        else if (i === nextIdx) s.classList.add('is-next');
        else if (i === farPrevIdx) s.classList.add('is-far-prev');
        else if (i === farNextIdx) s.classList.add('is-far-next');
      });

      dots.forEach((d, i) => d.classList.toggle('is-active', i === current));

      const item = list[current];
      const loc = item[lang] || item.en;
      if (counter) counter.textContent = `${String(current + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      if (metaCat) metaCat.textContent = loc.categoryLabel;
      if (meta) {
        meta.innerHTML = `<strong>${esc(loc.shortTitle || loc.title)}</strong><span>${esc(loc.issuer)} &middot; ${esc(loc.date)}</span>`;
      }
      if (quickVerify) {
        if (item.credentialId && item.verifyUrl) {
          quickVerify.innerHTML = `
            <button type="button" class="ach-copy-btn" data-copy-cred="${esc(item.credentialId)}">${copyIcon}<span>${esc(item.credentialId)}</span></button>
            <a class="ach-verify-link" href="${esc(item.verifyUrl)}" target="_blank" rel="noopener noreferrer">${lang === 'bn' ? 'ভেরিফাই ↗' : 'Verify ↗'}</a>`;
          bindCopyButtons(quickVerify);
        } else {
          quickVerify.innerHTML = '';
        }
      }
    }

    function go(delta) {
      current = (current + delta + total) % total;
      update();
      resetProgress();
    }

    function stopAuto() {
      if (timer) { clearInterval(timer); timer = null; }
      if (progFill) { progFill.style.transition = 'none'; progFill.style.width = '0%'; }
    }

    function startAuto() {
      stopAuto();
      if (paused || document.hidden) return;
      resetProgress();
      timer = setInterval(() => {
        if (modalEl && modalEl.classList.contains('is-open')) return;
        go(1);
      }, AUTO_MS);
    }

    slides.forEach((s, i) => {
      s.addEventListener('click', () => {
        if (i === current) openModal(list, i);
        else { current = i; update(); startAuto(); }
      });
      s.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (i === current) openModal(list, i);
          else { current = i; update(); startAuto(); }
        }
      });
    });

    dots.forEach((d, i) => d.addEventListener('click', () => {
      current = i; update(); startAuto();
    }));

    prevBtn.addEventListener('click', () => { go(-1); startAuto(); });
    nextBtn.addEventListener('click', () => { go(1); startAuto(); });

    wrap.addEventListener('mouseenter', () => { paused = true; stopAuto(); });
    wrap.addEventListener('mouseleave', () => { paused = false; startAuto(); });
    wrap.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
      paused = true;
      stopAuto();
    }, { passive: true });
    wrap.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
      paused = false;
      startAuto();
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopAuto();
      else startAuto();
    });

    update();
    startAuto();
  }

  /* ── Dedicated achievements.html Page Grid, Search & Multi-Category Filters ── */
  function initGridPage() {
    const grid = document.getElementById('ach-grid');
    const filtersWrap = document.getElementById('ach-filters');
    const searchInput = document.getElementById('ach-search');
    const searchClear = document.getElementById('ach-search-clear');
    if (!grid) return;

    const lang = getLang();
    let activeCat = 'all';
    let query = '';

    const hasCat = (item, key) => {
      if (key === 'all') return true;
      const list = Array.isArray(item.categories) ? item.categories : [item.category];
      return list.includes(key);
    };

    const matchesQuery = (item, q) => {
      if (!q) return true;
      const cats = (Array.isArray(item.categories) ? item.categories : [item.category]).join(' ');
      const hay = [
        item.en?.title, item.en?.shortTitle, item.en?.issuer, item.en?.date, item.en?.type, item.en?.description, item.en?.categoryLabel,
        item.bn?.title, item.bn?.shortTitle, item.bn?.issuer, item.bn?.date, item.bn?.type, item.bn?.description, item.bn?.categoryLabel,
        item.credentialId, item.regNo, item.year, item.group, cats
      ].filter(Boolean).join(' ').toLowerCase();
      return hay.includes(q);
    };

    const totalEl = document.getElementById('ach-stat-total');
    const featEl = document.getElementById('ach-stat-featured');
    const catEl = document.getElementById('ach-stat-cats');
    if (totalEl) totalEl.textContent = String(ITEMS.length);
    if (featEl) featEl.textContent = String(ITEMS.filter((x) => x.featured).length);
    if (catEl) catEl.textContent = String(Math.max(1, CATS.length - 1));

    if (filtersWrap) {
      filtersWrap.innerHTML = CATS.map((c) => {
        const count = ITEMS.filter((x) => hasCat(x, c.key)).length;
        return `<button type="button" class="ach-filter-btn${c.key === activeCat ? ' is-active' : ''}" data-ach-cat="${esc(c.key)}">${esc(c[lang] || c.en)} (${count})</button>`;
      }).join('');
      filtersWrap.querySelectorAll('.ach-filter-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeCat = btn.dataset.achCat;
          filtersWrap.querySelectorAll('.ach-filter-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
          renderGrid();
        });
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        query = searchInput.value.trim().toLowerCase();
        if (searchClear) searchClear.hidden = !query;
        renderGrid();
      });
    }
    if (searchClear && searchInput) {
      searchClear.addEventListener('click', () => {
        searchInput.value = '';
        query = '';
        searchClear.hidden = true;
        searchInput.focus();
        renderGrid();
      });
    }

    function renderGrid() {
      const filtered = ITEMS.filter((x) => hasCat(x, activeCat) && matchesQuery(x, query));
      if (!filtered.length) {
        grid.innerHTML = `<div class="ach-empty-state"><strong>${lang === 'bn' ? 'কোনো সার্টিফিকেট পাওয়া যায়নি' : 'No matching certificates found'}</strong><span>${lang === 'bn' ? 'অন্য কোনো শব্দ লিখে খুঁজুন বা All ক্যাটাগরি নির্বাচন করুন।' : 'Try another keyword or switch back to the All category.'}</span></div>`;
        return;
      }
      grid.innerHTML = filtered.map((item, i) => {
        const loc = item[lang] || item.en;
        const leftBadge = item.group ? item.group : (item.featured ? (lang === 'bn' ? 'ফিচার্ড' : 'Featured') : item.year);
        const rightBadge = item.verifyUrl ? `<span class="ach-pill-tag is-verified">&#10003; Verified</span>` : '';
        const credActions = (item.credentialId && item.verifyUrl) ? `
          <div class="ach-card-cred">
            <button type="button" class="ach-copy-btn" data-copy-cred="${esc(item.credentialId)}">${copyIcon}<span>${lang === 'bn' ? 'আইডি কপি' : 'Copy ID'}</span></button>
            <a class="ach-verify-link" href="${esc(item.verifyUrl)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">${lang === 'bn' ? 'ভেরিফাই ↗' : 'Verify ↗'}</a>
          </div>` : '';
        const itemCats = (Array.isArray(item.categories) ? item.categories : [item.category])
          .map((ck) => CATS.find((c) => c.key === ck))
          .filter(Boolean)
          .slice(0, 3)
          .map((c) => `<span class="ach-mini-cat">${esc(c[lang] || c.en)}</span>`)
          .join('');
        return `
          <article class="ach-card" data-ach-open="${i}" role="button" tabindex="0" aria-label="${esc(loc.title)}">
            <div class="ach-card-media">
              <div class="ach-card-badges">
                <span class="ach-pill-tag">${esc(leftBadge)}</span>
                ${rightBadge}
              </div>
              ${makeImageHtml(item, lang, i < 3)}
              <div class="ach-hover-cap">
                <strong>${esc(loc.shortTitle || loc.title)}</strong>
                <span>${lang === 'bn' ? 'বিস্তারিত দেখতে ক্লিক করুন' : 'Click to enlarge & view details'}</span>
              </div>
            </div>
            <div class="ach-card-body">
              <div class="ach-card-meta">${esc(loc.issuer)}</div>
              <h3>${esc(loc.title)}</h3>
              <p>${esc(loc.description)}</p>
              ${itemCats ? `<div class="ach-mini-cats">${itemCats}</div>` : ''}
              ${credActions}
              <div class="ach-card-foot">
                <span>${esc(loc.date)}</span>
                <strong>${lang === 'bn' ? 'বিস্তারিত &rarr;' : 'Inspect &rarr;'}</strong>
              </div>
            </div>
          </article>`;
      }).join('');

      bindCopyButtons(grid);
      grid.querySelectorAll('[data-ach-open]').forEach((card) => {
        const idx = Number(card.dataset.achOpen);
        card.addEventListener('click', () => openModal(filtered, idx));
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openModal(filtered, idx);
          }
        });
      });
    }

    renderGrid();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initCarousel();
    initGridPage();
  });

  window.addEventListener('omar:langchange', () => {
    const car = document.getElementById('achievements-carousel');
    if (car) car.innerHTML = '';
    const flt = document.getElementById('ach-filters');
    if (flt) flt.innerHTML = '';
    initCarousel();
    initGridPage();
  });
})();
