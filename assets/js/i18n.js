/* ============================================================
   OMAR FARUK MIAH (RIFAT HASSAN) — ZERO-LAG BILINGUAL ENGINE v2.0
   - Smart first-visit auto-detection (URL → ?lang → saved choice → browser locale/timezone)
   - Zero-lag targeted MutationObserver (only inspects newly added nodes, debounced)
   - Instant verbatim EN ↔ BN switching without reload or stuck elements
   - Syncs hero wordmark data-text & header brand logo cleanly
   ============================================================ */
(function () {
  'use strict';

  const LANG_KEY = 'omar_lang';
  const origText = new WeakMap();
  const origAttrs = new WeakMap();
  const ATTRS = ['placeholder', 'title', 'aria-label', 'data-text'];
  const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'PRE', 'SVG', 'PATH', 'TEXTAREA']);
  const SKIP_CLASSES = [
    'code-view', 'term-output', 'term-ascii',
    'lang-switch', 'lang-btn', 'lang-dropdown', 'lang-dd-btn', 'lang-dd-menu', 'lang-dd-item',
    'mmenu-lang-bar', 'cv-lang-switch', 'live-clock'
  ];
  const SKIP_IDS = new Set(['live-bd-clock', 'bball-score', 'bball-best', 'toast']);

  let observer = null;
  let pendingNodes = new Set();
  let flushTimer = null;
  let bnFontLoaded = false;

  function detectInitialLang() {
    // 1. Explicit URL prefix (/bn or /en)
    const p = (window.location.pathname || '').toLowerCase();
    if (p === '/bn' || p.startsWith('/bn/')) return 'bn';
    if (p === '/en' || p.startsWith('/en/')) return 'en';

    // 2. Explicit query parameter (?lang=bn or ?lang=en)
    try {
      const q = (new URLSearchParams(window.location.search).get('lang') || '').toLowerCase();
      if (q === 'bn' || q === 'en') return q;
    } catch (e) {}

    // 3. Saved manual preference on this device (always takes priority!)
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'bn' || saved === 'en') return saved;
    } catch (e) {}

    // 4. Smart first-visit auto-detection (preferred languages + timezone)
    try {
      const langs = Array.isArray(navigator.languages) && navigator.languages.length
        ? navigator.languages
        : [navigator.language || ''];
      for (let i = 0; i < langs.length; i++) {
        if (String(langs[i] || '').toLowerCase().startsWith('bn')) return 'bn';
      }
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      if (tz === 'Asia/Dhaka') return 'bn';
    } catch (e) {}

    return 'en';
  }

  function loadBnFonts() {
    if (bnFontLoaded) return;
    bnFontLoaded = true;
    const id = 'omar-bn-fonts';
    if (document.getElementById(id)) return;
    const link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Anek+Bangla:wght@500;600;700;800&family=Hind+Siliguri:wght@400;500;600;700&display=swap';
    document.head.appendChild(link);
  }

  function shouldSkipEl(el) {
    if (!el || el.nodeType !== 1) return false;
    if (SKIP_TAGS.has(el.tagName)) return true;
    if (el.id && SKIP_IDS.has(el.id)) return true;
    if (el.hasAttribute('data-no-i18n')) return true;
    const cl = el.classList;
    if (cl && cl.length) {
      for (let i = 0; i < SKIP_CLASSES.length; i++) {
        if (cl.contains(SKIP_CLASSES[i])) return true;
      }
    }
    return false;
  }

  function lookupBn(raw) {
    const dict = window.OMAR_I18N_BN;
    if (!dict) return null;
    const trimmed = raw.trim();
    if (!trimmed) return null;
    const hit = dict[trimmed];
    if (!hit) return null;
    const idx = raw.indexOf(trimmed);
    return raw.slice(0, idx) + hit + raw.slice(idx + trimmed.length);
  }

  function translateNode(node, lang) {
    if (!node) return;
    if (node.nodeType === 3) {
      const parent = node.parentElement;
      if (!parent || shouldSkipEl(parent)) return;
      if (lang === 'bn') {
        const cur = node.nodeValue || '';
        const src = origText.has(node) ? origText.get(node) : cur;
        const tr = lookupBn(src);
        if (tr && tr !== cur) {
          if (!origText.has(node)) origText.set(node, src);
          node.nodeValue = tr;
        }
      } else if (origText.has(node)) {
        const orig = origText.get(node);
        if (node.nodeValue !== orig) node.nodeValue = orig;
      }
      return;
    }
    if (node.nodeType !== 1 || shouldSkipEl(node)) return;

    for (let i = 0; i < ATTRS.length; i++) {
      const attr = ATTRS[i];
      if (!node.hasAttribute(attr)) continue;
      const curVal = node.getAttribute(attr) || '';
      let saved = origAttrs.get(node);
      if (lang === 'bn') {
        const srcVal = (saved && saved[attr] !== undefined) ? saved[attr] : curVal;
        const tr = lookupBn(srcVal);
        if (tr && tr !== curVal) {
          if (!saved) { saved = {}; origAttrs.set(node, saved); }
          if (saved[attr] === undefined) saved[attr] = srcVal;
          node.setAttribute(attr, tr);
        }
      } else if (saved && saved[attr] !== undefined) {
        if (curVal !== saved[attr]) node.setAttribute(attr, saved[attr]);
      }
    }

    const ch = node.childNodes;
    for (let i = 0; i < ch.length; i++) {
      translateNode(ch[i], lang);
    }
  }

  function updateControls(lang) {
    const label = lang === 'bn' ? 'বাংলা' : 'EN';
    document.querySelectorAll('[data-lang-current]').forEach((el) => {
      el.textContent = label;
    });
    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      const isAct = btn.getAttribute('data-set-lang') === lang;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    });
    document.querySelectorAll('.brand').forEach((b) => {
      if (b.dataset.noI18n) return;
      b.innerHTML = lang === 'bn'
        ? '<span class="brand-dot"></span>ওমর <span>ফারুক</span>'
        : '<span class="brand-dot"></span>Omar <span>Faruk</span>';
    });
  }

  function syncUrl(lang) {
    if (!window.history || !window.history.replaceState) return;
    if (window.location.protocol === 'file:') return;
    const path = window.location.pathname || '/';
    const stripped = path.replace(/^\/(en|bn)(?=\/|$)/i, '') || '/';
    const nextPath = stripped === '/' ? `/${lang}` : `/${lang}${stripped}`;
    if (window.location.pathname !== nextPath) {
      try {
        window.history.replaceState(null, '', `${nextPath}${window.location.search || ''}${window.location.hash || ''}`);
      } catch (e) {}
    }
  }

  function flushPendingNodes() {
    flushTimer = null;
    if (window.OMAR_LANG !== 'bn' || !pendingNodes.size) {
      pendingNodes.clear();
      return;
    }
    const batch = Array.from(pendingNodes);
    pendingNodes.clear();
    for (let i = 0; i < batch.length; i++) {
      const n = batch[i];
      if (n && n.isConnected) translateNode(n, 'bn');
    }
  }

  function manageObserver(lang) {
    if (lang === 'bn' && document.body && !observer && typeof MutationObserver !== 'undefined') {
      observer = new MutationObserver((mutations) => {
        if (window.OMAR_LANG !== 'bn') return;
        for (let i = 0; i < mutations.length; i++) {
          const added = mutations[i].addedNodes;
          for (let j = 0; j < added.length; j++) {
            const node = added[j];
            if (node.nodeType === 1 && !shouldSkipEl(node)) {
              pendingNodes.add(node);
            }
          }
        }
        if (pendingNodes.size && !flushTimer) {
          flushTimer = setTimeout(flushPendingNodes, 90);
        }
      });
      observer.observe(document.body, { childList: true, subtree: true });
    } else if (lang !== 'bn' && observer) {
      observer.disconnect();
      observer = null;
      pendingNodes.clear();
      if (flushTimer) { clearTimeout(flushTimer); flushTimer = null; }
    }
  }

  function applyLang(lang, opts) {
    const o = opts || {};
    const target = lang === 'bn' ? 'bn' : 'en';
    document.documentElement.setAttribute('lang', target);
    document.documentElement.setAttribute('data-lang', target);
    window.OMAR_LANG = target;

    if (target === 'bn') loadBnFonts();
    if (o.save) {
      try { localStorage.setItem(LANG_KEY, target); } catch (e) {}
    }
    if (o.updateUrl !== false) syncUrl(target);

    if (document.body) {
      translateNode(document.body, target);
    }
    updateControls(target);
    document.documentElement.classList.remove('i18n-pending');

    if (o.emit !== false) {
      window.dispatchEvent(new CustomEvent('omar:langchange', { detail: { lang: target } }));
    }
    manageObserver(target);
  }

  // Public API
  window.getSiteLang = () => window.OMAR_LANG || detectInitialLang();
  window.setSiteLang = (lang) => {
    applyLang(lang, { save: true, updateUrl: true, emit: true });
    document.querySelectorAll('.lang-dropdown.is-open').forEach((d) => d.classList.remove('is-open'));
  };
  window.OMAR_APPLY_I18N = () => applyLang(window.OMAR_LANG || detectInitialLang(), { save: false, updateUrl: false, emit: false });

  // Bootstrap immediately
  const initial = detectInitialLang();
  window.OMAR_LANG = initial;
  document.documentElement.setAttribute('lang', initial);
  document.documentElement.setAttribute('data-lang', initial);
  if (initial === 'bn') loadBnFonts();

  const onReady = () => {
    applyLang(initial, { save: false, updateUrl: true, emit: true });
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onReady);
  } else {
    onReady();
  }
  setTimeout(() => document.documentElement.classList.remove('i18n-pending'), 200);
})();
