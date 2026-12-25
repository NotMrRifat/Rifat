/* ============================================================
   OMAR FARUK MIAH (RIFAT HASSAN) PORTFOLIO — SHARED LAYOUT
   Single source of truth for Theme Persistence, Header, Mobile Drawer & Footer
   ============================================================ */

(function () {
  'use strict';

  // 1. Apply saved accent, mode & corner radius immediately before paint (zero flash)
  const THEME_KEY = 'omar_accent_theme';
  const MODE_KEY = 'omar_site_mode';
  const RADIUS_KEY = 'omar_site_radius';
  try {
    const savedAccent = localStorage.getItem(THEME_KEY);
    if (savedAccent && ['lime', 'violet', 'emerald', 'sunset'].includes(savedAccent)) {
      document.documentElement.setAttribute('data-accent', savedAccent);
    } else {
      document.documentElement.removeAttribute('data-accent');
    }
    const savedMode = localStorage.getItem(MODE_KEY);
    if (savedMode === 'light') {
      document.documentElement.setAttribute('data-mode', 'light');
    } else {
      document.documentElement.removeAttribute('data-mode');
    }
    const savedRadius = localStorage.getItem(RADIUS_KEY);
    if (savedRadius === 'sharp') {
      document.documentElement.setAttribute('data-radius', 'sharp');
    } else {
      document.documentElement.removeAttribute('data-radius');
    }
  } catch (e) { /* ignore storage errors */ }

  // 1b. Apply saved or URL-prefixed language immediately before paint (zero flash)
  const LANG_KEY = 'omar_lang';
  let initialLang = 'en';
  try {
    const lp = (window.location.pathname || '').toLowerCase();
    if (lp === '/bn' || lp.startsWith('/bn/')) {
      initialLang = 'bn';
    } else if (lp === '/en' || lp.startsWith('/en/')) {
      initialLang = 'en';
    } else {
      const q = (new URLSearchParams(window.location.search).get('lang') || '').toLowerCase();
      if (q === 'bn' || q === 'en') {
        initialLang = q;
      } else {
        const savedLang = localStorage.getItem(LANG_KEY);
        if (savedLang === 'bn' || savedLang === 'en') {
          initialLang = savedLang;
        } else {
          initialLang = 'en';
        }
      }
    }
    document.documentElement.setAttribute('lang', initialLang);
    document.documentElement.setAttribute('data-lang', initialLang);
    window.OMAR_LANG = initialLang;
    if (initialLang === 'bn') {
      document.documentElement.classList.add('i18n-pending');
      setTimeout(function () { document.documentElement.classList.remove('i18n-pending'); }, 220);
    }
  } catch (e) { /* ignore errors */ }

  window.OMAR_THEME_KEY = THEME_KEY;
  window.OMAR_MODE_KEY = MODE_KEY;
  window.OMAR_RADIUS_KEY = RADIUS_KEY;
  window.OMAR_LANG_KEY = LANG_KEY;

  function currentPage() {
    const raw = (window.location.pathname || '').replace(/^\/(en|bn)(?=\/|$)/i, '');
    const path = raw.split('/').pop().toLowerCase();
    if (!path) return 'index.html';
    return path.endsWith('.html') ? path : `${path}.html`;
  }

  function renderLayout() {
    const page = currentPage();
    const isHome = page === 'index.html' || page === '';
    const href = (hash, file) => (isHome ? hash : (file || `index.html${hash}`));

    const navItems = [
      { label: 'Home',     link: isHome ? '#top' : 'index.html',       active: isHome },
      { label: 'About',    link: href('#about'),                       active: page === 'about.html' },
      { label: 'Work',     link: href('#work'),                        active: false },
      { label: 'Projects', link: 'projects.html',                      active: page === 'projects.html' },
      { label: 'Bots',     link: 'bots.html',                          active: page === 'bots.html' },
      { label: 'Business',     link: 'business.html',     active: page === 'business.html' },
      { label: 'Achievements', link: 'achievements.html', active: page === 'achievements.html' }
    ];

    const sectionItems = [
      { label: 'Home',         link: isHome ? '#top' : 'index.html', active: isHome, tag: '#',
        icon: '<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>' },
      { label: 'About',        link: href('#about'),                 active: page === 'about.html', tag: '#',
        icon: '<circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6 8-6s8 2 8 6"/>' },
      { label: 'Selected Work',link: href('#work'),                  active: false, tag: '#',
        icon: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 20h8"/>' },
      { label: 'CLI & Tools',  link: href('#terminal'),              active: false, tag: '#',
        icon: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>' },
      { label: 'Achievements', link: href('#achievements'),          active: false, tag: '#',
        icon: '<circle cx="12" cy="9" r="5"/><path d="M9 14l-1.5 7L12 18.5 16.5 21 15 14"/>' }
    ];

    const pageItems = [
      { label: 'All Projects',    link: 'projects.html',     active: page === 'projects.html',     tag: 'Page',
        icon: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>' },
      { label: 'Achievements',    link: 'achievements.html', active: page === 'achievements.html', tag: 'New',
        icon: '<circle cx="12" cy="9" r="5"/><path d="M9 14l-1.5 7L12 18.5 16.5 21 15 14"/>' },
      { label: 'Bots & AI',       link: 'bots.html',         active: page === 'bots.html',         tag: 'Page',
        icon: '<rect x="4" y="8" width="16" height="12" rx="3"/><line x1="12" y1="4" x2="12" y2="8"/><circle cx="9" cy="14" r="1.2"/><circle cx="15" cy="14" r="1.2"/>' },
      { label: 'Ventures',        link: 'business.html',     active: page === 'business.html',     tag: 'Page',
        icon: '<path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 11h6M9 15h6"/>' },
      { label: 'Resume',          link: 'resume.html',       active: page === 'resume.html',       tag: 'PDF',
        icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/>' },
      { label: 'Contact Page',    link: 'contact.html',      active: page === 'contact.html',      tag: 'Page',
        icon: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>' }
    ];

    const renderMenuLink = (item) => `
      <a href="${item.link}"${item.active ? ' class="act"' : ''} onclick="cMM()">
        <span class="mmenu-link-left">
          <span class="mmenu-link-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${item.icon}</svg></span>
          <span>${item.label}</span>
        </span>
        <span class="mmenu-link-tag">${item.active ? 'Active' : item.tag}</span>
      </a>
    `;

    const activeAccent = (() => { try { return localStorage.getItem(THEME_KEY) || ''; } catch (e) { return ''; } })();
    const activeLang = window.OMAR_LANG || initialLang || 'en';
    const swatches = [
      { key: '',        label: 'Cyan',    color: '#38bdf8' },
      { key: 'lime',    label: 'Lime',    color: '#a3e635' },
      { key: 'violet',  label: 'Violet',  color: '#a78bfa' },
      { key: 'emerald', label: 'Emerald', color: '#34d399' },
      { key: 'sunset',  label: 'Sunset',  color: '#fb923c' }
    ];

    const headerHtml = `
      <a href="${isHome ? '#top' : 'index.html'}" class="brand" aria-label="Omar Faruk (Rifat Hassan)"><span class="brand-dot"></span>Omar <span>Faruk</span></a>
      <nav aria-label="Primary Navigation">
        <ul class="nav-links">
          ${navItems.map((item) => `<li><a href="${item.link}"${item.active ? ' class="active"' : ''}>${item.label}</a></li>`).join('')}
        </ul>
      </nav>
      <div class="header-actions">
        <a href="resume.html" class="nav-resume-btn">Resume</a>
        <button type="button" class="icon-btn" id="motion-toggle" aria-label="Pause background motion" title="Pause / Resume motion">
          <svg id="motion-icon-pause" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>
          <svg id="motion-icon-play" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style="display:none"><polygon points="6,4 20,12 6,20"/></svg>
        </button>
        <a href="contact.html" class="pill-cta header-cta-hide">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          Let's talk
        </a>
                <div class="lang-dropdown" id="header-lang-dd">
          <button type="button" class="lang-dd-btn" id="header-lang-btn" aria-haspopup="true" aria-expanded="false" aria-label="Change language">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            <span data-lang-current>${activeLang === 'bn' ? 'বাংলা' : 'EN'}</span>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <div class="lang-dd-menu" role="menu" aria-label="Language options">
            <button type="button" class="lang-dd-item${activeLang === 'en' ? ' is-active' : ''}" data-set-lang="en" role="menuitem"><span>English</span><span>EN</span></button>
            <button type="button" class="lang-dd-item${activeLang === 'bn' ? ' is-active' : ''}" data-set-lang="bn" role="menuitem"><span>বাংলা</span><span>BN</span></button>
          </div>
        </div>
        <button type="button" class="menu-toggle" onclick="tMM()" aria-label="Open menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    `;

    const drawerHtml = `
      <div class="mmenu-header">
        <div class="mmenu-brand-wrap">
          <div class="mmenu-title"><span class="mmenu-dot"></span>OMAR FARUK</div>
          <div class="mmenu-status">Navigation &middot; Available</div>
        </div>
        <button type="button" class="mmenu-close" onclick="cMM()" aria-label="Close Menu">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>

      <div class="mmenu-quick">
        <button type="button" class="mmenu-quick-btn" id="mmenu-search-btn">
          <span class="mmenu-q-left">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <span>Quick Search</span>
          </span>
          <kbd>Ctrl+K</kbd>
        </button>
        <button type="button" class="mmenu-quick-btn mmenu-mode-btn" id="mmenu-mode-btn" aria-label="Toggle Light/Dark Mode" title="Toggle Theme Mode">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
        </button>
      </div>

      <div class="mmenu-groups">
        <details class="mmenu-group" open>
          <summary class="mmenu-group-head">
            <span class="mmenu-group-head-left">
              <span>Sections</span>
              <span class="mmenu-badge">On Page</span>
            </span>
            <svg class="mmenu-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="6 9 12 15 18 9"/></svg>
          </summary>
          <nav class="mmenu-links" aria-label="Page Sections">
            ${sectionItems.map(renderMenuLink).join('')}
          </nav>
        </details>

        <details class="mmenu-group" open>
          <summary class="mmenu-group-head">
            <span class="mmenu-group-head-left">
              <span>Explore</span>
              <span class="mmenu-badge">Pages</span>
            </span>
            <svg class="mmenu-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="6 9 12 15 18 9"/></svg>
          </summary>
          <nav class="mmenu-links" aria-label="Site Pages">
            ${pageItems.map(renderMenuLink).join('')}
          </nav>
        </details>

        <details class="mmenu-group" open>
          <summary class="mmenu-group-head">
            <span class="mmenu-group-head-left">
              <span>Theme Accent</span>
              <span class="mmenu-badge">Live</span>
            </span>
            <svg class="mmenu-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="6 9 12 15 18 9"/></svg>
          </summary>
          <div class="mmenu-swatches" role="group" aria-label="Accent color themes">
            ${swatches.map((s) => `<button type="button" class="mmenu-swatch${activeAccent === s.key ? ' is-active' : ''}" data-mmenu-accent="${s.key}" style="background:${s.color}" aria-label="${s.label} theme" title="${s.label}"></button>`).join('')}
          </div>
        </details>
      </div>

      <div class="mmenu-footer">
        <a href="contact.html" class="pill-cta mmenu-cta" onclick="cMM()">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          Let's Talk
        </a>
      </div>
    `;

    const existingHeader = document.getElementById('site-header');
    if (existingHeader) existingHeader.innerHTML = headerHtml;

    const existingDrawer = document.getElementById('mm');
    if (existingDrawer) {
      existingDrawer.innerHTML = drawerHtml;

      // Wire interactive Quick Search button
      const sBtn = existingDrawer.querySelector('#mmenu-search-btn');
      if (sBtn) {
        sBtn.addEventListener('click', () => {
          if (typeof window.cMM === 'function') window.cMM();
          setTimeout(() => {
            window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }));
          }, 120);
        });
      }

      // Wire interactive Light/Dark Mode toggle
      const mBtn = existingDrawer.querySelector('#mmenu-mode-btn');
      if (mBtn) {
        mBtn.addEventListener('click', () => {
          const isLight = document.documentElement.getAttribute('data-mode') === 'light';
          if (isLight) {
            document.documentElement.removeAttribute('data-mode');
            try { localStorage.setItem(MODE_KEY, 'dark'); } catch (e) {}
          } else {
            document.documentElement.setAttribute('data-mode', 'light');
            try { localStorage.setItem(MODE_KEY, 'light'); } catch (e) {}
          }
        });
      }

      // Wire interactive Theme Accent swatches
      const swBtns = existingDrawer.querySelectorAll('[data-mmenu-accent]');
      swBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = btn.getAttribute('data-mmenu-accent') || '';
          if (val) {
            document.documentElement.setAttribute('data-accent', val);
            try { localStorage.setItem(THEME_KEY, val); } catch (e) {}
          } else {
            document.documentElement.removeAttribute('data-accent');
            try { localStorage.removeItem(THEME_KEY); } catch (e) {}
          }
          swBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        });
      });
    }

    const footerMount = document.getElementById('site-footer-mount') || document.querySelector('footer.site-footer');
    if (footerMount && !footerMount.hasAttribute('data-static-footer')) {
      const year = new Date().getFullYear();
      footerMount.className = 'site-footer';
      footerMount.innerHTML = `
        <div class="ctr">
          <div class="footer-grid">
            <div class="footer-brand">
              <a href="${isHome ? '#top' : 'index.html'}" class="brand"><span class="brand-dot"></span>Omar <span>Faruk</span></a>
              <p>Full-Stack Developer &amp; AI Automation Engineer (Rifat Hassan) based in Tongi, Gazipur, Bangladesh — building web apps, bots, and smart digital products.</p>
            </div>
            <div class="footer-col">
              <h4>Explore</h4>
              <ul>
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About</a></li>
                <li><a href="projects.html">Projects</a></li>
                <li><a href="bots.html">Bots &amp; AI</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>Ventures</h4>
              <ul>
                <li><a href="business.html">All Ventures</a></li>
                <li><a href="https://techytuki.com/" target="_blank" rel="noopener">TechyTuki</a></li>
                <li><a href="https://ruhekhushbu.com/" target="_blank" rel="noopener">Ruh-e-Khushbu</a></li>
                <li><a href="tools/StyResizer.html">StyResizer Tool</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>Connect</h4>
              <ul>
                <li><a href="contact.html">Contact Page</a></li>
                <li><a href="resume.html">Resume</a></li>
                <li><a href="https://github.com/NotMrRifat" target="_blank" rel="noopener">GitHub</a></li>
                <li><a href="https://t.me/NotMrRifat" target="_blank" rel="noopener">Telegram</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>&copy; <span id="footer-year">${year}</span> <strong class="footer-highlight">Omar Faruk</strong> <span class="footer-subname">(Rifat Hassan)</span> &middot; Crafted in Bangladesh. <span class="footer-updated">Updated Dec 2026</span></span>
            <span class="footer-tagline">Learn &middot; Build &middot; Grow</span>
          </div>
        </div>
      `;
    }

    // Wire Desktop Language Dropdown
    const langDd = document.getElementById('header-lang-dd');
    const langBtn = document.getElementById('header-lang-btn');
    if (langDd && langBtn && !langBtn.dataset.ddBound) {
      langBtn.dataset.ddBound = '1';
      langBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = langDd.classList.toggle('is-open');
        langBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      document.addEventListener('click', (e) => {
        if (!langDd.contains(e.target)) {
          langDd.classList.remove('is-open');
          langBtn.setAttribute('aria-expanded', 'false');
        }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          langDd.classList.remove('is-open');
          langBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // Wire Language Switch buttons (header dropdown & mobile drawer)
    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      if (btn.dataset.langBound) return;
      btn.dataset.langBound = '1';
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-set-lang');
        if (typeof window.setSiteLang === 'function') {
          window.setSiteLang(target);
        } else {
          try { localStorage.setItem(LANG_KEY, target); } catch (e) {}
          document.documentElement.setAttribute('lang', target);
          document.documentElement.setAttribute('data-lang', target);
        }
      });
    });

    if (typeof window.OMAR_APPLY_I18N === 'function') {
      window.OMAR_APPLY_I18N();
    }

    renderBackToTop();
    renderNolaWidget();
  }

  function renderNolaWidget() {
    if (document.getElementById('nola-fab')) return;
    const isBn = (window.OMAR_LANG === 'bn');
    const isErr404 = !!document.querySelector('.err-shell');
    const nuraImg = (isErr404 ? '/' : '') + 'assets/images/nura.jpeg';
    const nuraAvatarHtml = `<img src="${nuraImg}" alt="NURA" class="nura-avatar-img" loading="eager" onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='grid';"/><span class="nura-avatar-fallback" style="display:none" aria-hidden="true">N</span>`;

    const fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'nola-fab';
    fab.className = 'nola-fab nura-fab';
    fab.setAttribute('aria-label', isBn ? 'নুরা এআই অ্যাসিস্ট্যান্ট খুলুন' : 'Open NURA AI Assistant');
    fab.setAttribute('aria-expanded', 'false');
    fab.setAttribute('aria-controls', 'nola-panel');
    fab.title = isBn ? 'নুরাকে জিজ্ঞাসা করুন' : 'Ask NURA';
    fab.innerHTML = `
      <span class="nola-fab-dot" aria-hidden="true"></span>
      <span class="nura-fab-media">
        ${nuraAvatarHtml}
      </span>
      <svg class="nola-fab-ic-close" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
      </svg>
    `;

    const panel = document.createElement('section');
    panel.id = 'nola-panel';
    panel.className = 'nola-panel mini-chat-shell nura-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', isBn ? 'নুরা এআই অ্যাসিস্ট্যান্ট' : 'NURA AI Assistant');
    panel.setAttribute('aria-hidden', 'true');
    panel.setAttribute('data-no-i18n', '1');
    panel.innerHTML = `
      <div class="chat-head">
        <div class="chat-head-left">
          <span class="chat-head-avatar nura-head-avatar">${nuraAvatarHtml}<span class="online-dot"></span></span>
          <div class="chat-head-info">
            <strong>NURA</strong>
            <span class="chat-sub">${isBn ? 'সক্রিয় · রিফাতের এআই অ্যাসিস্ট্যান্ট' : "Active now · Rifat's AI Assistant"}</span>
          </div>
        </div>
        <div class="nola-head-actions">
          <button type="button" class="chat-clear-btn" id="chat-clear-btn" title="${isBn ? 'চ্যাট ক্লিয়ার করুন' : 'Clear chat'}">${isBn ? 'ক্লিয়ার' : 'Clear'}</button>
          <button type="button" class="nola-close-btn" id="nola-close-btn" aria-label="${isBn ? 'বন্ধ করুন' : 'Close chat'}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
      </div>
      <div class="chat-messages" id="chat-messages" role="log" aria-live="polite">
        <div class="chat-row bot nura-msg-in">
          <div class="chat-avatar nura-msg-avatar">${nuraAvatarHtml}</div>
          <div class="chat-msg-col">
            <div class="chat-meta"><span>NURA</span><time>${isBn ? 'এখন' : 'Now'}</time></div>
            <div class="chat-bubble bot">${isBn
              ? 'হাই! আমি <strong>নুরা (NURA)</strong> — <em>রিফাত হাসানের ব্যক্তিগত এআই অ্যাসিস্ট্যান্ট</em>।<br><br>তাঁর <mark class="nura-hl">প্রজেক্ট</mark>, <strong>ব্যবসা</strong>, <strong>সার্টিফিকেট</strong>, <strong>টেলিগ্রাম বট</strong> বা <u>যোগাযোগের তথ্য</u> — যেকোনো কিছু জিজ্ঞাসা করতে পারেন!'
              : 'Hi! I\'m <strong>NURA</strong> — <em>Rifat Hassan\'s personal AI assistant</em>.<br><br>Ask me about his <mark class="nura-hl">projects</mark>, <strong>ventures</strong>, <strong>certificates</strong>, <strong>bots</strong>, or <u>how to contact &amp; hire him</u>!'}</div>
          </div>
        </div>
      </div>
      <div class="chat-quick-bar">
        <button type="button" class="chat-quick-arrow" id="chat-quick-prev" aria-label="${isBn ? 'বামে স্ক্রল করুন' : 'Scroll suggestions left'}">&#8249;</button>
        <div class="chat-quick" id="chat-quick" aria-label="${isBn ? 'প্রস্তাবিত প্রশ্ন' : 'Suggested questions'}"></div>
        <button type="button" class="chat-quick-arrow" id="chat-quick-next" aria-label="${isBn ? 'ডানে স্ক্রল করুন' : 'Scroll suggestions right'}">&#8250;</button>
      </div>
      <form class="chat-form" id="chat-form">
        <input type="text" id="chat-input" autocomplete="off" placeholder="${isBn ? 'নুরাকে মেসেজ লিখুন...' : 'Message NURA...'}" aria-label="${isBn ? 'নুরাকে প্রশ্ন করুন' : 'Ask NURA about Rifat'}"/>
        <button type="submit" id="chat-send-btn" aria-label="${isBn ? 'মেসেজ পাঠান' : 'Send message'}">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
        </button>
      </form>
    `;

    document.body.appendChild(panel);
    document.body.appendChild(fab);
  }

  function renderBackToTop() {
    if (document.getElementById('back-to-top')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'back-to-top';
    btn.className = 'back-to-top';
    btn.setAttribute('aria-label', 'Back to top');
    btn.setAttribute('title', 'Back to top');
    btn.innerHTML = `
      <svg class="btt-ring" viewBox="0 0 48 48" aria-hidden="true">
        <circle class="btt-ring-track" cx="24" cy="24" r="21"></circle>
        <circle class="btt-ring-fill" cx="24" cy="24" r="21"></circle>
      </svg>
      <svg class="btt-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="18 15 12 9 6 15"></polyline>
      </svg>
    `;
    document.body.appendChild(btn);

    const ring = btn.querySelector('.btt-ring-fill');
    const circumference = 2 * Math.PI * 21;
    if (ring) {
      ring.style.strokeDasharray = `${circumference}`;
      ring.style.strokeDashoffset = `${circumference}`;
    }

    let ticking = false;
    function updateBtt() {
      ticking = false;
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, scrollTop / docHeight));
      const nearBottom = (docHeight - scrollTop) < 260;
      const show = scrollTop > 420 || (docHeight > 180 && nearBottom);
      btn.classList.toggle('is-visible', show);
      if (ring) {
        ring.style.strokeDashoffset = `${circumference * (1 - progress)}`;
      }
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateBtt);
      }
    }, { passive: true });
    window.addEventListener('resize', updateBtt, { passive: true });
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    updateBtt();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderLayout);
  } else {
    renderLayout();
  }
})();
