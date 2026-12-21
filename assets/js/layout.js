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

  window.OMAR_THEME_KEY = THEME_KEY;
  window.OMAR_MODE_KEY = MODE_KEY;
  window.OMAR_RADIUS_KEY = RADIUS_KEY;

  function currentPage() {
    const path = (window.location.pathname || '').split('/').pop().toLowerCase();
    return path || 'index.html';
  }

  function renderLayout() {
    const page = currentPage();
    const isHome = page === 'index.html' || page === '';
    const href = (hash, file) => (isHome ? hash : (file || `index.html${hash}`));

    const navItems = [
      { label: 'Home',     link: isHome ? '#top' : 'index.html',       active: isHome },
      { label: 'About',    link: href('#about'),                       active: page === 'about.html' },
      { label: 'Proof',    link: href('#proof'),                       active: false },
      { label: 'Work',     link: href('#work'),                        active: false },
      { label: 'Projects', link: 'projects.html',                      active: page === 'projects.html' },
      { label: 'Bots',     link: 'bots.html',                          active: page === 'bots.html' },
      { label: 'Business', link: 'business.html',                      active: page === 'business.html' }
    ];

    const mobileItems = [
      { label: 'Home',             link: isHome ? '#top' : 'index.html', active: isHome },
      { label: 'About',            link: href('#about'),                 active: page === 'about.html' },
      { label: 'Skills Proof',     link: href('#proof'),                 active: false },
      { label: 'Selected Work',    link: href('#work'),                  active: false },
      { label: 'CLI & Tools',      link: href('#terminal'),              active: false },
      { label: 'Toolkit',          link: href('#toolkit'),               active: false },
      { label: 'All Projects',     link: 'projects.html',                active: page === 'projects.html' },
      { label: 'Bots & AI',        link: 'bots.html',                    active: page === 'bots.html' },
      { label: 'Ventures',         link: 'business.html',                active: page === 'business.html' },
      { label: 'Resume (A4 PDF)',  link: 'cv.html',                      active: page === 'cv.html' },
      { label: 'Contact Page',     link: 'contact.html',                 active: page === 'contact.html' }
    ];

    const headerHtml = `
      <a href="${isHome ? '#top' : 'index.html'}" class="brand" aria-label="Omar Faruk (Rifat Hassan)"><span class="brand-dot"></span>Omar <span>Faruk</span></a>
      <nav aria-label="Primary Navigation">
        <ul class="nav-links">
          ${navItems.map((item) => `<li><a href="${item.link}"${item.active ? ' class="active"' : ''}>${item.label}</a></li>`).join('')}
        </ul>
      </nav>
      <div class="header-actions">
        <a href="cv.html" class="nav-resume-btn">Resume</a>
        <button type="button" class="icon-btn" id="motion-toggle" aria-label="Pause background motion" title="Pause / Resume motion">
          <svg id="motion-icon-pause" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>
          <svg id="motion-icon-play" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style="display:none"><polygon points="6,4 20,12 6,20"/></svg>
        </button>
        <a href="contact.html" class="pill-cta header-cta-hide">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          Let's talk
        </a>
        <button type="button" class="menu-toggle" onclick="tMM()" aria-label="Open menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    `;

    const drawerHtml = `
      <div class="mmenu-header">
        <div class="mmenu-title">MENU // OMAR</div>
        <button class="mmenu-close" onclick="cMM()" aria-label="Close Menu">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
      <nav class="mmenu-links">
        ${mobileItems.map((item) => `<a href="${item.link}"${item.active ? ' class="act"' : ''} onclick="cMM()">${item.label}</a>`).join('')}
      </nav>
    `;

    const existingHeader = document.getElementById('site-header');
    if (existingHeader) existingHeader.innerHTML = headerHtml;

    const existingDrawer = document.getElementById('mm');
    if (existingDrawer) existingDrawer.innerHTML = drawerHtml;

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
                <li><a href="cv.html">Resume (PDF)</a></li>
                <li><a href="https://github.com/NotMrRifat" target="_blank" rel="noopener">GitHub</a></li>
                <li><a href="https://t.me/NotMrRifat" target="_blank" rel="noopener">Telegram</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>&copy; <span id="footer-year">${year}</span> <strong class="footer-highlight">Omar Faruk Miah</strong> <span class="footer-subname">(Rifat Hassan)</span> &middot; Crafted in Bangladesh.</span>
            <span class="footer-tagline">Learn &middot; Build &middot; Grow</span>
          </div>
        </div>
      `;
    }

    renderBackToTop();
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
