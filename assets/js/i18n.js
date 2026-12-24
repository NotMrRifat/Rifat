/* ============================================================
   OMAR FARUK MIAH (RIFAT HASSAN) — ZERO-GLITCH BILINGUAL ENGINE v3.0
   - Defaults to English unless explicit /bn URL, saved choice, or primary browser lang is bn*
   - Clean single reload/navigation on manual language switch (zero partial-translation glitch!)
   - Zero continuous MutationObserver lag: runs targeted passes once after hydration
   - Translates static HTML + dynamic portfolio-data.js cards (projects, tools, bots, ventures)
   ============================================================ */
(function () {
  'use strict';

  const LANG_KEY = 'omar_lang';
  const ATTRS = ['placeholder', 'title', 'aria-label', 'data-text'];
  const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'PRE', 'SVG', 'PATH', 'TEXTAREA']);
  const SKIP_CLASSES = [
    'code-view', 'term-output', 'term-ascii',
    'lang-dropdown', 'lang-dd-btn', 'lang-dd-menu', 'lang-dd-item',
    'cv-lang-switch', 'live-clock'
  ];
  const SKIP_IDS = new Set(['live-bd-clock', 'bball-score', 'bball-best', 'toast']);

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

    // 3. Saved manual preference on this device (always honored!)
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'bn' || saved === 'en') return saved;
    } catch (e) {}

    // 4. Only auto-open Bengali if the device's PRIMARY browser language is strictly Bengali
    try {
      const primary = (navigator.language || '').toLowerCase();
      if (primary === 'bn' || primary.startsWith('bn-')) return 'bn';
    } catch (e) {}

    // 5. Default to English for everyone else
    return 'en';
  }

  function loadBnFont() {
    if (bnFontLoaded) return;
    bnFontLoaded = true;
    const id = 'omar-bn-fonts';
    if (document.getElementById(id)) return;
    const link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap';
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

  function translateNode(node) {
    if (!node) return;
    if (node.nodeType === 3) {
      const parent = node.parentElement;
      if (!parent || shouldSkipEl(parent)) return;
      const cur = node.nodeValue || '';
      const tr = lookupBn(cur);
      if (tr && tr !== cur) node.nodeValue = tr;
      return;
    }
    if (node.nodeType !== 1 || shouldSkipEl(node)) return;

    for (let i = 0; i < ATTRS.length; i++) {
      const attr = ATTRS[i];
      if (!node.hasAttribute(attr)) continue;
      const curVal = node.getAttribute(attr) || '';
      const tr = lookupBn(curVal);
      if (tr && tr !== curVal) node.setAttribute(attr, tr);
    }

    const ch = node.childNodes;
    for (let i = 0; i < ch.length; i++) {
      translateNode(ch[i]);
    }
  }

  function translatePortfolioData() {
    const d = window.PORTFOLIO_DATA;
    const dict = window.OMAR_I18N_BN;
    if (!d || !dict || d.__bnTranslated) return;
    d.__bnTranslated = true;
    const tr = (s) => (typeof s === 'string' && dict[s.trim()]) ? dict[s.trim()] : s;
    const trArr = (arr) => Array.isArray(arr) ? arr.map(tr) : arr;

    if (Array.isArray(d.skills)) {
      d.skills.forEach((s) => { s.desc = tr(s.desc); });
    }
    if (Array.isArray(d.tools)) {
      d.tools.forEach((t) => {
        t.title = tr(t.title);
        t.category = tr(t.category);
        t.statusLabel = tr(t.statusLabel);
        t.badgeText = tr(t.badgeText);
        t.description = tr(t.description);
        t.btnText = tr(t.btnText);
      });
    }
    if (Array.isArray(d.projects)) {
      d.projects.forEach((p) => {
        p.title = tr(p.title);
        p.category = tr(p.category);
        p.badge = tr(p.badge);
        p.description = tr(p.description);
        p.challenges = tr(p.challenges);
        p.solutions = tr(p.solutions);
        p.features = trArr(p.features);
      });
    }
    if (Array.isArray(d.bots)) {
      d.bots.forEach((b) => {
        b.name = tr(b.name);
        b.category = tr(b.category);
        b.statusText = tr(b.statusText);
        b.description = tr(b.description);
        b.features = trArr(b.features);
        b.roadmap = tr(b.roadmap);
      });
    }
    if (Array.isArray(d.businesses)) {
      d.businesses.forEach((v) => {
        v.category = tr(v.category);
        v.status = tr(v.status);
        v.overview = tr(v.overview);
        v.services = trArr(v.services);
        if (Array.isArray(v.stats)) {
          v.stats.forEach((st) => {
            st.label = tr(st.label);
            st.val = tr(st.val);
          });
        }
      });
    }
    if (Array.isArray(d.terminalTools)) {
      d.terminalTools.forEach((t) => {
        t.name = tr(t.name);
        t.summary = tr(t.summary);
      });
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

  function syncUrlOnLoad(lang) {
    if (!window.history || !window.history.replaceState) return;
    if (window.location.protocol === 'file:') return;
    const path = window.location.pathname || '/';
    const stripped = path.replace(/^\/(en|bn)(?=\/|$)/i, '') || '/';
    const clean = stripped.replace(/\.html$/i, '') || '/';
    const nextPath = clean === '/' ? `/${lang}` : `/${lang}${clean}`;
    if (window.location.pathname !== nextPath) {
      try {
        window.history.replaceState(null, '', `${nextPath}${window.location.search || ''}${window.location.hash || ''}`);
      } catch (e) {}
    }
  }

  function navigateToLang(target) {
    const lang = target === 'bn' ? 'bn' : 'en';
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    if (window.location.protocol === 'file:') {
      window.location.reload();
      return;
    }
    const path = window.location.pathname || '/';
    const stripped = path.replace(/^\/(en|bn)(?=\/|$)/i, '') || '/';
    const clean = stripped.replace(/\.html$/i, '') || '/';
    const nextPath = clean === '/' ? `/${lang}` : `/${lang}${clean}`;
    window.location.href = `${nextPath}${window.location.search || ''}${window.location.hash || ''}`;
  }

  // Public API
  window.getSiteLang = () => window.OMAR_LANG || detectInitialLang();
  window.setSiteLang = (lang) => {
    const target = lang === 'bn' ? 'bn' : 'en';
    if (target === window.OMAR_LANG && window.location.protocol === 'file:') {
      document.querySelectorAll('.lang-dropdown.is-open').forEach((d) => d.classList.remove('is-open'));
      return;
    }
    navigateToLang(target);
  };
  window.OMAR_APPLY_I18N = () => {
    const l = window.OMAR_LANG || detectInitialLang();
    updateControls(l);
    if (l === 'bn' && document.body) {
      translatePortfolioData();
      translateNode(document.body);
    }
  };

  // Bootstrap immediately before paint
  const initial = detectInitialLang();
  window.OMAR_LANG = initial;
  document.documentElement.setAttribute('lang', initial);
  document.documentElement.setAttribute('data-lang', initial);

  if (initial === 'bn') {
    loadBnFont();
    translatePortfolioData();
  }

  function runPass() {
    updateControls(initial);
    if (initial === 'bn' && document.body) {
      translatePortfolioData();
      translateNode(document.body);
    }
    document.documentElement.classList.remove('i18n-pending');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      syncUrlOnLoad(initial);
      runPass();
      // Two lightweight targeted passes for deferred portfolio-data.js / script.js hydration (NO continuous observer lag!)
      if (initial === 'bn') {
        setTimeout(runPass, 140);
        setTimeout(runPass, 420);
      }
    });
  } else {
    syncUrlOnLoad(initial);
    runPass();
    if (initial === 'bn') {
      setTimeout(runPass, 140);
      setTimeout(runPass, 420);
    }
  }

  // Failsafe so body never stays hidden
  setTimeout(() => document.documentElement.classList.remove('i18n-pending'), 200);
})();
