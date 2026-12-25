/* ============================================================
   OMAR FARUK MIAH (RIFAT HASSAN) PORTFOLIO — ENGINE v6.5
   Full In-Built Knowledge AI Assistant, Bigger Dual-Tone Globe,
   Mouse-Reactive Swirl & Orbit Parallax, Sub-Page Renderers
   ============================================================ */

(function () {
  'use strict';

  const state = {
    motionPaused: false,
    termTab: 'omar',
    activeToolId: 'styresizer',
    mouseX: 0,
    mouseY: 0,
    targetMouseX: 0,
    targetMouseY: 0
  };

  function showToast(msg) {
    let el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.innerHTML = `<span class="toast-dot" aria-hidden="true"></span><span class="toast-msg"></span><button type="button" class="toast-close" aria-label="Close notification">&times;</button>`;
    const msgSpan = el.querySelector('.toast-msg');
    const closeBtn = el.querySelector('.toast-close');
    if (msgSpan) msgSpan.textContent = msg;

    const dismiss = () => {
      el.classList.remove('show');
      clearTimeout(showToast._t);
    };
    if (closeBtn) closeBtn.onclick = dismiss;
    el.onmouseenter = () => clearTimeout(showToast._t);
    el.onmouseleave = () => {
      clearTimeout(showToast._t);
      showToast._t = setTimeout(dismiss, 2400);
    };

    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(dismiss, 4200);
  }
  window.showToast = showToast;

  window.tMM = function () {
    const m = document.getElementById('mm');
    const o = document.getElementById('mm-overlay');
    if (!m) return;
    const isOpen = m.classList.toggle('open');
    m.classList.toggle('active', isOpen);
    if (o) { o.classList.toggle('open', isOpen); o.classList.toggle('active', isOpen); }
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  window.cMM = function () {
    const m = document.getElementById('mm');
    const o = document.getElementById('mm-overlay');
    if (m) m.classList.remove('open', 'active');
    if (o) o.classList.remove('open', 'active');
    document.body.style.overflow = '';
  };

  function initMouseTracker() {
    window.addEventListener('pointermove', (e) => {
      state.targetMouseX = (e.clientX / (window.innerWidth || 1) - 0.5) * 2;
      state.targetMouseY = (e.clientY / (window.innerHeight || 1) - 0.5) * 2;
    }, { passive: true });
  }

  function initHeader() {
    const header = document.getElementById('site-header');
    if (header && !header.classList.contains('scrolled')) {
      const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    const pauseBtn = document.getElementById('motion-toggle');
    const iconPause = document.getElementById('motion-icon-pause');
    const iconPlay = document.getElementById('motion-icon-play');
    if (pauseBtn) {
      pauseBtn.addEventListener('click', () => {
        state.motionPaused = !state.motionPaused;
        document.body.classList.toggle('motion-paused', state.motionPaused);
        if (iconPause) iconPause.style.display = state.motionPaused ? 'none' : 'block';
        if (iconPlay) iconPlay.style.display = state.motionPaused ? 'block' : 'none';
        showToast(state.motionPaused ? 'Motion paused' : 'Motion resumed');
      });
    }

    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  function initLiveClock() {
    const el = document.getElementById('live-bd-clock');
    if (!el) return;
    const tick = () => {
      try {
        const now = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Dhaka', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
        el.textContent = `${now} in Bangladesh`;
      } catch {
        el.textContent = 'Tongi, Bangladesh';
      }
    };
    tick();
    setInterval(tick, 15000);
  }

  function initDynamicStats() {
    const data = window.PORTFOLIO_DATA;
    if (!data) return;
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = String(val); };
    set('stat-projects', (data.projects || []).length);
    set('stat-skills', (data.skills || []).length);
    set('stat-tools', (data.tools || []).length);
    set('stat-ventures', (data.businesses || []).length);
    const tc = document.getElementById('term-count-label');
    if (tc) tc.textContent = `${(data.projects || []).length} projects & ${(data.tools || []).length} tools loaded`;
  }

  /* ── 1. Mouse-Reactive Hero Swirl & Orbit Cards ──────────── */
  function initHeroSwirl() {
    const canvas = document.getElementById('hero-swirl-canvas');
    const orbitCards = Array.from(document.querySelectorAll('#hero-orbit .orbit-card'));
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, dpr = 1, t = 0, heroVisible = true, rafId = 0;
    const rings = [];

    for (let i = 0; i < 280; i++) {
      const ring = i % 5;
      rings.push({
        angle: Math.random() * Math.PI * 2,
        rNorm: 0.18 + ring * 0.095 + (Math.random() - 0.5) * 0.032,
        speed: (0.0005 + (5 - ring) * 0.00018) * (ring % 2 === 0 ? 1 : -0.7),
        size: 1.5 + Math.random() * 2.2,
        alpha: 0.28 + Math.random() * 0.62,
        hue: Math.random() > 0.28 ? '125, 211, 252' : '226, 232, 176'
      });
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      w = canvas.offsetWidth || window.innerWidth;
      h = canvas.offsetHeight || window.innerHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function startHero() {
      if (!rafId && heroVisible && !document.hidden) {
        rafId = requestAnimationFrame(draw);
      }
    }

    function draw() {
      if (!heroVisible || document.hidden) { rafId = 0; return; }
      if (!state.motionPaused) t += 1;
      state.mouseX += (state.targetMouseX - state.mouseX) * 0.06;
      state.mouseY += (state.targetMouseY - state.mouseY) * 0.06;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5 + state.mouseX * 36;
      const cy = h * 0.62 + state.mouseY * 24;
      const rx = Math.max(w * 0.54, 400);
      const ry = Math.max(h * 0.3, 180);

      for (let i = 0; i < rings.length; i++) {
        const p = rings[i];
        const a = p.angle + t * p.speed + state.mouseX * 0.14;
        const x = cx + Math.cos(a) * rx * p.rNorm * 1.75;
        const y = cy + Math.sin(a) * ry * p.rNorm * 1.72;
        const fade = (Math.sin(a) + 1) * 0.5;
        ctx.fillStyle = `rgba(${p.hue}, ${(p.alpha * (0.3 + fade * 0.7)).toFixed(2)})`;
        ctx.fillRect(x, y, p.size, p.size);
      }

      if (!state.motionPaused) {
        for (let idx = 0; idx < orbitCards.length; idx++) {
          const card = orbitCards[idx];
          const depth = Number(card.dataset.depth || 16);
          const dir = idx % 2 === 0 ? 1 : -1;
          const tx = state.mouseX * depth * dir;
          const ty = state.mouseY * (depth * 0.65) * dir + Math.sin(t * 0.025 + idx) * 6;
          const rot = (idx % 2 === 0 ? -4 : 4) + state.mouseX * 3;
          card.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg)`;
        }
      }
      rafId = requestAnimationFrame(draw);
    }

    if ('IntersectionObserver' in window) {
      const heroEl = canvas.closest('.hero') || canvas;
      const obs = new IntersectionObserver((entries) => {
        heroVisible = Boolean(entries[0] && entries[0].isIntersecting);
        if (heroVisible) startHero();
        else if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      }, { rootMargin: '80px' });
      obs.observe(heroEl);
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      else if (!document.hidden && heroVisible) startHero();
    });

    resize();
    window.addEventListener('resize', resize, { passive: true });
    startHero();
  }

  /* ── 2. Word-by-Word Scroll Reveal Manifesto ─────────────── */
  function initManifestoReveal() {
    const el = document.getElementById('manifesto-text');
    if (!el) return;
    const raw = el.textContent.trim().split(/\s+/);
    const accents = new Set(['prove', 'live', 'clean', 'responsive', 'AI', 'automation', 'usable', 'software.']);
    el.innerHTML = raw.map((w) => `<span class="word${accents.has(w) ? ' accent' : ''}">${w}</span>`).join(' ');
    const words = Array.from(el.querySelectorAll('.word'));
    let lastLit = -1, ticking = false;
    const update = () => {
      ticking = false;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.bottom < -120 || rect.top > vh + 120) return;
      const p = Math.max(0, Math.min(1, (vh * 0.85 - rect.top) / (vh * 0.58 + rect.height * 0.5)));
      const lit = Math.floor(p * words.length);
      if (lit === lastLit) return;
      lastLit = lit;
      for (let idx = 0; idx < words.length; idx++) {
        words[idx].classList.toggle('lit', idx < lit);
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
  }

  /* ── 3A. Interactive Basketball Mini-Game (Card + Direct Grab Overlay) ── */
  function initThreeProofCard() {
    const stage = document.getElementById('three-proof-stage');
    if (!stage) return;

    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-label', 'Interactive bouncing basketball mini-game');
    stage.prepend(canvas);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const scoreEl = document.getElementById('bball-score');
    const bestEl = document.getElementById('bball-best');
    let score = 0;
    let best = 0;
    try { best = Number(localStorage.getItem('omar_bball_best') || 0); } catch (e) { best = 0; }
    const syncScore = () => {
      if (scoreEl) scoreEl.textContent = String(score);
      if (bestEl) bestEl.textContent = String(best);
      if (hudScoreEl) hudScoreEl.textContent = String(score);
      if (hudBestEl) hudBestEl.textContent = String(best);
    };

    // Build fullscreen light-blur overlay once
    let overlay = document.getElementById('bball-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'bball-overlay';
      overlay.className = 'bball-overlay';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-label', 'Basketball shooting game');
      overlay.innerHTML = `
        <canvas id="bball-arena-canvas"></canvas>
        <div class="bball-hud">
          <span>SCORE <strong id="bball-hud-score">0</strong></span>
          <span>BEST <strong id="bball-hud-best">0</strong></span>
        </div>
        <button type="button" class="bball-close-btn" id="bball-close-btn" aria-label="Close game">&times; Close</button>
        <div class="bball-banner" id="bball-banner">
          <strong id="bball-banner-title">Swish!</strong>
          <span id="bball-banner-sub">+1 point</span>
        </div>
        <div class="bball-overlay-tip">Drag the ball freely — drop it in the hoop or flick to throw &middot; ESC to exit</div>
      `;
      document.body.appendChild(overlay);
    }

    const arenaCanvas = overlay.querySelector('#bball-arena-canvas');
    const actx = arenaCanvas.getContext('2d');
    const hudScoreEl = overlay.querySelector('#bball-hud-score');
    const hudBestEl = overlay.querySelector('#bball-hud-best');
    const closeBtn = overlay.querySelector('#bball-close-btn');
    const banner = overlay.querySelector('#bball-banner');
    const bannerTitle = overlay.querySelector('#bball-banner-title');
    const bannerSub = overlay.querySelector('#bball-banner-sub');
    syncScore();

    function getAccentHex() {
      const cs = getComputedStyle(document.documentElement);
      return (cs.getPropertyValue('--accent').trim() || '#38bdf8');
    }

    function hexToRgba(hex, alpha) {
      const clean = (hex || '#38bdf8').replace('#', '').trim();
      const full = clean.length === 3
        ? clean.split('').map((ch) => ch + ch).join('')
        : clean;
      if (!/^[0-9a-fA-F]{6}$/.test(full)) return `rgba(56, 189, 248, ${alpha})`;
      const n = parseInt(full, 16);
      const r = (n >> 16) & 255;
      const g = (n >> 8) & 255;
      const b = n & 255;
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    function isLightTheme() {
      const t = document.documentElement.getAttribute('data-theme') || '';
      return t === 'light' || document.body.classList.contains('theme-light');
    }

    function drawBasketball(c, x, y, r, angle) {
      const accent = getAccentHex();
      c.save();
      c.translate(x, y);
      c.rotate(angle);

      const grad = c.createRadialGradient(-r * 0.34, -r * 0.34, r * 0.12, 0, 0, r * 1.05);
      grad.addColorStop(0, '#ffae52');
      grad.addColorStop(0.55, '#eb6b1c');
      grad.addColorStop(1, '#8c2d09');
      c.fillStyle = grad;
      c.beginPath();
      c.arc(0, 0, r, 0, Math.PI * 2);
      c.fill();

      // Clip seams and subtle theme reflection inside ball
      c.beginPath();
      c.arc(0, 0, r, 0, Math.PI * 2);
      c.clip();

      // Soft theme-responsive ambient rim light (never overpowers orange)
      const themeSheen = c.createRadialGradient(r * 0.48, r * 0.46, r * 0.05, r * 0.42, r * 0.42, r * 0.92);
      themeSheen.addColorStop(0, hexToRgba(accent, 0.24));
      themeSheen.addColorStop(0.6, hexToRgba(accent, 0.07));
      themeSheen.addColorStop(1, hexToRgba(accent, 0));
      c.fillStyle = themeSheen;
      c.beginPath();
      c.arc(0, 0, r, 0, Math.PI * 2);
      c.fill();

      c.strokeStyle = 'rgba(28, 13, 5, 0.78)';
      c.lineWidth = Math.max(1.6, r * 0.068);
      c.beginPath();
      c.moveTo(-r, 0);
      c.lineTo(r, 0);
      c.stroke();
      c.beginPath();
      c.moveTo(0, -r);
      c.lineTo(0, r);
      c.stroke();
      c.beginPath();
      c.arc(-r * 0.78, 0, r * 0.78, -Math.PI * 0.45, Math.PI * 0.45);
      c.stroke();
      c.beginPath();
      c.arc(r * 0.78, 0, r * 0.78, Math.PI * 0.55, Math.PI * 1.45);
      c.stroke();

      // Subtle glossy highlight
      const spec = c.createRadialGradient(-r * 0.35, -r * 0.38, 1, -r * 0.35, -r * 0.38, r * 0.55);
      spec.addColorStop(0, 'rgba(255,255,255,0.34)');
      spec.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = spec;
      c.beginPath();
      c.arc(0, 0, r, 0, Math.PI * 2);
      c.fill();
      c.restore();

      // Crisp outline with delicate theme-tinted rim glow
      c.save();
      c.strokeStyle = hexToRgba(accent, 0.32);
      c.lineWidth = 1.6;
      c.beginPath();
      c.arc(x, y, r + 0.5, 0, Math.PI * 2);
      c.stroke();
      c.strokeStyle = 'rgba(20, 9, 3, 0.38)';
      c.lineWidth = 1;
      c.beginPath();
      c.arc(x, y, r, 0, Math.PI * 2);
      c.stroke();
      c.restore();
    }

    // ── Idle Card Bouncing Ball State ──
    let isVisible = true;
    let idleRaf = 0;
    let idleT = 0;
    let idleBall = { x: 160, y: 120, r: 30, angle: 0 };

    // Hold-to-grab ring state (prevents accidental grab while scrolling on mobile)
    const HOLD_MS = 550;
    const HOLD_MOVE_LIMIT = 10;
    let holdActive = false;
    let holdRewinding = false;
    let holdStartTime = 0;
    let holdStartX = 0;
    let holdStartY = 0;
    let holdProgress = 0;

    // Scroll-top bounce & fall across ENTIRE viewport (homepage only)
    let ballDroppedByScroll = false;
    let scrollAnim = 'none'; // 'none' | 'respawn'
    let fallFxCanvas = null;
    let fallFxRaf = 0;
    let respawnY = 0;
    let respawnVy = 0;

    // Small restore button shown when the ball fell off on scroll
    let restoreBtn = stage.querySelector('.bball-restore-btn');
    if (!restoreBtn) {
      restoreBtn = document.createElement('button');
      restoreBtn.type = 'button';
      restoreBtn.className = 'bball-restore-btn';
      restoreBtn.setAttribute('aria-label', 'Bring back the basketball');
      restoreBtn.innerHTML = '<span>&#127936; Bring Back Ball</span>';
      stage.appendChild(restoreBtn);
    }

    function cancelHold(immediate = false) {
      holdActive = false;
      if (immediate) {
        holdRewinding = false;
        holdProgress = 0;
      } else if (holdProgress > 0) {
        // Smoothly rewind the ring back to 0 when released early
        holdRewinding = true;
        if (!idleRaf && !arenaOpen && !ballDroppedByScroll) {
          idleRaf = requestAnimationFrame(drawIdle);
        }
      }
    }

    function getSharedBallRadius() {
      const h = stage.clientHeight || 220;
      return Math.max(24, Math.min(34, h * 0.16));
    }

    function clearIdleCourt() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = stage.clientWidth || 320;
      const h = stage.clientHeight || 220;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Keep only the subtle empty court line while the ball is pulled out or dropped
      const floorY = h - 28;
      ctx.strokeStyle = 'rgba(255,255,255,0.09)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(w * 0.16, floorY);
      ctx.lineTo(w * 0.84, floorY);
      ctx.stroke();
    }

    // GPU-friendly circular loading ring (no heavy shadowBlur)
    function drawHoldRing(c, x, y, r, progress) {
      if (progress <= 0.004) return;
      const accent = getAccentHex();
      const ringR = r + 8;
      const start = -Math.PI / 2;
      const end = start + Math.PI * 2 * progress;
      c.save();
      // Subtle track ring
      c.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      c.lineWidth = 3.5;
      c.beginPath();
      c.arc(x, y, ringR, 0, Math.PI * 2);
      c.stroke();

      // Soft outer halo stroke (replaces expensive shadowBlur)
      c.strokeStyle = hexToRgba(accent, 0.28);
      c.lineWidth = 8;
      c.lineCap = 'round';
      c.beginPath();
      c.arc(x, y, ringR, start, end);
      c.stroke();

      // Crisp filling accent arc
      c.strokeStyle = accent;
      c.lineWidth = 3.8;
      c.lineCap = 'round';
      c.beginPath();
      c.arc(x, y, ringR, start, end);
      c.stroke();
      c.restore();
    }

    // GPU-composited free-falling basketball FX (independent of scroll/grab/pointer!)
    function launchViewportFallFX() {
      const rect = canvas.getBoundingClientRect();
      const r = idleBall.r || getSharedBallRadius();
      const startX = rect.left + (idleBall.x || (rect.width * 0.5));
      let fxY = rect.top + (idleBall.y || (rect.height * 0.5));
      let fxVy = 120; // px/sec downward start so it immediately drops freely
      let fxAngle = (idleBall.angle || 0) * (180 / Math.PI);
      const gravity = 2150; // px/sec^2 smooth real-world gravity

      // Clear card immediately & reveal restore button
      ballDroppedByScroll = true;
      cancelHold(true);
      clearIdleCourt();
      restoreBtn.classList.add('is-visible');
      if (idleRaf) { cancelAnimationFrame(idleRaf); idleRaf = 0; }

      if (fallFxRaf) { cancelAnimationFrame(fallFxRaf); fallFxRaf = 0; }
      if (fallFxCanvas && fallFxCanvas.parentNode) fallFxCanvas.parentNode.removeChild(fallFxCanvas);

      // Tiny GPU layer sized just for the ball (drawn ONCE, never clears full viewport!)
      const pad = 6;
      const box = Math.ceil((r + pad) * 2);
      const half = box / 2;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      fallFxCanvas = document.createElement('canvas');
      fallFxCanvas.id = 'bball-fall-fx';
      fallFxCanvas.setAttribute('aria-hidden', 'true');
      fallFxCanvas.width = Math.round(box * dpr);
      fallFxCanvas.height = Math.round(box * dpr);
      fallFxCanvas.style.cssText =
        `position:fixed;top:0;left:0;width:${box}px;height:${box}px;` +
        `pointer-events:none;z-index:99980;display:block;will-change:transform;` +
        `transform:translate3d(${(startX - half).toFixed(1)}px,${(fxY - half).toFixed(1)}px,0) rotate(${fxAngle.toFixed(1)}deg);`;
      document.body.appendChild(fallFxCanvas);
      const fctx = fallFxCanvas.getContext('2d');
      if (!fctx) return;
      fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawBasketball(fctx, half, half, r, 0);

      let lastTime = performance.now();
      const stepFall = (now) => {
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;

        fxVy += gravity * dt;
        fxY += fxVy * dt;
        fxAngle += 240 * dt;

        fallFxCanvas.style.transform =
          `translate3d(${(startX - half).toFixed(1)}px,${(fxY - half).toFixed(1)}px,0) rotate(${fxAngle.toFixed(1)}deg)`;

        if (fxY - r > window.innerHeight + 60) {
          fallFxRaf = 0;
          if (fallFxCanvas && fallFxCanvas.parentNode) {
            fallFxCanvas.parentNode.removeChild(fallFxCanvas);
          }
          fallFxCanvas = null;
          return;
        }
        fallFxRaf = requestAnimationFrame(stepFall);
      };
      fallFxRaf = requestAnimationFrame(stepFall);
    }

    function drawIdle() {
      if (document.hidden) {
        idleRaf = 0;
        return;
      }
      if (overlay.classList.contains('open')) {
        clearIdleCourt();
        idleRaf = 0;
        return;
      }
      if (ballDroppedByScroll && scrollAnim === 'none') {
        clearIdleCourt();
        idleRaf = 0;
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const w = stage.clientWidth || 320;
      const h = stage.clientHeight || 220;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const r = getSharedBallRadius();
      const floorY = h - 28;

      // Court line
      ctx.strokeStyle = 'rgba(255,255,255,0.09)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(w * 0.16, floorY);
      ctx.lineTo(w * 0.84, floorY);
      ctx.stroke();

      // Respawn drop-in animation after clicking "Bring Back Ball"
      if (scrollAnim === 'respawn') {
        const bx = w * 0.5;
        const targetY = floorY - r;
        respawnVy += 0.78;
        respawnY += respawnVy;
        if (respawnY >= targetY) {
          respawnY = targetY;
          if (Math.abs(respawnVy) > 4.2) {
            respawnVy *= -0.45;
          } else {
            scrollAnim = 'none';
            idleT = 0;
          }
        }
        const shScale = Math.max(0.3, 1 - Math.max(0, targetY - respawnY) / 180);
        ctx.fillStyle = `rgba(0, 0, 0, ${(0.34 * shScale).toFixed(2)})`;
        ctx.beginPath();
        ctx.ellipse(bx, floorY + 2, r * 0.92 * shScale, 6.5, 0, 0, Math.PI * 2);
        ctx.fill();

        drawBasketball(ctx, bx, respawnY, r, idleT * 0.35);
        idleRaf = requestAnimationFrame(drawIdle);
        return;
      }

      // Hold-to-grab progress (forward while holding, smooth rewind if released early)
      if (holdActive) {
        holdProgress = Math.min(1, (performance.now() - holdStartTime) / HOLD_MS);
        if (holdProgress >= 1) {
          const sx = holdStartX;
          const sy = holdStartY;
          cancelHold(true);
          openArena({ clientX: sx, clientY: sy });
          return;
        }
      } else if (holdRewinding) {
        holdProgress = Math.max(0, holdProgress - 0.055);
        if (holdProgress <= 0) holdRewinding = false;
      }

      // Normal idle bouncing loop (pauses gently while holding or rewinding)
      if (!state.motionPaused && !holdActive && !holdRewinding) idleT += 0.048;
      const bounce = Math.abs(Math.sin(idleT));
      const squash = bounce < 0.12 ? (1 - bounce * 0.9) : 0;
      const bx = w * 0.5;
      const by = floorY - r - bounce * Math.min(82, h * 0.44);
      idleBall = { x: bx, y: by, r, angle: idleT * 0.35 };

      // Ambient court glow
      const glow = ctx.createRadialGradient(bx, floorY, 6, bx, floorY, r * 3.4);
      glow.addColorStop(0, 'rgba(235, 107, 28, 0.22)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Dynamic shadow
      const shW = r * (0.55 + (1 - bounce) * 0.55);
      const shA = 0.18 + (1 - bounce) * 0.34;
      ctx.fillStyle = `rgba(0, 0, 0, ${shA.toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(bx, floorY + 2, shW, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();

      if (holdProgress > 0) {
        drawHoldRing(ctx, bx, by, r, holdProgress);
      }

      const holdScale = holdProgress > 0 ? (1 + holdProgress * 0.08) : 1;
      ctx.save();
      ctx.translate(bx, by);
      ctx.scale((1 + squash * 0.12) * holdScale, (1 - squash * 0.12) * holdScale);
      drawBasketball(ctx, 0, 0, r, idleBall.angle);
      ctx.restore();

      if (isVisible || holdActive || holdRewinding) idleRaf = requestAnimationFrame(drawIdle);
      else idleRaf = 0;
    }

    // ── Fullscreen Light-Blur Overlay Arena State ──
    let arenaOpen = false;
    let arenaRaf = 0;
    let roundIdx = 0;
    let phase = 'idle'; // 'idle' | 'drag' | 'fly' | 'parked'
    let hoopSide = 'right'; // 'right' | 'left'
    let hoop = { x: 0, y: 0, targetX: 0, targetY: 0, rimW: 124, boardX: 0, boardTop: 0, boardBot: 0, enter: 0, netSwing: 0 };
    let ball = { x: 0, y: 0, vx: 0, vy: 0, r: 30, angle: 0, spin: 0, prevY: 0, scored: false };
    let parkPos = { x: 0, y: 0 };
    let dragSamples = []; // [{ x, y, t }]
    let particles = [];
    let hoopResetTimer = null;

    const GRAVITY = 0.48;
    const MAX_THROW_SPEED = 28;
    const FLOOR_PAD = 20;

    function getParkSpot() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      return {
        x: w * 0.5,
        y: Math.min(h - 90, h * 0.72)
      };
    }

    function placeHoop(nextRound = false) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const mobile = w < 640;
      // Match overlay ball size exactly to the card ball size
      const ballR = idleBall.r || getSharedBallRadius();
      ball.r = ballR;
      const rimW = Math.max(mobile ? 98 : 126, Math.round(ballR * 3.9));
      if (nextRound) {
        hoopSide = (roundIdx % 2 === 0) ? 'right' : 'left';
      }
      const marginX = mobile ? Math.max(76, rimW * 0.72) : Math.max(132, rimW * 0.95);
      const targetX = hoopSide === 'right' ? w - marginX : marginX;
      const heightOffset = ((roundIdx % 3) - 1) * (mobile ? 24 : 38);
      const targetY = Math.max(130, Math.min(h * 0.56, h * (mobile ? 0.34 : 0.36) + heightOffset));
      hoop = {
        x: targetX,
        y: targetY,
        targetX,
        targetY,
        rimW,
        boardX: hoopSide === 'right' ? targetX + rimW * 0.54 : targetX - rimW * 0.54,
        boardTop: targetY - 74,
        boardBot: targetY + 28,
        enter: nextRound ? 0 : 1,
        netSwing: 0
      };
      parkPos = getParkSpot();
    }

    function showBanner(title, sub) {
      bannerTitle.textContent = title;
      bannerSub.textContent = sub;
      banner.classList.remove('is-miss');
      banner.classList.add('is-show');
    }
    function hideBanner() {
      banner.classList.remove('is-show', 'is-miss');
    }

    function spawnConfetti(x, y) {
      const accent = getAccentHex();
      const colors = [accent, '#22c55e', '#facc15', '#fb923c', '#f472b6', '#ffffff'];
      for (let i = 0; i < 46; i++) {
        const a = -Math.PI * 0.08 - Math.random() * Math.PI * 0.84;
        const spd = 4 + Math.random() * 8;
        particles.push({
          x,
          y,
          vx: Math.cos(a) * spd + (Math.random() - 0.5) * 3.5,
          vy: Math.sin(a) * spd - 2.2,
          size: 4 + Math.random() * 5.5,
          color: colors[i % colors.length],
          life: 1,
          rot: Math.random() * Math.PI
        });
      }
    }

    function recordSample(x, y) {
      const now = performance.now();
      dragSamples.push({ x, y, t: now });
      while (dragSamples.length > 8 || (dragSamples.length > 2 && now - dragSamples[0].t > 120)) {
        dragSamples.shift();
      }
    }

    function startDrag(x, y) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      phase = 'drag';
      ball.x = Math.max(ball.r, Math.min(w - ball.r, x));
      ball.y = Math.max(ball.r, Math.min(h - FLOOR_PAD - ball.r, y));
      ball.prevY = ball.y;
      ball.vx = 0;
      ball.vy = 0;
      ball.spin = 0;
      ball.scored = false;
      dragSamples = [];
      recordSample(ball.x, ball.y);
      overlay.style.cursor = 'grabbing';
    }

    function releaseDrag() {
      if (phase !== 'drag') return;
      overlay.style.cursor = 'grab';
      const now = performance.now();
      let vx = 0;
      let vy = 0;

      if (dragSamples.length >= 2) {
        const last = dragSamples[dragSamples.length - 1];
        const ageSinceLastMove = now - last.t;
        if (ageSinceLastMove < 95) {
          const first = dragSamples[0];
          const dt = Math.max(16, last.t - first.t);
          // Scale px/ms into px/frame (~16.67ms)
          vx = ((last.x - first.x) / dt) * 16.67 * 1.08;
          vy = ((last.y - first.y) / dt) * 16.67 * 1.08;
          const mag = Math.hypot(vx, vy);
          if (mag > MAX_THROW_SPEED) {
            vx = (vx / mag) * MAX_THROW_SPEED;
            vy = (vy / mag) * MAX_THROW_SPEED;
          }
          // Tiny nudge becomes a clean straight drop
          if (mag < 1.8) {
            vx *= 0.25;
            vy = 0;
          }
        }
      }

      ball.vx = vx;
      ball.vy = vy;
      ball.spin = Math.max(-0.22, Math.min(0.22, vx * 0.015));
      ball.prevY = ball.y;
      phase = 'fly';
    }

    function openArena(e) {
      if (arenaOpen) return;
      arenaOpen = true;
      clearTimeout(hoopResetTimer);
      hideBanner();
      particles = [];

      // Pop the ball straight out of its exact screen position inside the card
      const rect = canvas.getBoundingClientRect();
      const startX = rect.left + idleBall.x;
      const startY = rect.top + idleBall.y;

      placeHoop(true);
      ball.r = idleBall.r || getSharedBallRadius();
      ball.angle = idleBall.angle;
      ball.scored = false;

      // Immediately erase the ball from inside the card
      clearIdleCourt();
      if (idleRaf) { cancelAnimationFrame(idleRaf); idleRaf = 0; }

      const pointerX = (e && typeof e.clientX === 'number') ? e.clientX : startX;
      const pointerY = (e && typeof e.clientY === 'number') ? e.clientY : startY;
      startDrag(pointerX, pointerY);
      // Seed visual position directly from the card coordinates
      ball.x = startX;
      ball.y = startY;
      dragSamples = [];
      recordSample(pointerX, pointerY);

      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      if (!arenaRaf) arenaRaf = requestAnimationFrame(drawArena);
    }

    function closeArena() {
      if (!arenaOpen) return;
      arenaOpen = false;
      phase = 'idle';
      activeDragPid = null;
      cancelHold();
      clearTimeout(hoopResetTimer);
      hideBanner();
      particles = [];
      ball.vx = 0;
      ball.vy = 0;
      ball.spin = 0;
      ball.scored = false;
      overlay.classList.remove('open');
      overlay.style.cursor = '';
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      if (arenaRaf) { cancelAnimationFrame(arenaRaf); arenaRaf = 0; }
      // Clear overlay canvas cleanly so no stale frame flashes on next open
      if (actx && arenaCanvas) {
        actx.setTransform(1, 0, 0, 1, 0, 0);
        actx.clearRect(0, 0, arenaCanvas.width, arenaCanvas.height);
      }
      if (!ballDroppedByScroll && isVisible && !idleRaf) {
        idleRaf = requestAnimationFrame(drawIdle);
      }
    }

    function scheduleNextHoop() {
      clearTimeout(hoopResetTimer);
      hoopResetTimer = setTimeout(() => {
        hideBanner();
        if (!arenaOpen) return;
        roundIdx += 1;
        placeHoop(true);
        ball.scored = false;
      }, 1350);
    }

    function drawHoop(c) {
      const slideOffset = (1 - hoop.enter) * (hoopSide === 'right' ? 190 : -190);
      const hx = hoop.x + slideOffset;
      const hy = hoop.y;
      const bx = hoop.boardX + slideOffset;
      const leftRim = hx - hoop.rimW / 2;
      const rightRim = hx + hoop.rimW / 2;
      const accent = getAccentHex();
      const light = isLightTheme();

      // Drop-zone glow when player holds the ball directly above the hoop
      const isDirectlyAbove = phase === 'drag' && ball.y < hy - 8 && Math.abs(ball.x - hx) < hoop.rimW * 0.56;
      if (isDirectlyAbove) {
        c.save();
        const dropGrad = c.createRadialGradient(hx, hy, 8, hx, hy, hoop.rimW * 0.72);
        dropGrad.addColorStop(0, 'rgba(34, 197, 94, 0.34)');
        dropGrad.addColorStop(1, 'rgba(34, 197, 94, 0)');
        c.fillStyle = dropGrad;
        c.beginPath();
        c.ellipse(hx, hy, hoop.rimW * 0.68, 34, 0, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }

      // Backboard (clean tempered-glass style matching theme)
      c.save();
      const boardH = hoop.boardBot - hoop.boardTop;
      const bw = 12;
      c.fillStyle = light ? 'rgba(248, 250, 252, 0.96)' : 'rgba(15, 23, 42, 0.78)';
      c.strokeStyle = isDirectlyAbove ? '#22c55e' : accent;
      c.lineWidth = 3;
      c.beginPath();
      if (c.roundRect) {
        c.roundRect(bx - bw / 2, hoop.boardTop, bw, boardH, 5);
      } else {
        c.rect(bx - bw / 2, hoop.boardTop, bw, boardH);
      }
      c.fill();
      c.stroke();

      // Inner accent edge strip on backboard
      c.fillStyle = hexToRgba(isDirectlyAbove ? '#22c55e' : accent, 0.55);
      const innerX = hoopSide === 'right' ? bx - bw / 2 + 1.5 : bx + bw / 2 - 4;
      c.fillRect(innerX, hoop.boardTop + 14, 2.5, boardH - 28);

      // Steel mounting bracket arm & collar
      c.strokeStyle = light ? 'rgba(71, 85, 105, 0.85)' : 'rgba(148, 163, 184, 0.82)';
      c.lineWidth = 5.5;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(bx, hy + 1);
      c.lineTo(hoopSide === 'right' ? rightRim : leftRim, hy + 1);
      c.stroke();

      // ── Standard Diamond-Weave Basketball Net ──
      const netH = 68;
      const cols = 7; // 7 diamonds across the rim
      const rows = 4; // 4 stacked braided diamond tiers
      const topHalf = hoop.rimW * 0.47;
      const botHalf = hoop.rimW * 0.28;
      const swing = hoop.netSwing;

      // Build staggered knot rows (realistic tapered bell silhouette)
      const netRows = [];
      for (let r = 0; r <= rows; r++) {
        const f = r / rows;
        // Slight bell curve taper (wider near top, cinched near bottom)
        const halfW = topHalf + (botHalf - topHalf) * Math.pow(f, 0.78);
        const rowY = hy + 4 + netH * f;
        const rowSwing = swing * Math.pow(f, 1.38);
        const count = cols + (r % 2 === 0 ? 1 : 0);
        const pts = [];
        for (let i = 0; i < count; i++) {
          let t;
          if (r % 2 === 0) {
            t = i / cols;
          } else {
            t = (i + 0.5) / cols;
          }
          pts.push({
            x: hx - halfW + halfW * 2 * t + rowSwing,
            y: rowY
          });
        }
        netRows.push(pts);
      }

      // Soft back-layer net depth shadow
      const backCord = light ? 'rgba(51, 65, 85, 0.26)' : 'rgba(148, 163, 184, 0.34)';
      const mainCord = light ? 'rgba(30, 41, 59, 0.88)' : 'rgba(248, 250, 252, 0.92)';
      const accentCord = hexToRgba(isDirectlyAbove ? '#22c55e' : accent, light ? 0.55 : 0.48);

      c.lineJoin = 'round';
      c.lineCap = 'round';

      // Back translucent depth ellipse slightly offset for 3D net volume
      c.strokeStyle = backCord;
      c.lineWidth = 1.6;
      for (let r = 0; r < rows; r++) {
        const cur = netRows[r];
        const nxt = netRows[r + 1];
        c.beginPath();
        for (let i = 0; i < cur.length; i++) {
          const p = cur[i];
          if (r % 2 === 0) {
            if (i < nxt.length) { c.moveTo(p.x, p.y - 1); c.lineTo(nxt[i].x, nxt[i].y - 1); }
            if (i - 1 >= 0) { c.moveTo(p.x, p.y - 1); c.lineTo(nxt[i - 1].x, nxt[i - 1].y - 1); }
          } else {
            c.moveTo(p.x, p.y - 1);
            c.lineTo(nxt[i].x, nxt[i].y - 1);
            c.moveTo(p.x, p.y - 1);
            c.lineTo(nxt[i + 1].x, nxt[i + 1].y - 1);
          }
        }
        c.stroke();
      }

      // Main foreground diamond-weave braided cords
      c.strokeStyle = mainCord;
      c.lineWidth = 2.05;
      for (let r = 0; r < rows; r++) {
        const cur = netRows[r];
        const nxt = netRows[r + 1];
        c.beginPath();
        for (let i = 0; i < cur.length; i++) {
          const p = cur[i];
          if (r % 2 === 0) {
            if (i < nxt.length) {
              const q = nxt[i];
              c.moveTo(p.x, p.y);
              c.quadraticCurveTo((p.x + q.x) * 0.5 + swing * 0.04, (p.y + q.y) * 0.5 + 1.4, q.x, q.y);
            }
            if (i - 1 >= 0) {
              const q = nxt[i - 1];
              c.moveTo(p.x, p.y);
              c.quadraticCurveTo((p.x + q.x) * 0.5 + swing * 0.04, (p.y + q.y) * 0.5 + 1.4, q.x, q.y);
            }
          } else {
            const q1 = nxt[i];
            const q2 = nxt[i + 1];
            c.moveTo(p.x, p.y);
            c.quadraticCurveTo((p.x + q1.x) * 0.5 + swing * 0.04, (p.y + q1.y) * 0.5 + 1.4, q1.x, q1.y);
            c.moveTo(p.x, p.y);
            c.quadraticCurveTo((p.x + q2.x) * 0.5 + swing * 0.04, (p.y + q2.y) * 0.5 + 1.4, q2.x, q2.y);
          }
        }
        c.stroke();
      }

      // Top rim hook loops attaching net to rim + subtle theme knot sheen
      for (let i = 0; i < netRows[0].length; i++) {
        const p = netRows[0][i];
        c.strokeStyle = i % 2 === 0 ? accentCord : mainCord;
        c.lineWidth = 1.9;
        c.beginPath();
        c.arc(p.x, hy + 2.5, 2.6, 0, Math.PI);
        c.stroke();
      }

      // Subtle knot dots on interior mesh intersections
      c.fillStyle = accentCord;
      for (let r = 1; r < rows; r++) {
        for (let i = 0; i < netRows[r].length; i++) {
          const p = netRows[r][i];
          c.beginPath();
          c.arc(p.x, p.y, 1.45, 0, Math.PI * 2);
          c.fill();
        }
      }

      // Bottom open loop scallops
      c.strokeStyle = accentCord;
      c.lineWidth = 1.65;
      const bottomRow = netRows[rows];
      c.beginPath();
      for (let i = 0; i < bottomRow.length - 1; i++) {
        const a = bottomRow[i];
        const b = bottomRow[i + 1];
        c.moveTo(a.x, a.y);
        c.quadraticCurveTo((a.x + b.x) * 0.5, a.y + 4.5, b.x, b.y);
      }
      c.stroke();

      // 3D-shaded orange steel rim bar
      const rimColor = isDirectlyAbove ? '#22c55e' : '#ff6b1a';
      c.strokeStyle = 'rgba(124, 45, 18, 0.55)';
      c.lineWidth = 8.5;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(leftRim, hy + 1.2);
      c.lineTo(rightRim, hy + 1.2);
      c.stroke();

      c.strokeStyle = rimColor;
      c.lineWidth = 6.5;
      c.beginPath();
      c.moveTo(leftRim, hy);
      c.lineTo(rightRim, hy);
      c.stroke();

      // Specular rim highlight line
      c.strokeStyle = 'rgba(255, 255, 255, 0.42)';
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(leftRim + 4, hy - 1.7);
      c.lineTo(rightRim - 4, hy - 1.7);
      c.stroke();

      // Subtle theme-tinted rim ring end caps
      c.fillStyle = isDirectlyAbove ? '#22c55e' : accent;
      c.beginPath();
      c.arc(leftRim, hy, 2.2, 0, Math.PI * 2);
      c.arc(rightRim, hy, 2.2, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }

    function stepPhysics(w, h) {
      hoop.enter += (1 - hoop.enter) * 0.14;
      hoop.netSwing *= 0.88;

      if (phase === 'parked') {
        // Smoothly glide and rest at the fixed ready spot after scoring
        ball.x += (parkPos.x - ball.x) * 0.11;
        ball.y += (parkPos.y - ball.y) * 0.11;
        ball.vx = 0;
        ball.vy = 0;
        ball.spin *= 0.85;
        ball.angle += ball.spin;
      } else if (phase === 'fly') {
        ball.prevY = ball.y;
        ball.vy += GRAVITY;

        // Gentle funnel assist when ball falls downward near the rim opening
        if (!ball.scored && ball.vy > 0 && ball.y > hoop.y - 46 && ball.y < hoop.y + 10) {
          const dxCenter = hoop.x - ball.x;
          if (Math.abs(dxCenter) < hoop.rimW * 0.44) {
            ball.vx += dxCenter * 0.018;
          }
        }

        ball.x += ball.vx;
        ball.y += ball.vy;
        ball.angle += ball.spin;

        // Backboard collision
        const bx = hoop.boardX;
        if (ball.y > hoop.boardTop - ball.r * 0.35 && ball.y < hoop.boardBot + ball.r * 0.35) {
          if (Math.abs(ball.x - bx) < ball.r + 5) {
            ball.x = ball.x < bx ? bx - ball.r - 5 : bx + ball.r + 5;
            ball.vx *= -0.62;
            ball.spin *= 0.7;
          }
        }

        // Forgiving rim edge bounces
        const leftRim = { x: hoop.x - hoop.rimW / 2, y: hoop.y };
        const rightRim = { x: hoop.x + hoop.rimW / 2, y: hoop.y };
        [leftRim, rightRim].forEach((pt) => {
          const dx = ball.x - pt.x;
          const dy = ball.y - pt.y;
          const dist = Math.hypot(dx, dy);
          const minDist = ball.r + 3;
          if (dist < minDist && dist > 0.01) {
            const nx = dx / dist;
            const ny = dy / dist;
            ball.x = pt.x + nx * minDist;
            ball.y = pt.y + ny * minDist;
            const dot = ball.vx * nx + ball.vy * ny;
            if (dot < 0) {
              ball.vx = (ball.vx - 1.5 * dot * nx) * 0.68;
              ball.vy = (ball.vy - 1.5 * dot * ny) * 0.68;
              hoop.netSwing += nx * 3.5;
            }
          }
        });

        // Score check (ball passing downward through generous rim opening)
        if (!ball.scored && ball.vy > 0 && ball.prevY < hoop.y + 6 && ball.y >= hoop.y) {
          if (Math.abs(ball.x - hoop.x) < hoop.rimW * 0.46) {
            ball.scored = true;
            ball.vx *= 0.3;
            ball.vy *= 0.62;
            hoop.netSwing = (ball.x >= hoop.x ? 22 : -22);
            score += 1;
            if (score > best) {
              best = score;
              try { localStorage.setItem('omar_bball_best', String(best)); } catch (e) { /* ignore */ }
            }
            syncScore();
            spawnConfetti(hoop.x, hoop.y + 12);
            const msgs = ['Swish! 🎉', 'Nothing But Net! 🎉', 'Nice Shot! 🎉', 'Buckets! 🎉'];
            showBanner(msgs[score % msgs.length], `Score: ${score} · Best: ${best}`);
            scheduleNextHoop();
          }
        }

        // After scoring and passing through the net, park the ball at the fixed resting spot
        if (ball.scored && ball.y >= hoop.y + 52) {
          parkPos = getParkSpot();
          ball.vx = 0;
          ball.vy = 0;
          phase = 'parked';
        }

        // Side walls & ceiling containment
        if (ball.x - ball.r < 0) { ball.x = ball.r; ball.vx *= -0.72; }
        if (ball.x + ball.r > w) { ball.x = w - ball.r; ball.vx *= -0.72; }
        if (ball.y - ball.r < 0) { ball.y = ball.r; ball.vy *= -0.6; }

        // If NOT scored, let the ball fall straight down off the bottom and close back to normal
        if (!ball.scored && ball.y - ball.r > h + 24) {
          closeArena();
          return;
        }
      }

      // Update confetti
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vy += 0.22;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += 0.14;
        p.life -= 0.016;
        if (p.life <= 0) particles.splice(i, 1);
      }
    }

    function drawArena() {
      if (!arenaOpen) { arenaRaf = 0; return; }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (arenaCanvas.width !== Math.round(w * dpr) || arenaCanvas.height !== Math.round(h * dpr)) {
        arenaCanvas.width = Math.round(w * dpr);
        arenaCanvas.height = Math.round(h * dpr);
      }
      actx.setTransform(dpr, 0, 0, dpr, 0, 0);
      actx.clearRect(0, 0, w, h);

      stepPhysics(w, h);
      if (!arenaOpen) return;

      drawHoop(actx);

      // Subtle resting spot ring when parked after a basket
      if (phase === 'parked') {
        const accent = getAccentHex();
        actx.save();
        actx.strokeStyle = accent;
        actx.globalAlpha = 0.45;
        actx.lineWidth = 2;
        actx.beginPath();
        actx.ellipse(ball.x, ball.y + ball.r + 6, ball.r * 0.9, 6.5, 0, 0, Math.PI * 2);
        actx.stroke();
        actx.restore();
      } else {
        // Light shadow while dragging or flying
        const distFloor = Math.max(0, (h - FLOOR_PAD) - (ball.y + ball.r));
        const sScale = Math.max(0.18, 1 - distFloor / 560);
        actx.fillStyle = `rgba(0,0,0,${(0.24 * sScale).toFixed(2)})`;
        actx.beginPath();
        actx.ellipse(ball.x, h - FLOOR_PAD + 2, ball.r * 0.88 * sScale, 6 * sScale, 0, 0, Math.PI * 2);
        actx.fill();
      }

      drawBasketball(actx, ball.x, ball.y, ball.r, ball.angle);

      // Confetti burst
      particles.forEach((p) => {
        actx.save();
        actx.globalAlpha = Math.max(0, p.life);
        actx.translate(p.x, p.y);
        actx.rotate(p.rot);
        actx.fillStyle = p.color;
        actx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        actx.restore();
      });

      arenaRaf = requestAnimationFrame(drawArena);
    }

    let activeDragPid = null;

    // ── Pointer & Touch Events (Press-and-Hold Ring Loader + 1:1 Drag) ──
    stage.addEventListener('pointerdown', (e) => {
      if (arenaOpen || ballDroppedByScroll || scrollAnim !== 'none') return;
      if (e.target.closest('.bball-restore-btn')) return;
      const rect = canvas.getBoundingClientRect();
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;
      const dist = Math.hypot(lx - idleBall.x, ly - idleBall.y);
      // Only start hold ring when pressing on/near the basketball itself
      if (dist <= idleBall.r * 1.95) {
        if (e.pointerType === 'touch') e.preventDefault();
        holdActive = true;
        holdStartTime = performance.now();
        holdStartX = e.clientX;
        holdStartY = e.clientY;
        holdProgress = 0;
        activeDragPid = e.pointerId;
        try { stage.setPointerCapture(e.pointerId); } catch (err) {}
        if (!idleRaf) idleRaf = requestAnimationFrame(drawIdle);
      }
    });

    // Block native scroll while holding/charging the basketball OR dragging it in the open arena
    stage.addEventListener('touchmove', (e) => {
      if (holdActive || (arenaOpen && phase === 'drag')) {
        e.preventDefault();
      }
    }, { passive: false });

    window.addEventListener('touchmove', (e) => {
      if (holdActive || (arenaOpen && phase === 'drag')) {
        e.preventDefault();
      }
    }, { passive: false });

    window.addEventListener('pointermove', (e) => {
      // Cancel press-and-hold immediately if user is scrolling/dragging away before arena opens
      if (holdActive && !arenaOpen) {
        const moved = Math.hypot(e.clientX - holdStartX, e.clientY - holdStartY);
        if (moved > HOLD_MOVE_LIMIT) {
          cancelHold();
          activeDragPid = null;
        }
      }
      if (!arenaOpen || phase !== 'drag') return;
      if (activeDragPid !== null && e.pointerId !== activeDragPid) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const nx = Math.max(ball.r, Math.min(w - ball.r, e.clientX));
      const ny = Math.max(ball.r, Math.min(h - FLOOR_PAD - ball.r, e.clientY));
      const dx = nx - ball.x;
      ball.prevY = ball.y;
      ball.x = nx;
      ball.y = ny;
      ball.angle += dx * 0.025;
      recordSample(nx, ny);
    });

    overlay.addEventListener('pointerdown', (e) => {
      if (e.target.closest('#bball-close-btn')) return;
      e.preventDefault();
      const dist = Math.hypot(e.clientX - ball.x, e.clientY - ball.y);
      if (dist <= ball.r * 3.0 || phase === 'parked' || phase === 'idle') {
        activeDragPid = e.pointerId;
        try { overlay.setPointerCapture(e.pointerId); } catch (err) {}
        startDrag(e.clientX, e.clientY);
      }
    });

    // Block native mobile page scroll/pull-to-refresh while dragging ball upward
    overlay.addEventListener('touchmove', (e) => {
      if (arenaOpen && phase === 'drag') {
        e.preventDefault();
      }
    }, { passive: false });

    const finishDragPointer = (e) => {
      cancelHold();
      if (!arenaOpen || phase !== 'drag') return;
      if (e && activeDragPid !== null && e.pointerId !== activeDragPid) return;
      if (e && activeDragPid !== null) {
        try { overlay.releasePointerCapture(activeDragPid); } catch (err) {}
      }
      activeDragPid = null;
      releaseDrag();
    };

    window.addEventListener('pointerup', finishDragPointer);

    window.addEventListener('pointercancel', (e) => {
      // Only cancel hold ring if arena isn't open; avoid spurious drop mid-drag on touch
      cancelHold();
      if (arenaOpen && phase === 'drag' && e && activeDragPid !== null && e.pointerId === activeDragPid) {
        return;
      }
    });

    window.addEventListener('blur', () => {
      cancelHold();
      if (arenaOpen && phase === 'drag') {
        activeDragPid = null;
        releaseDrag();
      }
    });

    // Bring Back Ball button click (respawns with soft drop-in bounce)
    restoreBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      restoreBtn.classList.remove('is-visible');
      ballDroppedByScroll = false;
      scrollAnim = 'respawn';
      respawnY = -getSharedBallRadius() * 1.6;
      respawnVy = 2.5;
      if (!idleRaf && !arenaOpen) idleRaf = requestAnimationFrame(drawIdle);
    });

    // Homepage Scroll-Top Bounce & Fall Across ENTIRE Website (rAF-throttled)
    let scrollCheckTicking = false;
    function checkScrollTopDrop() {
      if (scrollCheckTicking) return;
      scrollCheckTicking = true;
      requestAnimationFrame(() => {
        scrollCheckTicking = false;
        if (holdActive) cancelHold(false);
        if (arenaOpen || ballDroppedByScroll || scrollAnim !== 'none') return;
        const rect = stage.getBoundingClientRect();
        // Trigger once when scrolling down pushes the card up to the header edge
        if (rect.top <= 74 && rect.bottom > 24) {
          launchViewportFallFX();
        }
      });
    }
    window.addEventListener('scroll', checkScrollTopDrop, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && isVisible && !arenaOpen && !ballDroppedByScroll && !idleRaf) {
        idleRaf = requestAnimationFrame(drawIdle);
      }
    });

    closeBtn.addEventListener('click', closeArena);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && arenaOpen) closeArena();
    });
    window.addEventListener('resize', () => {
      if (arenaOpen) {
        placeHoop(false);
        ball.x = Math.min(ball.x, window.innerWidth - ball.r);
        ball.y = Math.min(ball.y, window.innerHeight - FLOOR_PAD - ball.r);
      }
    });

    const startLoop = () => {
      if (!idleRaf && isVisible && !arenaOpen && (!ballDroppedByScroll || scrollAnim !== 'none')) {
        idleRaf = requestAnimationFrame(drawIdle);
      }
    };
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        isVisible = Boolean(entries[0] && entries[0].isIntersecting);
        if (isVisible) startLoop();
      }, { rootMargin: '120px' });
      obs.observe(stage);
    }
    startLoop();
  }

  /* ── 3B. Animated Multi-Tab Code -> Live UI Lab ──────────── */
  function initCodePreviewToggle() {
    const codeView = document.getElementById('demo-code-view');
    const previewView = document.getElementById('demo-preview-view');
    const buttons = document.querySelectorAll('[data-demo-tab]');
    const modeBtn = document.getElementById('lc-mode-btn');
    const latencyEl = document.getElementById('lc-latency');
    const throughputEl = document.getElementById('lc-throughput');
    const statusEl = document.getElementById('lc-status-text');
    if (!codeView || !previewView || !buttons.length) return;

    const snippets = {
      react: `<span class="c">// Real-time AI telemetry card · React + Hooks</span>
<span class="k">export function</span> <span class="t">TelemetryCard</span>({ pipeline }) {
  <span class="k">const</span> [mode, setMode] = useState(<span class="s">'turbo'</span>);
  <span class="k">const</span> stats = useStreamMetrics(pipeline, mode);

  <span class="k">return</span> (
    <span class="t">&lt;div</span> <span class="k">className</span>=<span class="s">"glass-shimmer"</span><span class="t">&gt;</span>
      <span class="t">&lt;PulseBadge</span> live={stats.healthy} <span class="t">/&gt;</span>
      <span class="t">&lt;MetricGrid</span> data={stats.snapshot} <span class="t">/&gt;</span>
      <span class="t">&lt;WaveBars</span> active={mode === <span class="s">'turbo'</span>} <span class="t">/&gt;</span>
    <span class="t">&lt;/div&gt;</span>
  );
}`,
      css: `<span class="c">/* GPU-composited shimmer & pulse choreography */</span>
<span class="t">.glass-shimmer::after</span> {
  <span class="k">background</span>: <span class="s">linear-gradient(110deg, transparent, #38bdf822, transparent)</span>;
  <span class="k">animation</span>: shimmerSweep <span class="s">3.4s infinite linear</span>;
}
<span class="k">@keyframes</span> shimmerSweep {
  <span class="k">0%</span>   { <span class="k">transform</span>: translateX(<span class="s">-100%</span>); }
  <span class="k">100%</span> { <span class="k">transform</span>: translateX(<span class="s">100%</span>); }
}`,
      webhook: `<span class="c">// n8n -> Telegram instant AI agent dispatch</span>
<span class="k">async function</span> <span class="t">onLeadWebhook</span>(payload) {
  <span class="k">const</span> summary = <span class="k">await</span> aiAgent.classify(payload);
  <span class="k">return</span> fetch(<span class="s">\`https://api.telegram.org/bot\${TOKEN}/sendMessage\`</span>, {
    <span class="k">method</span>: <span class="s">'POST'</span>,
    <span class="k">body</span>: JSON.stringify({ <span class="k">chat_id</span>: ADMIN_ID, <span class="k">text</span>: summary })
  });
}`
    };

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.demoTab;
        buttons.forEach((b) => b.classList.toggle('active', b === btn));
        if (mode === 'preview') {
          codeView.classList.add('hidden');
          previewView.classList.add('active');
        } else {
          previewView.classList.remove('active');
          codeView.classList.remove('hidden');
          codeView.innerHTML = snippets[mode] || snippets.react;
        }
      });
    });

    if (modeBtn) {
      let turbo = true;
      modeBtn.addEventListener('click', () => {
        turbo = !turbo;
        modeBtn.textContent = turbo ? 'Turbo: ON' : 'Eco: ON';
        if (latencyEl) latencyEl.textContent = turbo ? '18ms' : '42ms';
        if (throughputEl) throughputEl.textContent = turbo ? '1.4k/s' : '640/s';
        if (statusEl) statusEl.textContent = turbo ? 'LIVE · STREAMING' : 'ECO · BALANCED';
      });
    }
  }

  /* ── 3B2. Interactive UI/UX Design Theme Lab ─────────────── */
  function initUxThemeLab() {
    const lab = document.getElementById('ux-theme-lab');
    if (!lab) return;
    const swatches = lab.querySelectorAll('[data-lab-accent]');
    const modes = lab.querySelectorAll('[data-lab-mode]');
    const radii = lab.querySelectorAll('[data-lab-radius]');
    const applyBtn = document.getElementById('ux-apply-site');
    const syncNote = document.getElementById('ux-sync-note');

    const themeKey = window.OMAR_THEME_KEY || 'omar_accent_theme';
    const modeKey = window.OMAR_MODE_KEY || 'omar_site_mode';
    const radiusKey = window.OMAR_RADIUS_KEY || 'omar_site_radius';

    const themes = {
      sapphire: { accent: '#38bdf8', glow: 'rgba(56, 189, 248, 0.72)', label: 'Sapphire + Amber', site: '' },
      lime:     { accent: '#CEE3A0', glow: 'rgba(206, 227, 160, 0.78)', label: 'Sage Lime (#CEE3A0)', site: 'lime' },
      violet:   { accent: '#a78bfa', glow: 'rgba(167, 139, 250, 0.72)', label: 'Violet + Ice', site: 'violet' },
      emerald:  { accent: '#34d399', glow: 'rgba(52, 211, 153, 0.72)', label: 'Emerald + Gold', site: 'emerald' },
      sunset:   { accent: '#fb7185', glow: 'rgba(251, 113, 133, 0.72)', label: 'Coral + Amber', site: 'sunset' }
    };

    let currentAccentKey = 'sapphire';
    let currentMode = 'dark';
    let currentRadius = 'soft';

    function updatePreviewCard() {
      const t = themes[currentAccentKey] || themes.sapphire;
      const isDark = currentMode === 'dark';
      const r = currentRadius === 'sharp' ? '3px' : '14px';
      swatches.forEach((s) => s.classList.toggle('active', s.dataset.labAccent === currentAccentKey));
      modes.forEach((m) => m.classList.toggle('active', m.dataset.labMode === currentMode));
      radii.forEach((x) => x.classList.toggle('active', x.dataset.labRadius === currentRadius));
      lab.style.setProperty('--lab-accent', t.accent);
      lab.style.setProperty('--lab-bg', isDark ? '#0b1322' : '#f8fafc');
      lab.style.setProperty('--lab-ink', isDark ? '#f1f5f9' : '#0f172a');
      lab.style.setProperty('--lab-muted', isDark ? '#94a3b8' : '#334155');
      lab.style.setProperty('--lab-border', isDark ? t.accent : '#0f172a');
      lab.style.setProperty('--lab-card', isDark ? '#111d33' : '#ffffff');
      lab.style.setProperty('--lab-radius', r);
      if (syncNote) {
        syncNote.textContent = `Ready: ${t.label} · ${isDark ? 'Dark' : 'Light'} · ${currentRadius === 'sharp' ? 'Sharp' : 'Soft'}`;
      }
    }

    function applyToEntireSite(triggerEl) {
      const t = themes[currentAccentKey] || themes.sapphire;

      // Radial light-beam ripple expanding straight out of the Apply button
      let ripple = document.getElementById('theme-ripple');
      if (!ripple) {
        ripple = document.createElement('div');
        ripple.id = 'theme-ripple';
        ripple.setAttribute('aria-hidden', 'true');
        document.body.appendChild(ripple);
      }
      const rect = (triggerEl || lab).getBoundingClientRect();
      ripple.style.left = `${rect.left + rect.width / 2}px`;
      ripple.style.top = `${rect.top + rect.height / 2}px`;
      ripple.style.background = `radial-gradient(circle, ${t.glow} 0%, ${t.accent}44 42%, transparent 72%)`;
      ripple.classList.remove('burst');
      void ripple.offsetWidth;
      ripple.classList.add('burst');

      // Swap global attributes mid-wave (zero page reload)
      setTimeout(() => {
        if (t.site) {
          document.documentElement.setAttribute('data-accent', t.site);
          try { localStorage.setItem(themeKey, t.site); } catch (e) {}
        } else {
          document.documentElement.removeAttribute('data-accent');
          try { localStorage.removeItem(themeKey); } catch (e) {}
        }

        if (currentMode === 'light') {
          document.documentElement.setAttribute('data-mode', 'light');
          try { localStorage.setItem(modeKey, 'light'); } catch (e) {}
        } else {
          document.documentElement.removeAttribute('data-mode');
          try { localStorage.removeItem(modeKey); } catch (e) {}
        }

        if (currentRadius === 'sharp') {
          document.documentElement.setAttribute('data-radius', 'sharp');
          try { localStorage.setItem(radiusKey, 'sharp'); } catch (e) {}
        } else {
          document.documentElement.removeAttribute('data-radius');
          try { localStorage.removeItem(radiusKey); } catch (e) {}
        }

        window.dispatchEvent(new CustomEvent('omar-theme-changed', {
          detail: { accent: t, mode: currentMode, radius: currentRadius }
        }));
        if (syncNote) {
          syncNote.textContent = `Applied globally: ${t.label} · ${currentMode === 'dark' ? 'Dark' : 'Light'} · ${currentRadius === 'sharp' ? 'Sharp' : 'Soft'}`;
        }
        showToast(`Theme applied across all pages: ${t.label}`);
      }, 150);
    }

    try {
      const sa = localStorage.getItem(themeKey);
      if (sa && themes[sa]) currentAccentKey = sa;
      const sm = localStorage.getItem(modeKey);
      if (sm === 'light' || sm === 'dark') currentMode = sm;
      const sr = localStorage.getItem(radiusKey);
      if (sr === 'sharp' || sr === 'soft') currentRadius = sr;
    } catch (e) {}
    updatePreviewCard();

    swatches.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentAccentKey = btn.dataset.labAccent || 'sapphire';
        updatePreviewCard();
      });
    });

    modes.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentMode = btn.dataset.labMode === 'light' ? 'light' : 'dark';
        updatePreviewCard();
      });
    });

    radii.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentRadius = btn.dataset.labRadius === 'sharp' ? 'sharp' : 'soft';
        updatePreviewCard();
      });
    });

    if (applyBtn) {
      applyBtn.addEventListener('click', () => applyToEntireSite(applyBtn));
    }
  }

  /* ── 3B. Chrome Dino-Style Inline Endless Runner Game ───── */
  function initDinoGame() {
    const stage = document.getElementById('dino-stage');
    const canvas = document.getElementById('dino-canvas');
    const scoreEl = document.getElementById('dino-score');
    const bestEl = document.getElementById('dino-best');
    const hintEl = document.getElementById('dino-hint');
    if (!stage || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const BEST_KEY = 'omar_dino_best';
    let best = 0;
    try { best = parseInt(localStorage.getItem(BEST_KEY) || '0', 10) || 0; } catch (e) {}

    const fmt = (n) => String(Math.max(0, Math.floor(n))).padStart(5, '0');
    const isBn = () => ((typeof window.getSiteLang === 'function') ? window.getSiteLang() : (window.OMAR_LANG || 'en')) === 'bn';

    function syncHud() {
      if (scoreEl) scoreEl.textContent = fmt(score);
      if (bestEl) bestEl.textContent = fmt(best);
    }

    let W = 600, H = 258, DPR = 1, viewScale = 1;
    function resize() {
      DPR = Math.min(2, window.devicePixelRatio || 1);
      const r = stage.getBoundingClientRect();
      const cssW = Math.max(260, Math.floor(r.width));
      const cssH = Math.max(190, Math.floor(r.height));
      // Gentle zoom-out on narrow mobile screens for wider sight distance ahead (Chrome Dino feel)
      viewScale = cssW < 520 ? Math.max(0.68, cssW / 520) : 1;
      W = Math.floor(cssW / viewScale);
      H = Math.floor(cssH / viewScale);
      canvas.width = Math.floor(cssW * DPR);
      canvas.height = Math.floor(cssH * DPR);
      ctx.setTransform(DPR * viewScale, 0, 0, DPR * viewScale, 0, 0);
    }
    resize();

    const groundOffset = 42;
    const gY = () => H - groundOffset;

    let state = 'idle'; // idle | running | over
    let score = 0;
    let speed = 5.4;
    let frame = 0;
    let spawnTimer = 65;
    let ducking = false;
    let clouds = [
      { x: 110, y: 54, w: 46 },
      { x: 320, y: 38, w: 58 },
      { x: 520, y: 66, w: 40 }
    ];
    let groundDots = [];
    for (let i = 0; i < 28; i++) groundDots.push({ x: Math.random() * 800, s: 1 + Math.random() * 2.5, dy: 6 + Math.random() * 14 });
    let obstacles = [];

    const dino = {
      x: 56, y: 0, w: 32, h: 38, vy: 0, grounded: true, runTick: 0
    };
    dino.y = gY() - dino.h;

    function getThemeColors() {
      const rootStyle = getComputedStyle(document.documentElement);
      const accent = (rootStyle.getPropertyValue('--accent') || '#38bdf8').trim() || '#38bdf8';
      const light = document.documentElement.getAttribute('data-mode') === 'light';
      return {
        accent,
        dino: light ? '#1e293b' : '#f1f5f9',
        eye: light ? '#f8fafc' : '#050911',
        ground: light ? 'rgba(15, 23, 42, 0.34)' : 'rgba(226, 232, 240, 0.3)',
        cloud: light ? 'rgba(15, 23, 42, 0.12)' : 'rgba(226, 232, 240, 0.16)',
        text: light ? '#0f172a' : '#f8fafc',
        sub: light ? '#475569' : '#94a3b8'
      };
    }

    function resetGame() {
      score = 0;
      speed = 5.4;
      frame = 0;
      spawnTimer = 60;
      obstacles = [];
      ducking = false;
      dino.h = 38;
      dino.y = gY() - dino.h;
      dino.vy = 0;
      dino.grounded = true;
      state = 'running';
      if (hintEl) hintEl.classList.add('is-hidden');
      syncHud();
    }

    function jump() {
      if (state === 'idle' || state === 'over') {
        resetGame();
        return;
      }
      if (dino.grounded) {
        dino.vy = -12.4;
        dino.grounded = false;
      }
    }

    function spawnObstacle() {
      const useBird = score > 220 && Math.random() < 0.24;
      if (useBird) {
        const flyHigh = Math.random() < 0.5;
        obstacles.push({
          type: 'bird',
          x: W + 24,
          y: flyHigh ? gY() - 64 : gY() - 36,
          w: 36,
          h: 22,
          flap: 0
        });
      } else {
        const tall = Math.random() < 0.45;
        const multi = Math.random() < 0.28;
        const cw = multi ? 34 : 18;
        const ch = tall ? 46 : 34;
        obstacles.push({
          type: 'cactus',
          x: W + 24,
          y: gY() - ch,
          w: cw,
          h: ch,
          multi
        });
      }
    }

    function drawDino(col) {
      const x = Math.round(dino.x);
      const y = Math.round(dino.y);
      ctx.fillStyle = col.dino;

      if (ducking && dino.grounded) {
        // Ducking silhouette
        ctx.fillRect(x, y + 6, 36, 16);
        ctx.fillRect(x + 28, y, 16, 14);
        ctx.fillStyle = col.eye;
        ctx.fillRect(x + 36, y + 4, 3, 3);
        ctx.fillStyle = col.dino;
        const legOff = (Math.floor(frame / 6) % 2 === 0) ? 0 : 8;
        ctx.fillRect(x + 6 + legOff, y + 22, 6, 8);
        ctx.fillRect(x + 20 - legOff, y + 22, 6, 8);
        return;
      }

      // Crisp modern geometric Chrome-style T-Rex
      ctx.fillRect(x + 12, y, 20, 14);        // head
      ctx.fillRect(x + 18, y + 10, 14, 5);    // jaw
      ctx.fillStyle = col.accent;
      ctx.fillRect(x + 23, y + 3, 3.5, 3.5);  // glowing eye
      ctx.fillStyle = col.dino;
      ctx.fillRect(x + 6, y + 13, 18, 17);    // torso
      ctx.fillRect(x, y + 17, 7, 6);          // tail
      ctx.fillRect(x + 24, y + 17, 6, 4);     // arm
      // Animated running legs
      const stride = (state === 'running' && dino.grounded) ? (Math.floor(frame / 6) % 2) : 0;
      if (stride === 0) {
        ctx.fillRect(x + 8, y + 30, 5, 9);
        ctx.fillRect(x + 18, y + 30, 5, 6);
      } else {
        ctx.fillRect(x + 8, y + 30, 5, 6);
        ctx.fillRect(x + 18, y + 30, 5, 9);
      }
      if (state === 'over') {
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(x + 22, y + 2, 5, 5);
      }
    }

    function drawCactus(o, col) {
      ctx.fillStyle = col.accent;
      const x = Math.round(o.x);
      const y = Math.round(o.y);
      if (o.multi) {
        // Double cactus cluster
        ctx.fillRect(x + 4, y + 6, 8, o.h - 6);
        ctx.fillRect(x, y + 16, 4, 4);
        ctx.fillRect(x + 12, y + 14, 4, 4);
        ctx.fillRect(x + 21, y, 8, o.h);
        ctx.fillRect(x + 17, y + 14, 4, 4);
        ctx.fillRect(x + 29, y + 11, 5, 4);
      } else {
        ctx.fillRect(x + 5, y, 8, o.h);
        ctx.fillRect(x, y + 12, 5, 4);
        ctx.fillRect(x, y + 6, 4, 8);
        ctx.fillRect(x + 13, y + 10, 5, 4);
        ctx.fillRect(x + 14, y + 5, 4, 7);
      }
    }

    function drawBird(o, col) {
      ctx.fillStyle = col.dino;
      const x = Math.round(o.x);
      const y = Math.round(o.y);
      const up = Math.floor(frame / 8) % 2 === 0;
      ctx.fillRect(x + 4, y + 8, 26, 8);
      ctx.fillRect(x, y + 10, 6, 4);
      ctx.fillStyle = col.accent;
      if (up) ctx.fillRect(x + 12, y, 10, 9);
      else ctx.fillRect(x + 12, y + 15, 10, 8);
    }

    function hit(o) {
      const pad = 6;
      return (
        dino.x + pad < o.x + o.w - pad &&
        dino.x + dino.w - pad > o.x + pad &&
        dino.y + pad < o.y + o.h - pad &&
        dino.y + dino.h - pad > o.y + pad
      );
    }

    function step() {
      const col = getThemeColors();
      ctx.clearRect(0, 0, W, H);

      // Clouds
      ctx.fillStyle = col.cloud;
      clouds.forEach((c) => {
        if (state === 'running') c.x -= speed * 0.22;
        if (c.x + c.w < -10) { c.x = W + 20; c.y = 32 + Math.random() * 56; }
        ctx.beginPath();
        ctx.roundRect(c.x, c.y, c.w, 12, 6);
        ctx.fill();
      });

      // Ground line & pebbles
      const gy = gY();
      ctx.strokeStyle = col.ground;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(W, gy);
      ctx.stroke();

      ctx.fillStyle = col.ground;
      groundDots.forEach((d) => {
        if (state === 'running') d.x -= speed;
        if (d.x < -8) d.x = W + Math.random() * 40;
        ctx.fillRect(d.x, gy + d.dy, d.s * 2, 2);
      });

      if (state === 'running') {
        frame++;
        score += 0.16;
        speed = Math.min(11.5, 5.4 + score * 0.0042);

        // Physics
        const targetH = (ducking && dino.grounded) ? 28 : 38;
        dino.h = targetH;
        dino.vy += 0.68;
        dino.y += dino.vy;
        if (dino.y >= gy - dino.h) {
          dino.y = gy - dino.h;
          dino.vy = 0;
          dino.grounded = true;
        }

        // Obstacles
        spawnTimer--;
        if (spawnTimer <= 0) {
          spawnObstacle();
          spawnTimer = Math.max(40, Math.floor(78 + Math.random() * 48 - speed * 2.2));
        }

        for (let i = obstacles.length - 1; i >= 0; i--) {
          const o = obstacles[i];
          o.x -= speed;
          if (o.type === 'bird') drawBird(o, col);
          else drawCactus(o, col);

          if (hit(o)) {
            state = 'over';
            if (score > best) {
              best = Math.floor(score);
              try { localStorage.setItem(BEST_KEY, String(best)); } catch (e) {}
            }
            syncHud();
            break;
          }
          if (o.x + o.w < -20) obstacles.splice(i, 1);
        }

        if (frame % 3 === 0) syncHud();
      } else {
        obstacles.forEach((o) => {
          if (o.type === 'bird') drawBird(o, col);
          else drawCactus(o, col);
        });
      }

      drawDino(col);

      if (state === 'over') {
        ctx.fillStyle = col.text;
        ctx.font = '700 18px "Orbitron", "Inter", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(isBn() ? 'গেম ওভার' : 'GAME OVER', W / 2, H / 2 - 14);
        ctx.fillStyle = col.sub;
        ctx.font = '600 12px "Share Tech Mono", monospace';
        ctx.fillText(isBn() ? 'আবার খেলতে ক্লিক করুন বা Space চাপুন' : 'Click or press Space to restart', W / 2, H / 2 + 10);
      }

      rafId = requestAnimationFrame(step);
    }

    let rafId = requestAnimationFrame(step);

    let dinoHoldTimer = null;
    let dinoHoldStartX = 0;
    let dinoHoldStartY = 0;

    function clearDinoHold() {
      if (dinoHoldTimer) {
        clearTimeout(dinoHoldTimer);
        dinoHoldTimer = null;
      }
      stage.classList.remove('is-holding');
    }

    function syncDinoRunClass() {
      stage.classList.toggle('is-running', state === 'running');
    }

    stage.addEventListener('pointerdown', (e) => {
      syncDinoRunClass();
      if (e.pointerType === 'touch') {
        if (state === 'running') {
          e.preventDefault();
          jump();
          syncDinoRunClass();
          return;
        }
        // On mobile while idle/game-over: require brief press-and-hold so scrolling never starts the game
        clearDinoHold();
        dinoHoldStartX = e.clientX;
        dinoHoldStartY = e.clientY;
        stage.classList.add('is-holding');
        dinoHoldTimer = setTimeout(() => {
          dinoHoldTimer = null;
          stage.classList.remove('is-holding');
          jump();
          syncDinoRunClass();
        }, 320);
        return;
      }
      e.preventDefault();
      jump();
      syncDinoRunClass();
    });
    stage.addEventListener('pointermove', (e) => {
      if (dinoHoldTimer && Math.hypot(e.clientX - dinoHoldStartX, e.clientY - dinoHoldStartY) > 10) {
        clearDinoHold();
      }
    }, { passive: true });
    stage.addEventListener('pointerup', clearDinoHold);
    stage.addEventListener('pointercancel', clearDinoHold);
    window.addEventListener('keydown', (e) => {
      const activeTag = (document.activeElement && document.activeElement.tagName) || '';
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;
      if (document.activeElement === stage || state === 'running') {
        if (e.code === 'Space' || e.code === 'ArrowUp') {
          e.preventDefault();
          jump();
        } else if (e.code === 'ArrowDown') {
          ducking = true;
        }
      }
    });
    window.addEventListener('keyup', (e) => {
      if (e.code === 'ArrowDown') ducking = false;
    });
    window.addEventListener('resize', () => {
      resize();
      if (dino.grounded) dino.y = gY() - dino.h;
    }, { passive: true });
    syncHud();
  }

  /* ── 3C. FULL In-Built Knowledge AI Assistant ────────────── */
  function initMiniChat() {
    const msgs = document.getElementById('chat-messages');
    const form = document.getElementById('chat-form');
    const input = document.getElementById('chat-input');
    const quick = document.getElementById('chat-quick');
    const clearBtn = document.getElementById('chat-clear-btn');
    const fab = document.getElementById('nola-fab');
    const panel = document.getElementById('nola-panel');
    const closeBtn = document.getElementById('nola-close-btn');
    if (!msgs || !form || !input) return;

    const NURA_OPEN_KEY = 'omar_nura_open_v1';
    const NURA_HIST_KEY = 'omar_nura_history_v1';
    const NURA_CHIPS_KEY = 'omar_nura_chips_v1';

    function saveNuraOpen(open) {
      try { localStorage.setItem(NURA_OPEN_KEY, open ? '1' : '0'); } catch (e) {}
    }

    function saveNuraHistory(currentChips) {
      try {
        if (!msgs) return;
        const clone = msgs.cloneNode(true);
        // Remove transient typing rows before persisting
        clone.querySelectorAll('.chat-typing-row').forEach((n) => n.remove());
        // Cap HTML size safely (drop oldest rows if very large)
        while (clone.innerHTML.length > 45000 && clone.children.length > 2) {
          clone.removeChild(clone.firstElementChild);
        }
        localStorage.setItem(NURA_HIST_KEY, clone.innerHTML);
        if (Array.isArray(currentChips) && currentChips.length) {
          localStorage.setItem(NURA_CHIPS_KEY, JSON.stringify(currentChips));
        }
      } catch (e) {}
    }

    function restoreNuraState() {
      try {
        const savedHtml = localStorage.getItem(NURA_HIST_KEY);
        if (savedHtml && savedHtml.trim()) {
          msgs.innerHTML = savedHtml;
          msgs.scrollTop = msgs.scrollHeight;
        }
        const savedOpen = localStorage.getItem(NURA_OPEN_KEY);
        if (savedOpen === '1') {
          setOpen(true, true);
        }
      } catch (e) {}
    }

    function setOpen(open, silent) {
      if (!panel || !fab) return;
      panel.classList.toggle('is-open', open);
      fab.classList.toggle('is-open', open);
      if (open) fab.classList.add('is-seen');
      fab.setAttribute('aria-expanded', open ? 'true' : 'false');
      panel.setAttribute('aria-hidden', open ? 'false' : 'true');
      saveNuraOpen(open);
      if (open && !silent && window.innerWidth > 640) {
        setTimeout(() => { try { input.focus(); } catch (e) {} }, 120);
      }
    }

    if (fab && panel) {
      fab.addEventListener('click', (e) => {
        e.stopPropagation();
        setOpen(!panel.classList.contains('is-open'));
      });
      if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && panel.classList.contains('is-open')) setOpen(false);
      });
      // Keep NURA marked open when user clicks any internal link inside chat
      panel.addEventListener('click', (e) => {
        const link = e.target.closest('a[href]');
        if (link && panel.classList.contains('is-open')) {
          saveNuraOpen(true);
          saveNuraHistory();
        }
      });
      // Prevent scrolling on top of NURA from bleeding through to the background page
      panel.addEventListener('wheel', (e) => {
        if (!panel.classList.contains('is-open')) return;
        const inQuick = e.target.closest('.chat-quick');
        if (inQuick) return;
        const inMsgs = e.target.closest('#chat-messages');
        if (!inMsgs) {
          e.preventDefault();
          return;
        }
        const atTop = inMsgs.scrollTop <= 0 && e.deltaY < 0;
        const atBottom = inMsgs.scrollTop + inMsgs.clientHeight >= inMsgs.scrollHeight - 1 && e.deltaY > 0;
        if (inMsgs.scrollHeight <= inMsgs.clientHeight + 1 || atTop || atBottom) {
          e.preventDefault();
        }
      }, { passive: false });
      let panelTouchY = 0;
      panel.addEventListener('touchstart', (e) => {
        if (e.touches && e.touches.length) panelTouchY = e.touches[0].clientY;
      }, { passive: true });
      panel.addEventListener('touchmove', (e) => {
        if (!panel.classList.contains('is-open')) return;
        if (e.target.closest('.chat-quick')) return;
        const inMsgs = e.target.closest('#chat-messages');
        if (!inMsgs) {
          e.preventDefault();
          return;
        }
        if (inMsgs.scrollHeight <= inMsgs.clientHeight + 1) {
          e.preventDefault();
          return;
        }
        const curY = (e.touches && e.touches.length) ? e.touches[0].clientY : panelTouchY;
        const dy = panelTouchY - curY;
        const atTop = inMsgs.scrollTop <= 0 && dy < 0;
        const atBottom = inMsgs.scrollTop + inMsgs.clientHeight >= inMsgs.scrollHeight - 1 && dy > 0;
        if (atTop || atBottom) e.preventDefault();
      }, { passive: false });
    }

    const isErr404 = !!document.querySelector('.err-shell');
    const assetPrefix = isErr404 ? '/' : '';
    const NURA_AVATAR_HTML = `<img src="${assetPrefix}assets/images/nura.jpeg" alt="NURA" class="nura-avatar-img" loading="eager" onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='grid';"/><span class="nura-avatar-fallback" style="display:none" aria-hidden="true">N</span>`;

    // Desktop horizontal scroll for suggested chips (mouse wheel + drag + arrows)
    if (quick && !quick.dataset.deskScrollBound) {
      quick.dataset.deskScrollBound = '1';
      quick.addEventListener('wheel', (e) => {
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          e.preventDefault();
          quick.scrollLeft += e.deltaY * 1.15;
        }
      }, { passive: false });

      let isDown = false, startX = 0, scrollStart = 0;
      quick.addEventListener('pointerdown', (e) => {
        if (e.pointerType !== 'mouse') return;
        isDown = true;
        startX = e.pageX - quick.offsetLeft;
        scrollStart = quick.scrollLeft;
      });
      window.addEventListener('pointerup', () => { isDown = false; });
      quick.addEventListener('pointermove', (e) => {
        if (!isDown || e.pointerType !== 'mouse') return;
        const x = e.pageX - quick.offsetLeft;
        if (Math.abs(x - startX) > 4) quick.scrollLeft = scrollStart - (x - startX);
      });

      const prevArrow = document.getElementById('chat-quick-prev');
      const nextArrow = document.getElementById('chat-quick-next');
      const quickBar = quick.closest('.chat-quick-bar');
      if (prevArrow) prevArrow.addEventListener('click', () => { quick.scrollLeft -= 160; });
      if (nextArrow) nextArrow.addEventListener('click', () => { quick.scrollLeft += 160; });

      let scrollHintTimer = null;
      const syncQuickArrows = () => {
        if (!quickBar) return;
        const maxScroll = Math.max(0, quick.scrollWidth - quick.clientWidth);
        const atStart = quick.scrollLeft <= 2;
        const atEnd = quick.scrollLeft >= (maxScroll - 2);
        quickBar.classList.toggle('can-scroll', maxScroll > 4);
        quickBar.classList.toggle('at-start', atStart);
        quickBar.classList.toggle('at-end', atEnd);
      };
      quick.addEventListener('scroll', () => {
        syncQuickArrows();
        if (quickBar) {
          quickBar.classList.add('is-scrolling');
          if (scrollHintTimer) clearTimeout(scrollHintTimer);
          scrollHintTimer = setTimeout(() => {
            quickBar.classList.remove('is-scrolling');
          }, 900);
        }
      }, { passive: true });
      window.addEventListener('resize', syncQuickArrows, { passive: true });
      quick._syncArrows = syncQuickArrows;
      setTimeout(syncQuickArrows, 80);
    }

    const KB = [
      {
        id: 'nura',
        keys: ['nura', 'nola', 'assistant', 'who made you', 'who are you', 'তুমিকে', 'তুমি কে', 'নুরা', 'অ্যাসিস্ট্যান্ট'],
        reply: "I'm NURA, Rifat Hassan's personal AI portfolio assistant.",
        next: ['Who is Omar / Rifat?', 'Top projects & tools', 'Contact details']
      },
      {
        id: 'hours',
        keys: ['response time', 'reply time', 'when online', 'working hours', 'timezone', 'bst', 'meeting', 'call me', 'কখন রিপ্লাই', 'সময়সূচি', 'মিটিং', 'কল'],
        reply: "Omar operates on Asia/Dhaka (BST, UTC+6) and usually replies within a few hours on Telegram or WhatsApp.",
        next: ['Contact details', 'How to hire him?', 'Availability & hiring']
      },
      {
        id: 'freetools',
        keys: ['free tool', 'free tools', 'utility', 'utilities', 'privacy tool', 'browser tool', 'ফ্রি টুল', 'টুলস'],
        reply: "Free privacy-first browser utilities built by Omar include StyResizer, Elite QR Generator, Focus Clock, and PLO Routine Hub.",
        next: ['Top projects & tools', 'StyResizer tool', 'Elite QR Generator']
      },
      {
        id: 'greet',
        keys: ['hi', 'hello', 'hey', 'hy', 'hlo', 'helo', 'salam', 'assalam', 'assalamu alaikum', 'salaam', 'yo', 'start', 'ohey', 'shuno', 'bhai', 'bro', 'friend', 'হ্যালো', 'হাই', 'সালাম', 'আসসালামু', 'আসসালামু আলাইকুম', 'ওহে', 'শোনো', 'ভাই', 'বন্ধু'],
        reply: "Hi! I'm NURA, Omar Faruk's (Rifat Hassan) personal portfolio assistant. Ask me anything!",
        next: ['Who is Omar / Rifat?', 'Top projects & tools', 'Contact details']
      },
      {
        id: 'nomoskar',
        keys: ['nomoskar', 'nomoshkar', 'namaste', 'namaskar', 'adab', 'adaab', 'bonjour', 'hola', 'konnichiwa', 'marhaba', 'ciao', 'hallo', 'guten tag', 'salut', 'wa alaikum', 'walaikum', 'নমস্কার', 'নমস্তে', 'আদাব', 'ওয়ালাইকুম'],
        reply: "Warm greetings from Bangladesh! I'm NURA — Omar Faruk's (Rifat Hassan) portfolio AI assistant. Feel free to chat in English, বাংলা, or Banglish!",
        next: ['Who is Omar / Rifat?', 'Top projects & tools', 'Contact details']
      },
      {
        id: 'morning',
        keys: ['good morning', 'morning', 'gm', 'suprobhat', 'shuvo sokal', 'shubho sokal', 'sokal', 'শুভ সকাল', 'সুপ্রভাত'],
        reply: "Good morning! Hope your day is off to a great start. I'm NURA — how can I help you explore Omar's portfolio today?",
        next: ['Top projects & tools', 'Services offered', 'Contact details']
      },
      {
        id: 'afternoon',
        keys: ['good afternoon', 'afternoon', 'shuvo dupur', 'shubho dupur', 'dupur', 'শুভ দুপুর', 'শুভ অপরাহ্ণ'],
        reply: "Good afternoon! Welcome to Omar Faruk's portfolio. Ask me about his projects, ventures, bots, or how to get in touch.",
        next: ['Top projects & tools', 'TechyTuki & ventures', 'Contact details']
      },
      {
        id: 'evening',
        keys: ['good evening', 'evening', 'shuvo shondha', 'shubho shondha', 'shondha', 'শুভ সন্ধ্যা'],
        reply: "Good evening! Glad you stopped by. What would you like to know about Omar Faruk (Rifat Hassan)?",
        next: ['Who is Omar / Rifat?', 'Achievements & certificates', 'Contact details']
      },
      {
        id: 'night',
        keys: ['good night', 'goodnight', 'gn', 'sweet dreams', 'shuvo ratri', 'shubho ratri', 'ghumate jacchi', 'ghum', 'শুভ রাত্রি', 'ঘুমাবো', 'ঘুমাতে যাচ্ছি'],
        reply: "Good night and sweet dreams! Whenever you're back, I'll be right here with Omar's projects, bots, and contact details.",
        next: ['Contact details', 'Top projects & tools', 'View Resume / CV']
      },
      {
        id: 'bye',
        keys: ['bye', 'goodbye', 'good bye', 'see you', 'cya', 'later', 'take care', 'tc', 'farewell', 'tata', 'allah hafez', 'allah hafiz', 'khoda hafez', 'biday', 'abar kotha hobe', 'pore kotha hobe', 'বাই', 'গুড বাই', 'বিদায়', 'আল্লাহ হাফেজ', 'খোদা হাফেজ', 'টাটা', 'পরে কথা হবে', 'আবার কথা হবে'],
        reply: "Goodbye and take care! Thanks for visiting Omar Faruk's portfolio. Feel free to drop by anytime or reach out directly on Telegram @NotMrRifat.",
        next: ['Contact details', 'Top projects & tools', 'View Resume / CV']
      },
      {
        id: 'doing',
        keys: ['what are you doing', 'what r u doing', 'wyd', 'ki koro', 'ki korcho', 'ki korso', 'ki korteso', 'ki cholche', 'ki obostha', 'buesto', 'busy', 'কি করো', 'কী করো', 'কি করছো', 'কী করছো', 'কি করছিস', 'কী চলছে', 'ব্যস্ত নাকি'],
        reply: "Just hanging out in Omar's portfolio, helping visitors explore his projects, ventures, bots, and certificates! What are you looking to build or check out?",
        next: ['Top projects & tools', 'Telegram & AI bots', 'Contact details']
      },
      {
        id: 'rifat_status',
        keys: ['how is rifat', 'how is omar', 'rifat kemon', 'omar kemon', 'rifat bhai kemon', 'omar bhai kemon', 'rifat ki korche', 'rifat ki kortese', 'রিফাত কেমন', 'ওমর কেমন', 'রিফাত ভাই কেমন', 'ওমর ভাই কেমন', 'রিফাত কি করছে'],
        reply: "Omar (Rifat Hassan) is doing great and actively shipping web apps, AI automation tools, and TechyTuki projects from Tongi, Bangladesh! Want his direct contact to say hi?",
        next: ['Contact details', 'Top projects & tools', 'TechyTuki & ventures']
      },
      {
        id: 'wellbeing',
        keys: ['how are you', 'how r u', 'hru', 'how do you do', 'kemon acho', 'kemon aso', 'kemon achen', 'kemon asen', 'ki khobor', 'what is up', 'whats up', 'wassup', 'sup', 'valo acho', 'valoto', 'কেমন আছো', 'কেমন আছেন', 'কী খবর', 'কি খবর', 'ভালো আছো', 'ভালো আছেন', 'কী অবস্থা', 'কি অবস্থা'],
        reply: "I'm doing great and running super smoothly! Thanks for asking. How are you doing? Ask me anything about Omar Faruk (Rifat Hassan)!",
        next: ['Who is Omar / Rifat?', 'Top projects & tools', 'Contact details']
      },
      {
        id: 'compliment',
        keys: ['awesome', 'nice', 'cool', 'great', 'amazing', 'brilliant', 'superb', 'excellent', 'impressive', 'beautiful', 'love it', 'love your work', 'good job', 'well done', 'darun', 'oshadharon', 'sundor', 'shundor', 'joss', 'jos', 'sera', 'shera', 'fataphati', 'fatafati', 'bhalo', 'valo lagche', 'দারুণ', 'অসাধারণ', 'সুন্দর', 'জোস', 'সেরা', 'ফাটাফাটি', 'ভালো লাগছে', 'দারুন'],
        reply: "Thank you so much! That really means a lot — Omar puts real care into every detail, animation, and tool here. Let me know if you'd like to collaborate or explore more!",
        next: ['Top projects & tools', 'How to hire him?', 'Contact details']
      },
      {
        id: 'human',
        keys: ['are you human', 'are you real', 'are you a bot', 'are you ai', 'bot naki', 'manush naki', 'ai naki', 'robot', 'who made you', 'who built you', 'ke banaiyse', 'ke baniyeche', 'তুমি কি মানুষ', 'মানুষ নাকি', 'রোবট', 'বট নাকি', 'তোমাকে কে বানিয়েছে', 'কে বানিয়েছে'],
        reply: "I'm NURA — a custom lightweight AI assistant built by Omar Faruk (Rifat Hassan) right inside his portfolio. Not human, just fast, helpful, and always awake!",
        next: ['Who is Omar / Rifat?', 'Top projects & tools', 'Contact details']
      },
      {
        id: 'ack',
        keys: ['ok', 'okay', 'oky', 'okk', 'alright', 'thik ache', 'thk ache', 'accha', 'acha', 'hmm', 'hm', 'got it', 'noted', 'understood', 'fine', 'sure', 'bujhte parchi', 'bujhlam', 'ঠিক আছে', 'আচ্ছা', 'হুঁ', 'হুম', 'বুঝতে পেরেছি', 'বুঝলাম', 'ওকে'],
        reply: "Sounds good! Anytime you want to check Omar's projects, certificates, bots, or contact info, just type away.",
        next: ['Top projects & tools', 'Achievements & certificates', 'Contact details']
      },
      {
        id: 'sorry',
        keys: ['sorry', 'my bad', 'apologies', 'excuse me', 'maaf koro', 'maf koro', 'dukkhito', 'সরি', 'মাফ করো', 'দুঃখিত', 'ক্ষমা'],
        reply: "No worries at all! Everything's cool. How can I help you next?",
        next: ['Who is Omar / Rifat?', 'Top projects & tools', 'Contact details']
      },
      {
        id: 'help_chat',
        keys: ['help', 'help me', 'guide', 'commands', 'options', 'what can you do', 'ki korte paro', 'ki jiggesh korbo', 'সাহায্য', 'হেল্প', 'কি জিজ্ঞেস করব', 'কী করতে পারো'],
        reply: "I can help you explore Omar's profile, live projects & free tools, TechyTuki & ventures, Telegram/AI bots, verified certificates, resume (PDF), or direct contact details — just type naturally in English, বাংলা, or Banglish!",
        next: ['Who is Omar / Rifat?', 'Top projects & tools', 'Contact details']
      },
      {
        id: 'joke',
        keys: ['joke', 'funny', 'make me laugh', 'koutuk', 'moja', 'hasao', 'জোক', 'কৌতুক', 'মজা', 'হাসাও'],
        reply: "Why do programmers prefer dark mode? Because light attracts bugs! Lucky for you, this portfolio supports both dark and light mode cleanly.",
        next: ['Top projects & tools', 'Telegram & AI bots', 'Contact details']
      },
      {
        id: 'international',
        keys: ['international', 'global', 'worldwide', 'foreign', 'remote', 'abroad', 'overseas', 'usa', 'uk', 'europe', 'canada', 'india', 'dubai', 'bidesh', 'bideshi', 'bairer desh', 'বিদেশ', 'বিদেশি', 'বাইরের দেশ', 'রিমোট', 'ইন্টারন্যাশনাল', 'গ্লোবাল', 'ফ্রিল্যান্স'],
        reply: "Yes! Omar works smoothly with both Bangladeshi and international clients worldwide (remote, BST UTC+6). Reach out via Telegram @NotMrRifat, WhatsApp, or email md.rifat@myself.com to discuss your project!",
        next: ['How to hire him?', 'Services offered', 'Contact details']
      },
      {
        id: 'identity',
        keys: ['who', 'name', 'about', 'rifat', 'omar', 'faruk', 'bio', 'intro', 'vibe', 'coder', 'developer', 'ke', 'porichoy', 'কে', 'পরিচয়', 'সম্পর্কে'],
        reply: "Omar Faruk Miah (known online as Rifat Hassan) is a Full-Stack Developer & AI Automation Engineer from Tongi, Gazipur, Bangladesh. Powered by Vibe Coding, he builds fast web apps, 3D interfaces, Telegram bots, and n8n automation pipelines.",
        next: ['Core tech stack', 'Education background', 'His business ventures']
      },
      {
        id: 'location',
        keys: ['where', 'location', 'city', 'country', 'tongi', 'gazipur', 'dhaka', 'bangladesh', 'from', 'live', 'address', 'map', 'কোথায়', 'টঙ্গী', 'গাজীপুর', 'বাংলাদেশ'],
        reply: "Omar is based in Tongi, Gazipur, Bangladesh (Asia/Dhaka · BST timezone) and collaborates with clients globally over Telegram, WhatsApp, and email.",
        next: ['Contact details', 'Availability & hiring', 'His business ventures']
      },
      {
        id: 'education',
        keys: ['education', 'study', 'college', 'school', 'hsc', 'dakhil', 'madrasah', 'tamirul', 'tongi govt', 'science', 'degree', 'academic', 'পড়াশোনা', 'কলেজ'],
        reply: "Education: HSC · Science from Tongi Government College, and Dakhil · Science from Tamirul Millat Kamil Madrasah. Most of his engineering strength comes from hands-on building and shipping real products.",
        next: ['Core tech stack', 'Studious AI project', 'Top projects & tools']
      },
      {
        id: 'skills',
        keys: ['skill', 'stack', 'tech', 'language', 'javascript', 'python', 'cpp', 'c++', 'react', 'vite', 'three', 'gsap', 'firebase', 'html', 'css', 'ui', 'ux', 'design', 'স্কিল'],
        reply: "Core stack: HTML5, CSS3/Grid, JavaScript, React & Vite, Python, C++, Three.js, GSAP, Lenis Scroll, Firebase, UI/UX Systems, LLM Prompt Engineering, Telegram Bot API, and n8n Workflow Orchestration.",
        next: ['Telegram Bots & n8n', 'Top projects & tools', 'About the 3D & themes']
      },
      {
        id: 'tukivault',
        keys: ['tukivault', 'techyvault', 'vault', 'cloud storage', 'telegram cloud', 'android app', 'file manager'],
        reply: "TukiVault (by TechyTuki) is an Android Telegram-powered cloud storage and local file manager designed for fast backup, forum-group topic organization, and private app-lock security.",
        next: ['TechyTuki agency', 'Top projects & tools', 'Telegram Bots & n8n']
      },
      {
        id: 'studious',
        keys: ['studious', 'study tracker', 'ai tracker', 'exam', 'deep work', 'streak'],
        reply: "Studious AI is live at studiousai.vercel.app — an AI-powered study tracker and deep-work companion with live session timers, streak tracking, syllabus planning, and smart focus prompts.",
        next: ['Elite QR Generator', 'StyResizer tool', 'Focus Clock']
      },
      {
        id: 'eliteqr',
        keys: ['qr', 'qr code', 'eliteqr', 'elite qr', 'barcode', 'custom qr', 'কিউআর'],
        reply: "Elite QR Generator (eliteqrgenerator.vercel.app) creates custom QR codes with multiple design variations and presets — usable both on the web and through a connected Telegram bot.",
        next: ['Studious AI project', 'StyResizer tool', 'Bots & automation']
      },
      {
        id: 'styresizer',
        keys: ['styresizer', 'styphoto', 'resizer', 'dpi', '300 dpi', 'image', 'photo', 'crop', 'compress', 'tool'],
        reply: "StyResizer (StyPhoto Resizer) is a zero-upload, privacy-first browser utility that resizes and exports photos at print-ready 300 DPI — fast, offline-friendly, and free inside /tools/StyResizer.",
        next: ['Elite QR Generator', 'Tenant Billing tool', 'Focus Clock']
      },
      {
        id: 'stymetics',
        keys: ['stymetics', 'fashion', 'shop', 'ecommerce', 'e-commerce', 'store', 'reseller', 'clothing'],
        reply: "StyMetics Shop (@StyMetics) is an e-commerce fashion storefront and reseller platform engineered for mobile-first shopping, variant selection, and smooth order flows.",
        next: ['Ruh-e-Khushbu brand', 'TechyTuki agency', 'StyTronics']
      },
      {
        id: 'billing',
        keys: ['billing', 'tenant', 'rent', 'invoice', 'pdf', 'ledger', 'receipt'],
        reply: "Tenant Billing Generator is a practical utility for creating clean monthly rent invoices and ledgers with automated totals and instant print-ready formatting.",
        next: ['PLO Routine Hub', 'StyResizer tool', 'Top projects & tools']
      },
      {
        id: 'routine',
        keys: ['plo', 'routine', 'syllabus', 'schedule', 'planner'],
        reply: "PLO Routine Hub organizes daily study blocks, life routines, and syllabus milestones in a crisp, distraction-free browser dashboard.",
        next: ['Studious AI project', 'Focus Clock', 'Top projects & tools']
      },
      {
        id: 'focus',
        keys: ['focus', 'clock', 'timer', 'countdown', 'result', 'pomodoro'],
        reply: "Focus Clock & Result Countdown combines a clean Pomodoro-style deep-work timer with live exam/result countdown tracking.",
        next: ['Studious AI project', 'StyResizer tool', 'Contact details']
      },
      {
        id: 'projects',
        keys: ['project', 'work', 'portfolio', 'app', 'apps', 'built', 'shipped', 'live', 'case study', 'demo', 'প্রজেক্ট', 'কাজ'],
        reply: "Key shipped projects: Studious AI (studiousai.vercel.app), Elite QR Generator (eliteqrgenerator.vercel.app), StyResizer (300 DPI Image Tool), TukiVault, StyMetics Storefront, Tenant Billing Generator, PLO Routine Hub, and Focus Clock. Open any card's 'Case Study' button for full details!",
        next: ['Studious AI project', 'Elite QR Generator', 'StyResizer tool']
      },
      {
        id: 'bots',
        keys: ['bot', 'bots', 'telegram', 'automation', 'n8n', 'webhook', 'workflow', 'pipeline', 'agent', 'ai bot', 'alert', 'crypto', 'chatbot', 'বট', 'টেলিগ্রাম', 'অটোমেশন'],
        reply: "Omar builds custom Telegram Bots (inline menus, forum-topic lead routing, broadcasts, live alerts, DB sync), Website AI Chat Widgets, and n8n Automation Pipelines connecting webhooks, Gemini/OpenAI nodes, and instant notifications.",
        next: ['How to hire him?', 'GitHub live status', 'Contact details']
      },
      {
        id: 'github',
        keys: ['github', 'repo', 'repository', 'commit', 'open source', 'code', 'source', 'notmrrifat', 'গিটহাব'],
        reply: "Omar's public repos and recent pushes live at github.com/NotMrRifat. The Bots page also hydrates live GitHub telemetry (repo count, stars, followers, and last commit) via /api/github.",
        next: ['Top projects & tools', 'Core tech stack', 'Resume / CV']
      },
      {
        id: 'ventures',
        keys: ['venture', 'business', 'company', 'agency', 'brand', 'rifat industry', 'techytuki', 'tuki', 'elite', 'progen', 'cybervision', 'stytronics', 'বিজনেস', 'ব্যবসা'],
        reply: "Venture ecosystem under Rifat Industry: TechyTuki (techytuki.com · IT & software solutions), Ruh-e-Khushbu (ruhekhushbu.com · luxury perfume oils), Elite ProGen, StyMetics Shop (@StyMetics), StyTronics (@StyTronics), and CyberVision Media.",
        next: ['Ruh-e-Khushbu brand', 'TechyTuki agency', 'How to hire him?']
      },
      {
        id: 'khushbu',
        keys: ['ruh', 'khushbu', 'perfume', 'attar', 'fragrance', 'scent', 'oil', 'আতর', 'পারফিউম'],
        reply: "Ruh-e-Khushbu (ruhekhushbu.com) is an online luxury perfume oil brand focused on authentic long-lasting fragrances, refined branding, and effortless online ordering.",
        next: ['StyMetics Shop', 'TechyTuki agency', 'Contact details']
      },
      {
        id: 'techytuki',
        keys: ['techytuki', 'tuki', 'software agency', 'it agency'],
        reply: "TechyTuki (techytuki.com) is Omar's IT and software solutions brand building modern web applications, cloud/mobile utilities (like TukiVault), automation systems, and digital products.",
        next: ['TukiVault cloud app', 'Ruh-e-Khushbu brand', 'How to hire him?']
      },
      {
        id: 'pricing',
        keys: ['price', 'pricing', 'cost', 'rate', 'budget', 'quote', 'fee', 'taka', 'usd', 'retainer', 'package', 'দাম', 'খরচ', 'বাজেট', 'রেট'],
        reply: "Pricing is scoped per project depending on complexity, integrations, and timeline. Typical engagements include single-page landing sites, full-stack web apps, custom Telegram bots / n8n pipelines, and monthly maintenance retainers. Share your goal on /contact for a tailored quote!",
        next: ['Project timeline & process', 'Payment methods', 'How to hire him?']
      },
      {
        id: 'timeline',
        keys: ['timeline', 'time', 'how long', 'delivery', 'deadline', 'process', 'steps', 'workflow', 'build process', 'সময়', 'কতদিন'],
        reply: "Typical process: Discovery -> Prototype -> Build & Automation -> QA & Launch. Focused landing pages & Telegram bots usually take 3–7 days, while custom full-stack apps or complex e-commerce platforms take 2–4 weeks.",
        next: ['Pricing & engagement', 'Payment methods', 'Contact details']
      },
      {
        id: 'payment',
        keys: ['payment', 'pay', 'bkash', 'nagad', 'rocket', 'bank', 'wise', 'payoneer', 'crypto', 'usdt', 'পেমেন্ট', 'বিকাশ', 'নগদ'],
        reply: "Supported payment options depend on client region: bKash, Nagad, or local bank transfer for Bangladesh clients, and international transfers for remote clients. Milestone-based billing (deposit + delivery) keeps everything transparent.",
        next: ['Pricing & engagement', 'Project timeline & process', 'Contact details']
      },
      {
        id: 'support',
        keys: ['support', 'maintenance', 'bug', 'fix', 'update', 'after launch', 'warranty', 'security', 'turnstile', 'সাপোর্ট'],
        reply: "Every shipped project includes post-launch bug support, clean deployment setup (Vercel/custom domain), and optional monthly maintenance retainers for new features, bot uptime checks, and security updates.",
        next: ['How to hire him?', 'Telegram Bots & n8n', 'Contact details']
      },
      {
        id: 'contact',
        keys: ['contact', 'email', 'mail', 'phone', 'number', 'call', 'whatsapp', 'reach', 'message', 'social', 'linkedin', 'facebook', 'instagram', 'youtube', 'যোগাযোগ', 'মেসেজ', 'ইমেইল'],
        reply: "Reach Omar directly: Telegram @NotMrRifat · WhatsApp/Phone +880 1814-892163 · Email md.rifat@myself.com · GitHub/LinkedIn/Facebook/Instagram @NotMrRifat · YouTube @NonTechRifat. Form submissions on /contact also alert Omar instantly on Telegram!",
        next: ['How to hire him?', 'Resume / CV', 'Top projects & tools']
      },
      {
        id: 'hire',
        keys: ['hire', 'freelance', 'available', 'availability', 'service', 'client', 'order', 'build for me', 'হায়ার', 'কাজ করাবো'],
        reply: "Available for freelance web apps, landing pages, custom Telegram bots, n8n AI pipelines, and e-commerce builds! Submit the form on /contact (routed straight to Omar's Telegram) or message WhatsApp (+880 1814-892163).",
        next: ['Pricing & engagement', 'Project timeline & process', 'Contact details']
      },
      {
        id: 'cv',
        keys: ['cv', 'resume', 'pdf', 'download', 'print', 'a4', 'সিভি'],
        reply: "You can view Omar's interactive Resume at /resume — clicking Print/Download outputs a crisp single-page white A4 PDF!",
        next: ['Education background', 'Core tech stack', 'How to hire him?']
      },
      {
        id: 'meta',
        keys: ['theme', 'color', 'lime', 'cee3a0', 'light', 'dark', 'sharp', '3d', 'model', 'animation', 'scroll', 'portfolio site', 'থিম'],
        reply: "This portfolio features a Live Theme Engine (Sapphire, #CEE3A0 Sage Lime, Violet, Emerald, Coral + Dark/Light + Soft/Sharp corners saved in localStorage), a custom 3D neural core, kinetic scroll choreography, and this offline NOLA assistant!",
        next: ['Top projects & tools', 'Core tech stack', 'GitHub live status']
      },
      {
        id: 'thanks',
        keys: ['thank', 'thanks', 'thx', 'dhonnobad', 'ধন্যবাদ', 'awesome', 'cool', 'nice', 'great', 'love', 'wow', 'bye', 'goodbye', 'good', 'super'],
        reply: "Appreciate that! Feel free to explore the portfolio, check out live projects, or drop a message on /contact anytime. Learn · Build · Grow!",
        next: ['Top projects & tools', 'Achievements & certificates', 'Contact details']
      },
      {
        id: 'wellbeing',
        keys: ['how are you', 'kemon acho', 'kemon achen', 'whats up', 'sup', 'কেমন আছো', 'কেমন আছেন', 'কি খবর', 'কি অবস্থা'],
        reply: "I'm doing great and running smoothly offline! Ready to help you explore Omar's projects, ventures, certificates, bots, or how to work with him.",
        next: ['Top projects & tools', 'His business ventures', 'Achievements & certificates']
      },
      {
        id: 'achievements',
        keys: ['achievement', 'achievements', 'certificate', 'certificates', 'award', 'awards', 'honor', 'honour', 'olympiad', 'medal', 'credential', 'verify', 'সার্টিফিকেট', 'অ্যাচিভমেন্ট', 'অ্যাওয়ার্ড', 'অলিম্পিয়াড', 'পুরস্কার', 'সম্মাননা'],
        reply: "Omar holds 9+ certificates & honors including international STEM olympiads (IPhyC 2026 & IYMC 2026 with verifiable QR IDs), Canva AI Essentials 2026, and Grameenphone Academy credentials.",
        next: ['IPhyC 2026 Olympiad', 'IYMC 2026 Math', 'Canva AI Essentials']
      },
      {
        id: 'iphyc',
        keys: ['iphyc', 'physics competition', 'physics olympiad', 'ফিজিক্স', 'পদার্থবিজ্ঞান'],
        reply: "IPhyC 2026 (International Physics Competition) — Qualification Round Special Honour Certificate with online QR verification.",
        next: ['IYMC 2026 Math', 'Achievements & certificates', 'Education background']
      },
      {
        id: 'iymc',
        keys: ['iymc', 'math challenge', 'math olympiad', 'ম্যাথ', 'গণিত'],
        reply: "IYMC 2026 (International Youth Math Challenge) — Qualification Round Special Honour Certificate with online QR verification.",
        next: ['IPhyC 2026 Olympiad', 'Achievements & certificates', 'Education background']
      },
      {
        id: 'canva',
        keys: ['canva', 'ai essentials', 'design school', 'ক্যানভা'],
        reply: "Canva Design School — AI Essentials 2026 Certified Course Completion covering practical AI workflows and creative productivity.",
        next: ['Achievements & certificates', 'Core tech stack', 'Top projects & tools']
      },
      {
        id: 'languages',
        keys: ['spoken language', 'bilingual', 'bangla', 'bengali', 'english', 'hindi', 'kotha', 'ভাষা', 'বাংলা', 'ইংরেজি', 'হিন্দি'],
        reply: "Omar speaks Bengali (native), English (fluent for global client work), and Hindi (conversational). This portfolio also switches cleanly between English & Bangla!",
        next: ['Who is Omar / Rifat?', 'Availability & hiring', 'Contact details']
      },
      {
        id: 'services',
        keys: ['service', 'services', 'what do you do', 'what can you build', 'offer', 'ki koro', 'ki kaj', 'সার্ভিস', 'সেবা', 'কি কাজ'],
        reply: "Core services: Full-stack web apps & SaaS, high-converting landing pages, e-commerce storefronts, custom Telegram bots, n8n AI automation pipelines, UI/UX redesigns, and privacy-first browser utilities.",
        next: ['Pricing & engagement', 'Top projects & tools', 'How to hire him?']
      },
      {
        id: 'uiux',
        keys: ['uiux', 'figma', 'redesign', 'interface', 'landing page', 'responsive', 'mobile friendly', 'ডিজাইন', 'ল্যান্ডিং পেজ', 'ওয়েবসাইট ডিজাইন'],
        reply: "Omar designs crisp, editorial, mobile-first interfaces with dark/light mode systems, kinetic micro-interactions, custom SVG assets, and accessible typography.",
        next: ['About the 3D & themes', 'Top projects & tools', 'Pricing & engagement']
      },
      {
        id: 'seo',
        keys: ['seo', 'geo', 'schema', 'json-ld', 'performance', 'speed', 'lighthouse', 'vercel', 'hosting', 'domain', 'ssl', 'এসইও', 'স্পিড', 'হোস্টিং', 'ডোমেইন'],
        reply: "Every production site ships with semantic HTML, SEO/GEO structured JSON-LD schema, OpenGraph cards, sitemap/robots setup, clean Vercel/custom-domain hosting, and tuned performance for fast mobile loads.",
        next: ['Services offered', 'Top projects & tools', 'How to hire him?']
      },
      {
        id: 'stytronics',
        keys: ['stytronics', 'gadget', 'gadgets', 'electronics', 'accessories', 'গ্যাজেট', 'ইলেকট্রনিক্স'],
        reply: "StyTronics (@StyTronics) is Omar's tech gadgets & smart accessories venture operating via modern social-commerce channels.",
        next: ['His business ventures', 'StyMetics Shop', 'Ruh-e-Khushbu brand']
      },
      {
        id: 'cybervision',
        keys: ['cybervision', 'elite progen', 'progen', 'media', 'content', 'video', 'youtube', 'nontechrifat', 'ইউটিউব', 'ভিডিও', 'কনটেন্ট'],
        reply: "Omar also runs CyberVision Media / Elite ProGen and creates tech explainers & AI tutorials on YouTube (@NonTechRifat).",
        next: ['His business ventures', 'Contact details', 'Top projects & tools']
      },
      {
        id: 'collaboration',
        keys: ['collab', 'collaborate', 'partner', 'partnership', 'team', 'agency work', 'remote', 'internship', 'job', 'কোলাবরেশন', 'পার্টনারশিপ', 'রিমোট', 'চাকরি'],
        reply: "Omar is open to remote collaborations, agency partnerships, freelance sprints, and innovative product ideas worldwide. Reach out via /contact or Telegram to discuss!",
        next: ['How to hire him?', 'Contact details', 'Resume / CV']
      },
      {
        id: 'experience',
        keys: ['experience', 'years', 'history', 'background', 'journey', 'অভিজ্ঞতা', 'এক্সপেরিয়েন্স'],
        reply: "Omar builds actively across full-stack web dev, AI automation, Telegram bots, and entrepreneurship — shipping live products (Studious AI, Elite QR, StyResizer, TukiVault), managing Rifat Industry ventures, and competing in international STEM olympiads.",
        next: ['Top projects & tools', 'Achievements & certificates', 'Resume / CV']
      }
    ];

    function findBestAnswer(q) {
      const s = q.toLowerCase().trim();
      if (!s) return KB[0];
      const tokens = s.split(/[\s,?.!;:()\/-]+/).filter(Boolean);
      let best = null;
      let bestScore = 0;

      for (const item of KB) {
        let score = 0;
        for (const k of item.keys) {
          if (s === k) score += 12;
          else if (tokens.includes(k)) score += (k.length >= 4 ? 5 + k.length * 0.2 : 4);
          else if (s.includes(k)) score += (k.length >= 4 ? 3 + k.length * 0.15 : 1.5);
        }
        if (score > bestScore) {
          bestScore = score;
          best = item;
        }
      }

      if (best && bestScore >= 2) return best;

      return {
        id: 'fallback',
        reply: `I couldn't find an exact offline match for "${q}" — try asking about Omar's skills, projects (Studious AI, StyResizer, TukiVault, StyMetics), Telegram bots, n8n pipelines, pricing, timeline, payment methods, ventures, or contact info!`,
        next: ['Top projects & tools', 'Pricing & engagement', 'Contact details']
      };
    }

    const isBn = () => ((typeof window.getSiteLang === 'function') ? window.getSiteLang() : (window.OMAR_LANG || 'en')) === 'bn';

    const NOLA_BN = {
      greet: "হাই! আমি নুরা (NURA), ওমর ফারুকের (রিফাত হাসান) ব্যক্তিগত পোর্টফোলিও এআই অ্যাসিস্ট্যান্ট। তাঁর প্রজেক্ট, টেলিগ্রাম বট, n8n অটোমেশন, ব্যবসা, প্রাইসিং বা কীভাবে যোগাযোগ করবেন—যেকোনো কিছু জিজ্ঞাসা করতে পারেন!",
      nomoskar: "বাংলাদেশ থেকে আন্তরিক শুভেচ্ছা! আমি নুরা (NURA)—ওমর ফারুকের (রিফাত হাসান) পোর্টফোলিও এআই অ্যাসিস্ট্যান্ট। আপনি বাংলা, ইংরেজি বা বাংলিশ—যেকোনো ভাষায় কথা বলতে পারেন!",
      morning: "শুভ সকাল! আশা করি আপনার দিনটি দারুণ শুরু হয়েছে। আমি নুরা—আজ ওমরের পোর্টফোলিও থেকে কীভাবে সাহায্য করতে পারি?",
      afternoon: "শুভ দুপুর! ওমর ফারুকের পোর্টফোলিওতে স্বাগতম। তাঁর প্রজেক্ট, ব্যবসা, বট বা যোগাযোগের তথ্য সম্পর্কে জিজ্ঞাসা করতে পারেন।",
      evening: "শুভ সন্ধ্যা! এখানে আসার জন্য ধন্যবাদ। ওমর ফারুক (রিফাত হাসান) সম্পর্কে কী জানতে চান বলুন।",
      night: "শুভ রাত্রি! ভালো ঘুম হোক। আবার যখনই আসবেন, ওমরের প্রজেক্ট, বট ও যোগাযোগের তথ্য নিয়ে আমি এখানেই আছি।",
      bye: "আল্লাহ হাফেজ, ভালো থাকবেন! ওমর ফারুকের পোর্টফোলিও ভিজিট করার জন্য ধন্যবাদ। যেকোনো প্রয়োজনে Telegram @NotMrRifat-এ নক করতে পারেন।",
      doing: "আমি ওমরের পোর্টফোলিওতেই আছি—ভিজিটরদের তাঁর প্রজেক্ট, ব্যবসা, বট ও সার্টিফিকেট ঘুরে দেখতে সাহায্য করছি! আপনি কী জানতে বা তৈরি করতে চান?",
      rifat_status: "ওমর (রিফাত হাসান) ভালো আছেন এবং টঙ্গী, বাংলাদেশ থেকে নিয়মিত নতুন ওয়েব অ্যাপ, এআই অটোমেশন টুল ও TechyTuki-এর প্রজেক্টে কাজ করছেন! তাঁর সাথে সরাসরি কথা বলতে চান?",
      compliment: "অনেক ধন্যবাদ! কথাটা শুনে খুব ভালো লাগলো—ওমর প্রতিটি ডিজাইন, অ্যানিমেশন ও টুলে বেশ যত্ন নিয়ে কাজ করেন। কোনো প্রজেক্টের ব্যাপারে কথা বলতে চাইলে জানাবেন!",
      human: "আমি নুরা (NURA)—ওমর ফারুক (রিফাত হাসান)-এর তৈরি একটি লাইটওয়েট এআই অ্যাসিস্ট্যান্ট। মানুষ নই, তবে সবসময় দ্রুত উত্তর দেওয়ার জন্য প্রস্তুত আছি!",
      ack: "ঠিক আছে! যেকোনো সময় ওমরের প্রজেক্ট, সার্টিফিকেট, বট বা যোগাযোগের তথ্য জানতে চাইলে মেসেজ করবেন।",
      sorry: "কোনো সমস্যা নেই! একদমই ঠিক আছে। এখন আপনাকে কীভাবে সাহায্য করতে পারি?",
      help_chat: "আমি আপনাকে ওমরের পরিচয়, লাইভ প্রজেক্ট ও ফ্রি টুলস, TechyTuki ও অন্যান্য উদ্যোগ, টেলিগ্রাম/এআই বট, ভেরিফায়েড সার্টিফিকেট, রেজ্যুমে (PDF) ও সরাসরি যোগাযোগের তথ্য দিতে পারি—বাংলা, ইংরেজি বা বাংলিশে স্বাভাবিকভাবে লিখলেই হবে!",
      joke: "প্রোগ্রামাররা ডার্ক মোড কেন পছন্দ করে? কারণ আলোতে পোকামাকড় (bugs) বেশি আসে! ভাগ্যিস এই পোর্টফোলিওতে ডার্ক ও লাইট দুই মোডই দারুণভাবে কাজ করে।",
      international: "হ্যাঁ! ওমর বাংলাদেশি ও বিদেশি (ইন্টারন্যাশনাল) দুই ধরনের ক্লায়েন্টের সাথেই রিমোটলি কাজ করেন (BST, UTC+6)। Telegram @NotMrRifat, WhatsApp অথবা md.rifat@myself.com ইমেইলে যোগাযোগ করতে পারেন!",
      identity: "ওমর ফারুক (অনলাইনে রিফাত হাসান নামে পরিচিত) বাংলাদেশের টঙ্গী, গাজীপুরের একজন ফুল-স্ট্যাক ডেভেলপার ও এআই অটোমেশন ইঞ্জিনিয়ার। Vibe Coding-এর মাধ্যমে তিনি দ্রুতগতির ওয়েব অ্যাপ, 3D ইন্টারফেস, টেলিগ্রাম বট এবং n8n অটোমেশন পাইপলাইন তৈরি করেন।",
      location: "ওমর বাংলাদেশের টঙ্গী, গাজীপুরে (Asia/Dhaka · BST টাইমজোন) থাকেন এবং টেলিগ্রাম, হোয়াটসঅ্যাপ ও ইমেইলের মাধ্যমে দেশ-বিদেশের ক্লায়েন্টদের সাথে কাজ করেন।",
      education: "শিক্ষাগত যোগ্যতা: টঙ্গী সরকারি কলেজ থেকে এইচএসসি (বিজ্ঞান) এবং তামীরুল মিল্লাত কামিল মাদ্রাসা থেকে দাখিল (বিজ্ঞান)। তাঁর মূল দক্ষতা এসেছে বাস্তব প্রজেক্ট তৈরি ও লঞ্চ করার অভিজ্ঞতা থেকে।",
      skills: "মূল টেক স্ট্যাক: HTML5, CSS3/Grid, JavaScript, React ও Vite, Python, C++, Three.js, GSAP, Lenis Scroll, Firebase, UI/UX সিস্টেম, LLM প্রম্পট ইঞ্জিনিয়ারিং, Telegram Bot API এবং n8n ওয়ার্কফ্লো অটোমেশন।",
      tukivault: "TukiVault (TechyTuki-এর তৈরি) একটি অ্যান্ড্রয়েড টেলিগ্রাম-চালিত ক্লাউড স্টোরেজ ও লোকাল ফাইল ম্যানেজার—দ্রুত ব্যাকআপ, ফোরাম-গ্রুপ টপিক অর্গানাইজেশন এবং প্রাইভেট অ্যাপ-লক সিকিউরিটির জন্য বানানো।",
      studious: "Studious AI হলো একটি এআই-চালিত স্টাডি ট্র্যাকার ও ডিপ-ওয়ার্ক সঙ্গী, যেখানে লাইভ সেশন টাইমার, স্ট্রিক ট্র্যাকিং, সিলেবাস প্ল্যানিং এবং স্মার্ট ফোকাস প্রম্পট রয়েছে।",
      eliteqr: "Elite QR Generator দিয়ে নানা ডিজাইন ও প্রিসেটে কাস্টম QR কোড তৈরি করা যায়—ওয়েবে এবং কানেক্টেড টেলিগ্রাম বটের মাধ্যমেও ব্যবহার করা যায়।",
      styresizer: "StyResizer (StyPhoto Resizer) একটি জিরো-আপলোড, প্রাইভেসি-ফার্স্ট ব্রাউজার টুল যা ছবি রিসাইজ করে প্রিন্ট-রেডি 300 DPI-তে এক্সপোর্ট করে—দ্রুত, অফলাইন-বান্ধব এবং /tools/StyResizer-এ সম্পূর্ণ ফ্রি।",
      stymetics: "StyMetics Shop (@StyMetics) একটি ই-কমার্স ফ্যাশন স্টোরফ্রন্ট ও রিসেলার প্ল্যাটফর্ম—মোবাইল-ফার্স্ট শপিং, ভ্যারিয়েন্ট সিলেকশন ও স্মুথ অর্ডার ফ্লোর জন্য তৈরি।",
      billing: "ভাড়াটিয়া বিলিং জেনারেটর হলো একটি কার্যকরী টুল, যা দিয়ে অটোমেটেড টোটাল ও প্রিন্ট-রেডি ফরম্যাটে পরিষ্কার মাসিক ভাড়ার ইনভয়েস ও লেজার তৈরি করা যায়।",
      routine: "PLO রুটিন হাব একটি পরিষ্কার, মনোযোগ-নষ্ট-না-করা ব্রাউজার ড্যাশবোর্ডে প্রতিদিনের স্টাডি ব্লক, রুটিন ও সিলেবাসের মাইলস্টোন সাজিয়ে রাখে।",
      focus: "ফোকাস ক্লক ও রেজাল্ট কাউন্টডাউন-এ আছে পমোডোরো-স্টাইলের ডিপ-ওয়ার্ক টাইমার এবং লাইভ পরীক্ষা বা রেজাল্টের কাউন্টডাউন ট্র্যাকিং।",
      projects: "উল্লেখযোগ্য লাইভ প্রজেক্টগুলো হলো: Studious AI, Elite QR Generator, StyResizer (300 DPI ইমেজ টুল), TukiVault, StyMetics স্টোরফ্রন্ট, ভাড়াটিয়া বিলিং জেনারেটর, PLO রুটিন হাব এবং ফোকাস ক্লক। বিস্তারিত জানতে যেকোনো কার্ডের 'Case Study' বাটনে ক্লিক করুন!",
      bots: "ওমর কাস্টম টেলিগ্রাম বট (ইনলাইন মেনু, ফোরাম-টপিক লিড রাউটিং, ব্রডকাস্ট, লাইভ অ্যালার্ট, ডেটাবেস সিঙ্ক), ওয়েবসাইট এআই চ্যাট উইজেট এবং ওয়েবভুক, Gemini/OpenAI নোড ও তাৎক্ষণিক নোটিফিকেশনযুক্ত n8n অটোমেশন পাইপলাইন তৈরি করেন।",
      github: "ওমরের পাবলিক রিপোজিটরি ও সাম্প্রতিক আপডেটগুলো তাঁর GitHub প্রোফাইলে (@NotMrRifat) আছে। Bots পেজে /api/github-এর মাধ্যমে লাইভ GitHub তথ্য (রিপো সংখ্যা, স্টার, ফলোয়ার ও শেষ কমিট) দেখানো হয়।",
      ventures: "Rifat Industry-এর অধীনে তাঁর উদ্যোগগুলো হলো: TechyTuki (আইটি ও সফটওয়্যার সমাধান), রুহ-ই-খুশবু (লাক্সারি পারফিউম অয়েল ও আতর), Elite ProGen, StyMetics Shop (@StyMetics), StyTronics (@StyTronics) এবং CyberVision Media।",
      khushbu: "রুহ-ই-খুশবু একটি অনলাইন লাক্সারি পারফিউম অয়েল ব্র্যান্ড—খাঁটি ও দীর্ঘস্থায়ী সুগন্ধি, পরিচ্ছন্ন ব্র্যান্ডিং এবং সহজ অনলাইন অর্ডারিং এর মূল লক্ষ্য।",
      techytuki: "TechyTuki হলো ওমরের আইটি ও সফটওয়্যার সলিউশনস ব্র্যান্ড, যেখান থেকে আধুনিক ওয়েব অ্যাপ, ক্লাউড/মোবাইল ইউটিলিটি (যেমন TukiVault), অটোমেশন সিস্টেম ও ডিজিটাল প্রোডাক্ট তৈরি হয়।",
      pricing: "প্রজেক্টের জটিলতা, ইন্টিগ্রেশন এবং সময়সীমা অনুযায়ী প্রাইসিং নির্ধারণ করা হয়। সাধারণত সিঙ্গেল-পেজ ল্যান্ডিং সাইট, ফুল-স্ট্যাক ওয়েব অ্যাপ, কাস্টম টেলিগ্রাম বট / n8n পাইপলাইন এবং মাসিক মেইনটেন্যান্সে কাজ করা হয়। আপনার প্রজেক্ট সম্পর্কে /contact পেজে লিখে জানালে সঠিক কোটেশন পাবেন!",
      timeline: "সাধারণ কাজের ধাপ: আলোচনা -> প্রোটোটাইপ -> বিল্ড ও অটোমেশন -> টেস্টিং ও লঞ্চ। ল্যান্ডিং পেজ ও টেলিগ্রাম বটে সাধারণত ৩–৭ দিন লাগে, আর কাস্টম ফুল-স্ট্যাক অ্যাপ বা ই-কমার্স সাইটে ২–৪ সপ্তাহ সময় লাগে।",
      payment: "দেশের ক্লায়েন্টদের জন্য বিকাশ, নগদ বা লোকাল ব্যাংক ট্রান্সফার এবং বিদেশি ক্লায়েন্টদের জন্য আন্তর্জাতিক পেমেন্ট মেথড সাপোর্ট করা হয়। মাইলস্টোন-ভিত্তিক বিলিং (শুরুতে অগ্রিম + ডেলিভারির সময় বাকি) পুরো প্রক্রিয়াটিকে স্বচ্ছ রাখে।",
      support: "প্রতিটি প্রজেক্ট লঞ্চের পর বাগ সাপোর্ট, ক্লিন ডিপ্লয়মেন্ট সেটআপ (Vercel/কাস্টম ডোমেইন) এবং প্রয়োজনে নতুন ফিচার, বট আপটাইম ও সিকিউরিটি আপডেটের জন্য মাসিক মেইনটেন্যান্স সাপোর্ট দেওয়া হয়।",
      contact: "ওমরের সাথে সরাসরি যোগাযোগ: টেলিগ্রাম @NotMrRifat · হোয়াটসঅ্যাপ/ফোন +880 1814-892163 · ইমেইল md.rifat@myself.com · GitHub/LinkedIn/Facebook/Instagram @NotMrRifat · YouTube @NonTechRifat। /contact পেজের ফর্ম পূরণ করলেও সাথে সাথে টেলিগ্রামে নোটিফিকেশন চলে যায়!",
      hire: "ফ্রিল্যান্স ওয়েব অ্যাপ, ল্যান্ডিং পেজ, কাস্টম টেলিগ্রাম বট, n8n এআই পাইপলাইন এবং ই-কমার্স সাইটের জন্য আমি এখন অ্যাভেইলেবল! /contact পেজে ফর্ম পূরণ করুন (সরাসরি ওমরের টেলিগ্রামে যাবে) অথবা হোয়াটসঅ্যাপে (+880 1814-892163) মেসেজ দিন।",
      cv: "ওমরের ইন্টারঅ্যাক্টিভ রেজ্যুমে দেখতে পারবেন /resume পেজে—Print/Download বাটনে ক্লিক করলেই এক পৃষ্ঠার পরিষ্কার সাদা A4 PDF পাবেন!",
      meta: "এই পোর্টফোলিওতে আছে লাইভ থিম ইঞ্জিন (Sapphire, Sage Lime, Violet, Emerald, Coral + ডার্ক/লাইট + সফট/শার্প কর্নার), কাস্টম 3D নিউরাল কোর, স্মুথ স্ক্রল অ্যানিমেশন এবং এই নুরা (NURA) অ্যাসিস্ট্যান্ট!",
      thanks: "অনেক ধন্যবাদ! লাইভ থিম ইঞ্জিন ঘুরে দেখুন, আর যেকোনো প্রয়োজনে /contact পেজে মেসেজ দিন। শিখুন · বানান · এগিয়ে যান!",
      wellbeing: "আমি দারুণ আছি এবং স্মুথলি কাজ করছি! ধন্যবাদ জিজ্ঞাসা করার জন্য। আপনি কেমন আছেন? ওমরের প্রজেক্ট, ব্যবসা, সার্টিফিকেট, বট বা যোগাযোগ—যা জানতে চান বলুন।",
      achievements: "ওমরের ৯+ সার্টিফিকেট ও সম্মাননা রয়েছে—এর মধ্যে আন্তর্জাতিক STEM অলিম্পিয়াড (ভেরিফায়েবল QR আইডিসহ IPhyC 2026 ও IYMC 2026), Canva AI Essentials 2026 এবং গ্রামীণফোন একাডেমির সার্টিফিকেট উল্লেখযোগ্য।",
      iphyc: "IPhyC 2026 (International Physics Competition) — কোয়ালিফিকেশন রাউন্ডে অনলাইন QR ভেরিফিকেশনসহ স্পেশাল অনার সার্টিফিকেট অর্জন।",
      iymc: "IYMC 2026 (International Youth Math Challenge) — কোয়ালিফিকেশন রাউন্ডে অনলাইন QR ভেরিফিকেশনসহ স্পেশাল অনার সার্টিফিকেট অর্জন।",
      canva: "Canva Design School — AI Essentials 2026 সার্টিফায়েড কোর্স সম্পন্ন, যেখানে প্র্যাকটিক্যাল এআই ওয়ার্কফ্লো ও ক্রিয়েটিভ প্রোডাক্টিভিটি কভার করা হয়েছে।",
      languages: "ওমর বাংলায় (মাতৃভাষা), ইংরেজিতে (গ্লোবাল ক্লায়েন্টদের জন্য সাবলীল) এবং হিন্দিতে কথা বলতে পারেন। এই পোর্টফোলিওটিও বাংলা ও ইংরেজি দুই ভাষাতেই চলে!",
      services: "মূল সার্ভিসগুলো: ফুল-স্ট্যাক ওয়েব অ্যাপ ও SaaS, ল্যান্ডিং পেজ, ই-কমার্স স্টোরফ্রন্ট, কাস্টম টেলিগ্রাম বট, n8n এআই অটোমেশন পাইপলাইন, UI/UX রিডিজাইন এবং প্রাইভেসি-ফার্স্ট ব্রাউজার টুলস।",
      uiux: "ওমর ডার্ক/লাইট মোড সিস্টেম, স্মুথ মাইক্রো-অ্যানিমেশন, কাস্টম SVG এবং মোবাইল-ফার্স্ট পরিচ্ছন্ন UI/UX ডিজাইন করেন।",
      seo: "প্রতিটি লাইভ সাইটে সিমান্টিক HTML, SEO/GEO JSON-LD স্কিমা, OpenGraph কার্ড, সাইটম্যাপ/রোবটস সেটআপ, Vercel/কাস্টম ডোমেইন হোস্টিং এবং দ্রুত লোডিং পারফরম্যান্স নিশ্চিত করা হয়।",
      stytronics: "StyTronics (@StyTronics) হলো ওমরের স্মার্ট গ্যাজেটস ও টেক অ্যাক্সেসরিজ উদ্যোগ, যা আধুনিক সোশ্যাল-কমার্সের মাধ্যমে পরিচালিত হয়।",
      cybervision: "ওমর CyberVision Media ও Elite ProGen পরিচালনা করেন এবং YouTube (@NonTechRifat)-এ টেক এক্সপ্লেইনার ও এআই টিউটোরিয়াল তৈরি করেন।",
      collaboration: "ওমর রিমোট কোলাবরেশন, এজেন্সি পার্টনারশিপ, ফ্রিল্যান্স প্রজেক্ট ও নতুন প্রোডাক্ট আইডিয়ায় কাজ করতে আগ্রহী। /contact পেজ বা টেলিগ্রামে যোগাযোগ করুন!",
      experience: "ওমর ফুল-স্ট্যাক ওয়েব ডেভেলপমেন্ট, এআই অটোমেশন, টেলিগ্রাম বট ও উদ্যোক্তা হিসেবে নিয়মিত লাইভ প্রজেক্ট (Studious AI, Elite QR, StyResizer, TukiVault) তৈরি করছেন, Rifat Industry-এর উদ্যোগ পরিচালনা করছেন এবং আন্তর্জাতিক STEM অলিম্পিয়াডে অংশগ্রহণ করছেন।"
    };

    const NURA_CHIPS_BN = {
      'Who is Omar / Rifat?': 'ওমর / রিফাত কে?',
      'Top projects & tools': 'টপ প্রজেক্ট ও টুলস',
      'How to hire him?': 'কীভাবে হায়ার করবেন?',
      'Achievements & certificates': 'অ্যাচিভমেন্ট ও সার্টিফিকেট',
      'IPhyC 2026 Olympiad': 'IPhyC 2026 অলিম্পিয়াড',
      'IYMC 2026 Math': 'IYMC 2026 ম্যাথ',
      'Canva AI Essentials': 'Canva AI Essentials',
      'Services offered': 'সার্ভিসসমূহ',
      'Contact details': 'কন্টাক্ট ডিটেইলস',
      'TechyTuki & ventures': 'TechyTuki ও ব্যবসা',
      'Free web tools': 'ফ্রি ওয়েব টুলস',
      'Working hours & location': 'সময় ও লোকেশন',
      'Telegram & AI bots': 'টেলিগ্রাম ও এআই বট',
      'View Resume / CV': 'রেজ্যুমে / সিভি দেখুন'
    };

    const RICH_EN = {
      greet: `Hi! I'm <strong>NURA</strong> — Omar Faruk's <em>(Rifat Hassan)</em> AI portfolio assistant.<br><br>Ask me anything about:<ul class="nura-list"><li><strong>Projects &amp; free tools</strong> he built</li><li><u>Ventures &amp; TechyTuki</u> ecosystem</li><li><strong>Certificates, skills &amp; bots</strong></li><li>Direct <mark class="nura-hl">contact details</mark> &amp; hiring</li></ul>`,
      nura: `I'm <strong>NURA</strong> — <em>a fast, lightweight AI assistant</em> built right into Omar Faruk's portfolio.<br><br>I run completely client-side so answers, <mark class="nura-hl">live project cards</mark>, and verified links pop in instantly in both <strong>English &amp; বাংলা</strong>.`,
      contact: `Here are Omar Faruk's <u>verified direct contacts</u>:<ul class="nura-list"><li><strong>Telegram:</strong> <a class="nura-inline-link" href="https://t.me/NotMrRifat" target="_blank" rel="noopener noreferrer">@NotMrRifat</a> <em>(fastest reply)</em></li><li><strong>WhatsApp / Phone:</strong> <a class="nura-inline-link" href="https://api.whatsapp.com/send?phone=%2B8801814892163" target="_blank" rel="noopener noreferrer">+880 1814-892163</a></li><li><strong>Email:</strong> <a class="nura-inline-link" href="mailto:md.rifat@myself.com">md.rifat@myself.com</a></li><li><strong>Location:</strong> <mark class="nura-hl">Tongi, Gazipur, Bangladesh</mark> <em>(BST, UTC+6)</em></li></ul>`,
      hours: `<strong>Availability &amp; Time Zone</strong><br><ul class="nura-list"><li><strong>Location:</strong> Tongi, Gazipur, Bangladesh</li><li><strong>Time Zone:</strong> <mark class="nura-hl">Asia/Dhaka · BST (UTC+6)</mark></li><li><strong>Typical Reply:</strong> <em>Within a few hours</em> on Telegram or WhatsApp</li><li><strong>Best for urgent work:</strong> Use <u>Telegram @NotMrRifat</u></li></ul>`,
      hire: `Want to hire Omar for a <strong>website, web app, or AI automation</strong>?<br><ul class="nura-list"><li>Share your <strong>goal, timeline, and budget</strong></li><li>He delivers clean, fast, <mark class="nura-hl">mobile-first builds</mark></li><li>Reach out via <u>Contact Page</u>, Telegram, or WhatsApp below</li></ul>`,
      services: `Core services Omar offers through <strong>Rifat Industry &amp; TechyTuki</strong>:<ul class="nura-list"><li><strong>Full-Stack Web Apps</strong> — fast UI, responsive &amp; SEO-ready</li><li><strong>Telegram &amp; AI Bots</strong> — automation, alerts &amp; workflows</li><li><u>Free-to-use SaaS Utilities</u> &amp; custom client tools</li><li><strong>Brand &amp; Technical Consulting</strong></li></ul>`,
      freetools: `Omar builds <strong>free, browser-first utilities</strong> you can open immediately — no signup hassle.<br><br>Tap through the <mark class="nura-hl">live project cards</mark> below to explore his top tools!`,
      projects: `Here are Omar's <strong>featured live projects &amp; tools</strong> — swipe or tap <u>More Projects</u> below to see the rest:`,
      ventures: `Omar leads multiple active ventures under <strong>Rifat Industry</strong> — here are the highlights:`,
      bots: `Omar builds practical <strong>Telegram &amp; AI automation bots</strong>. Check out the featured builds below:`,
      achievements: `Here are Omar's <strong>verified international olympiad &amp; AI certificates</strong> — each link opens official verification:`,
      cv: `You can view, print, or save Omar's <mark class="nura-hl">ATS-friendly PDF Resume</mark> directly from the link below.`,
      github: `Explore Omar's public code, open-source experiments, and bot updates on <strong>GitHub</strong>:`,
      experience: `Omar blends <strong>full-stack development</strong>, <em>AI &amp; Telegram bot engineering</em>, entrepreneurship at <u>Rifat Industry</u>, and international STEM olympiads.<br><br>Jump straight into his projects, certificates, or resume below:`
    };

    const RICH_BN = {
      greet: `হাই! আমি <strong>নুরা (NURA)</strong> — ওমর ফারুক <em>(রিফাত হাসান)</em>-এর পোর্টফোলিও এআই অ্যাসিস্ট্যান্ট।<br><br>আমার কাছে জিজ্ঞাসা করতে পারেন:<ul class="nura-list"><li><strong>প্রজেক্ট ও ফ্রি টুলস</strong> সম্পর্কে</li><li><u>ব্যবসায়িক উদ্যোগ ও TechyTuki</u></li><li><strong>সার্টিফিকেট, স্কিল ও বট</strong></li><li>সরাসরি <mark class="nura-hl">কন্টাক্ট ডিটেইলস</mark> ও হায়ারিং</li></ul>`,
      nura: `আমি <strong>নুরা (NURA)</strong> — ওমর ফারুকের পোর্টফোলিওর নিজস্ব <em>দ্রুত ও স্মার্ট এআই অ্যাসিস্ট্যান্ট</em>।<br><br>কোনো সার্ভার অপেক্ষা ছাড়াই <mark class="nura-hl">লাইভ কার্ড</mark>, ভেরিফায়েড লিংক ও উত্তর <strong>বাংলা ও ইংলিশ</strong> উভয় ভাষায় সঙ্গে সঙ্গে দেখাতে পারি।`,
      contact: `ওমর ফারুকের <u>সরাসরি যোগাযোগের মাধ্যমগুলো</u>:<ul class="nura-list"><li><strong>Telegram:</strong> <a class="nura-inline-link" href="https://t.me/NotMrRifat" target="_blank" rel="noopener noreferrer">@NotMrRifat</a> <em>(সবচেয়ে দ্রুত রিপ্লাই)</em></li><li><strong>WhatsApp / ফোন:</strong> <a class="nura-inline-link" href="https://api.whatsapp.com/send?phone=%2B8801814892163" target="_blank" rel="noopener noreferrer">+880 1814-892163</a></li><li><strong>ইমেইল:</strong> <a class="nura-inline-link" href="mailto:md.rifat@myself.com">md.rifat@myself.com</a></li><li><strong>লোকেশন:</strong> <mark class="nura-hl">টঙ্গী, গাজীপুর, বাংলাদেশ</mark> <em>(BST, UTC+6)</em></li></ul>`,
      hours: `<strong>সময়সূচি ও লোকেশন</strong><br><ul class="nura-list"><li><strong>লোকেশন:</strong> টঙ্গী, গাজীপুর, বাংলাদেশ</li><li><strong>টাইম জোন:</strong> <mark class="nura-hl">Asia/Dhaka · BST (UTC+6)</mark></li><li><strong>রিপ্লাই সময়:</strong> <em>সাধারণত কয়েক ঘণ্টার মধ্যে</em></li><li><strong>জরুরি কাজের জন্য:</strong> সরাসরি <u>Telegram @NotMrRifat</u></li></ul>`,
      hire: `<strong>ওয়েবসাইট, ওয়েব অ্যাপ বা এআই অটোমেশন</strong> তৈরি করাতে চান?<br><ul class="nura-list"><li>আপনার <strong>কাজের ধারণা, সময় ও বাজেট</strong> জানান</li><li>ফাস্ট, ক্লিন ও <mark class="nura-hl">মোবাইল-ফ্রেন্ডলি বিল্ড</mark> ডেলিভারি</li><li>নিচের <u>কন্টাক্ট পেজ</u>, Telegram বা WhatsApp-এ মেসেজ দিন</li></ul>`,
      services: `<strong>Rifat Industry ও TechyTuki</strong>-এর মাধ্যমে ওমর যে সার্ভিসগুলো দেন:<ul class="nura-list"><li><strong>ফুল-স্ট্যাক ওয়েব অ্যাপ</strong> — ফাস্ট UI ও SEO-রেডি</li><li><strong>টেলিগ্রাম ও এআই বট</strong> — অটোমেশন ও অ্যালার্ট</li><li><u>ফ্রি ও কাস্টম ওয়েব টুলস</u> ডেভেলপমেন্ট</li><li><strong>ব্র্যান্ড ও টেকনিক্যাল কনসাল্টিং</strong></li></ul>`,
      freetools: `ওমরের তৈরি <strong>ফ্রি ব্রাউজার-বেসড টুলস</strong> কোনো ঝামেলা ছাড়াই সরাসরি ব্যবহার করতে পারবেন।<br><br>নিচের <mark class="nura-hl">লাইভ কার্ডগুলো</mark> থেকে টুলগুলো ওপেন করে দেখুন!`,
      projects: `ওমরের <strong>সেরা লাইভ প্রজেক্ট ও টুলস</strong> — বাকিগুলো দেখতে নিচের <u>আরও প্রজেক্ট</u> বাটনে ক্লিক করুন:`,
      ventures: `<strong>Rifat Industry</strong>-এর অধীনে ওমরের সক্রিয় ব্যবসায়িক উদ্যোগগুলোর হাইলাইটস:`,
      bots: `ওমরের তৈরি <strong>টেলিগ্রাম ও এআই অটোমেশন বটগুলো</strong> নিচে দেখুন:`,
      achievements: `ওমরের <strong>ভেরিফায়েড আন্তর্জাতিক অলিম্পিয়াড ও এআই সার্টিফিকেট</strong> — প্রতিটি লিংকে অফিশিয়াল ভেরিফিকেশন আছে:`,
      cv: `ওমরের <mark class="nura-hl">ATS-ফ্রেন্ডলি PDF রেজ্যুমে</mark> সরাসরি দেখতে বা সেভ করতে নিচের বাটনে ক্লিক করুন।`,
      github: `ওমরের ওপেন-সোর্স কোড ও বট প্রজেক্ট দেখতে <strong>GitHub</strong> প্রোফাইল ভিজিট করুন:`,
      experience: `ওমর <strong>ফুল-স্ট্যাক ডেভেলপমেন্ট</strong>, <em>এআই ও টেলিগ্রাম বট</em>, <u>Rifat Industry</u>-এর উদ্যোগ পরিচালনা ও আন্তর্জাতিক STEM অলিম্পিয়াডে সক্রিয়ভাবে কাজ করছেন।<br><br>সরাসরি নিচের সেকশনগুলোতে ঘুরে দেখুন:`
    };

    function fixPath(href) {
      const s = String(href || '').trim();
      if (!s || /^https?:\/\//i.test(s) || /^mailto:/i.test(s) || /^tel:/i.test(s) || s.startsWith('#') || s.startsWith('/')) {
        return s;
      }
      return assetPrefix ? (assetPrefix + s) : s;
    }

    function escHtml(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
      }[c]));
    }

    function formatRichText(text) {
      return escHtml(text).replace(/\n/g, '<br>');
    }

    function mkBtn(label, href, primary, ext) {
      const target = ext ? ' target="_blank" rel="noopener noreferrer"' : '';
      const resolved = ext ? href : fixPath(href);
      return `<a class="nola-btn${primary ? ' primary' : ''}" href="${escHtml(resolved)}"${target}>${escHtml(label)}</a>`;
    }

    function renderProjectCard(p, bn) {
      if (!p) return '';
      const imgSrc = p.screenshot ? fixPath(p.screenshot) : '';
      const img = imgSrc ? `<div class="nola-card-media"><img src="${escHtml(imgSrc)}" alt="${escHtml(p.title)}" loading="lazy"/></div>` : '';
      const tags = (p.tags || []).slice(0, 3).map((t) => `<span>${escHtml(t)}</span>`).join('');
      const isExt = /^https?:\/\//i.test(p.liveUrl || '');
      const openBtn = p.liveUrl ? mkBtn(bn ? 'ওপেন করুন ↗' : 'Open ↗', p.liveUrl, true, isExt) : '';
      return `<div class="nola-card">${img}<div class="nola-card-body">
        <span class="nola-card-badge">${escHtml(p.badge || p.category || (bn ? 'প্রজেক্ট' : 'Project'))}</span>
        <h4 class="nola-card-title">${escHtml(p.title)}</h4>
        <p class="nola-card-desc">${escHtml(p.description || '')}</p>
        ${tags ? `<div class="nola-card-tags">${tags}</div>` : ''}
        <div class="nola-card-btns">${openBtn}${mkBtn(bn ? 'সব প্রজেক্ট →' : 'All Projects →', 'projects.html', false, false)}</div>
      </div></div>`;
    }

    function renderVentureCard(v, bn) {
      if (!v) return '';
      const tags = (v.services || []).slice(0, 3).map((t) => `<span>${escHtml(t)}</span>`).join('');
      const isExt = /^https?:\/\//i.test(v.contactUrl || '');
      const visitBtn = v.contactUrl ? mkBtn(isExt ? (bn ? 'ভিজিট ↗' : 'Visit ↗') : (bn ? 'বিস্তারিত →' : 'Details →'), v.contactUrl, true, isExt) : '';
      return `<div class="nola-card"><div class="nola-card-body">
        <span class="nola-card-badge">${escHtml(v.status || v.category || (bn ? 'উদ্যোগ' : 'Venture'))}</span>
        <h4 class="nola-card-title">${escHtml(v.name)}</h4>
        <p class="nola-card-desc">${escHtml(v.overview || '')}</p>
        ${tags ? `<div class="nola-card-tags">${tags}</div>` : ''}
        <div class="nola-card-btns">${visitBtn}${mkBtn(bn ? 'সব ব্যবসা →' : 'All Ventures →', 'business.html', false, false)}</div>
      </div></div>`;
    }

    function renderCertCard(c, bn) {
      if (!c) return '';
      const loc = (bn ? c.bn : c.en) || c.en || {};
      const imgSrc = c.image ? fixPath(c.image) : '';
      const img = imgSrc ? `<div class="nola-card-media"><img src="${escHtml(imgSrc)}" alt="${escHtml(loc.shortTitle || loc.title)}" loading="lazy"/></div>` : '';
      const verBtn = c.verifyUrl ? mkBtn(bn ? 'ভেরিফাই ↗' : 'Verify ↗', c.verifyUrl, true, true) : '';
      return `<div class="nola-card">${img}<div class="nola-card-body">
        <span class="nola-card-badge">${escHtml(loc.type || (bn ? 'সার্টিফিকেট' : 'Certificate'))}</span>
        <h4 class="nola-card-title">${escHtml(loc.shortTitle || loc.title)}</h4>
        <p class="nola-card-desc">${escHtml(loc.issuer || '')}${c.credentialId ? ' · ID: ' + escHtml(c.credentialId) : ''}</p>
        <div class="nola-card-btns">${verBtn}${mkBtn(bn ? 'সব সার্টিফিকেট →' : 'All Certificates →', 'achievements.html', !verBtn, false)}</div>
      </div></div>`;
    }

    function renderBotCard(b, bn) {
      if (!b) return '';
      return `<div class="nola-card"><div class="nola-card-body">
        <span class="nola-card-badge">${escHtml(b.statusText || b.category || 'Bot')}</span>
        <h4 class="nola-card-title">${escHtml(b.name)}</h4>
        <p class="nola-card-desc">${escHtml(b.description || '')}</p>
        <div class="nola-card-btns">${mkBtn(bn ? 'সব বট দেখুন →' : 'All Bots →', 'bots.html', true, false)}</div>
      </div></div>`;
    }

    function formatTimeNow() {
      const d = new Date();
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    function makeMoreBtn(label, onClick) {
      const row = document.createElement('div');
      row.className = 'nola-action-row';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nura-more-btn';
      btn.textContent = label;
      btn.addEventListener('click', () => {
        row.remove();
        onClick();
      });
      row.appendChild(btn);
      return row;
    }

    function appendMsg(content, who, opts) {
      const options = opts || {};
      const isUser = who === 'user';
      const row = document.createElement('div');
      row.className = `chat-row ${isUser ? 'user nura-send-in' : 'bot nura-msg-in'}`;
      if (!isUser) {
        const av = document.createElement('div');
        av.className = 'chat-avatar nura-msg-avatar';
        av.setAttribute('aria-hidden', 'true');
        av.innerHTML = NURA_AVATAR_HTML;
        row.appendChild(av);
      }
      const col = document.createElement('div');
      col.className = 'chat-msg-col';
      if (!options.noMeta) {
        const meta = document.createElement('div');
        meta.className = 'chat-meta';
        const sender = document.createElement('span');
        sender.textContent = isUser ? (isBn() ? 'আপনি' : 'You') : 'NURA';
        const tm = document.createElement('time');
        tm.textContent = formatTimeNow();
        meta.appendChild(sender);
        meta.appendChild(tm);
        col.appendChild(meta);
      }
      if (options.node) {
        col.appendChild(options.node);
      } else if (options.rawCardHtml) {
        const wrap = document.createElement('div');
        wrap.innerHTML = options.rawCardHtml;
        while (wrap.firstChild) col.appendChild(wrap.firstChild);
      } else {
        const bubble = document.createElement('div');
        bubble.className = `chat-bubble ${isUser ? 'user' : 'bot'}`;
        if (options.isHtml) {
          bubble.innerHTML = content;
        } else {
          bubble.innerHTML = formatRichText(content);
        }
        col.appendChild(bubble);
      }
      if (!isUser && options.extraHtml) {
        const wrap = document.createElement('div');
        wrap.innerHTML = options.extraHtml;
        while (wrap.firstChild) col.appendChild(wrap.firstChild);
      }
      row.appendChild(col);
      msgs.appendChild(row);
      msgs.scrollTo({ top: msgs.scrollHeight, behavior: 'smooth' });
      return row;
    }

    let activeSeq = 0;

    function createTypingRow() {
      const typing = document.createElement('div');
      typing.className = 'chat-row bot chat-typing-row';
      typing.innerHTML = `<div class="chat-avatar nura-msg-avatar" aria-hidden="true">${NURA_AVATAR_HTML}</div><div class="chat-msg-col"><div class="chat-bubble bot chat-typing"><i></i><i></i><i></i></div></div>`;
      return typing;
    }

    function enqueueSteps(steps, onDone) {
      const seqId = ++activeSeq;
      let idx = 0;
      const runNext = () => {
        if (seqId !== activeSeq) return;
        if (idx >= steps.length) {
          if (onDone) onDone();
          return;
        }
        const step = steps[idx++];
        const delay = typeof step.delay === 'number' ? step.delay : (idx === 1 ? 320 : 280);
        const typing = createTypingRow();
        msgs.appendChild(typing);
        msgs.scrollTo({ top: msgs.scrollHeight, behavior: 'smooth' });
        setTimeout(() => {
          if (seqId !== activeSeq) {
            typing.remove();
            return;
          }
          typing.remove();
          if (step.fn) {
            step.fn();
          } else if (step.node) {
            appendMsg('', 'bot', { node: step.node, noMeta: true });
          } else if (step.cardHtml) {
            appendMsg('', 'bot', { rawCardHtml: step.cardHtml, noMeta: true });
          } else {
            appendMsg(step.content, 'bot', {
              isHtml: !!step.isHtml,
              noMeta: !!step.noMeta,
              extraHtml: step.extraHtml
            });
          }
          runNext();
        }, delay);
      };
      runNext();
    }

    function buildSteps(matchId, replyText, rawText) {
      const bn = isBn();
      const pd = window.PORTFOLIO_DATA || {};
      const projects = pd.projects || [];
      const businesses = pd.businesses || [];
      const bots = pd.bots || [];
      const certs = (window.ACHIEVEMENTS_DATA && window.ACHIEVEMENTS_DATA.items) || [];
      const prof = pd.profile || {};

      const findProj = (id) => projects.find((p) => p.id === id);
      const findBiz = (id) => businesses.find((b) => b.id === id);
      const findCert = (id) => certs.find((c) => c.id === id);

      const richIntro = bn ? RICH_BN[matchId] : RICH_EN[matchId];
      const introStep = richIntro
        ? { content: richIntro, isHtml: true, delay: 320 }
        : { content: replyText, isHtml: false, delay: 320 };

      const steps = [introStep];

      if (matchId === 'projects' || matchId === 'freetools') {
        const orderedIds = ['proj-studious', 'proj-elite-qr', 'proj-styresizer'];
        const firstBatch = orderedIds.map(findProj).filter(Boolean);
        const restBatch = projects.filter((p) => !orderedIds.includes(p.id));
        if (!firstBatch.length) {
          steps.push({ cardHtml: `<div class="nola-rich-wrap"><div class="nola-action-row">${mkBtn(bn ? 'সব প্রজেক্ট দেখুন →' : 'View All Projects →', 'projects.html', true, false)}</div></div>`, delay: 220 });
        } else {
          firstBatch.forEach((p, i) => {
            steps.push({ cardHtml: `<div class="nola-rich-wrap">${renderProjectCard(p, bn)}</div>`, delay: i === 0 ? 280 : 240 });
          });
          if (restBatch.length) {
            steps.push({
              node: makeMoreBtn(
                bn ? `আরও প্রজেক্ট দেখুন (+${restBatch.length})` : `More Projects (+${restBatch.length})`,
                () => {
                  const moreSteps = restBatch.map((p, i) => ({
                    cardHtml: `<div class="nola-rich-wrap">${renderProjectCard(p, bn)}</div>`,
                    delay: i === 0 ? 260 : 220
                  }));
                  moreSteps.push({
                    cardHtml: `<div class="nola-rich-wrap"><div class="nola-action-row">${mkBtn(bn ? 'সব প্রজেক্ট পেজ →' : 'Open Projects Page →', 'projects.html', true, false)}</div></div>`,
                    delay: 180
                  });
                  enqueueSteps(moreSteps);
                }
              ),
              delay: 200
            });
          }
        }
        return steps;
      }

      const singleProjMap = {
        studious: 'proj-studious', eliteqr: 'proj-elite-qr', stymetics: 'proj-stymetics',
        styresizer: 'proj-styresizer', billing: 'proj-billing', routine: 'proj-routine', focus: 'proj-focus'
      };
      if (singleProjMap[matchId]) {
        const p = findProj(singleProjMap[matchId]);
        if (p) steps.push({ cardHtml: `<div class="nola-rich-wrap">${renderProjectCard(p, bn)}</div>`, delay: 260 });
        return steps;
      }

      if (matchId === 'tukivault') {
        steps.push({ cardHtml: `<div class="nola-rich-wrap"><div class="nola-action-row">${mkBtn(bn ? 'সব প্রজেক্ট →' : 'All Projects →', 'projects.html', true, false)}${mkBtn(bn ? 'TechyTuki দেখুন →' : 'View Ventures →', 'business.html', false, false)}</div></div>`, delay: 220 });
        return steps;
      }

      if (matchId === 'ventures') {
        const orderedIds = ['biz-rifat-industry', 'biz-techytuki', 'biz-ruh-e-khushbu'];
        const firstBatch = orderedIds.map(findBiz).filter(Boolean);
        const restBatch = businesses.filter((b) => !orderedIds.includes(b.id));
        if (!firstBatch.length) {
          steps.push({ cardHtml: `<div class="nola-rich-wrap"><div class="nola-action-row">${mkBtn(bn ? 'ব্যবসায়িক উদ্যোগ →' : 'Explore Business →', 'business.html', true, false)}</div></div>`, delay: 220 });
        } else {
          firstBatch.forEach((v, i) => {
            steps.push({ cardHtml: `<div class="nola-rich-wrap">${renderVentureCard(v, bn)}</div>`, delay: i === 0 ? 280 : 240 });
          });
          if (restBatch.length) {
            steps.push({
              node: makeMoreBtn(
                bn ? `আরও উদ্যোগ দেখুন (+${restBatch.length})` : `More Ventures (+${restBatch.length})`,
                () => {
                  const moreSteps = restBatch.map((v, i) => ({
                    cardHtml: `<div class="nola-rich-wrap">${renderVentureCard(v, bn)}</div>`,
                    delay: i === 0 ? 260 : 220
                  }));
                  moreSteps.push({
                    cardHtml: `<div class="nola-rich-wrap"><div class="nola-action-row">${mkBtn(bn ? 'সব ব্যবসা পেজ →' : 'All Ventures Page →', 'business.html', true, false)}</div></div>`,
                    delay: 180
                  });
                  enqueueSteps(moreSteps);
                }
              ),
              delay: 200
            });
          }
        }
        return steps;
      }

      const singleBizMap = { techytuki: 'biz-techytuki', khushbu: 'biz-ruh-e-khushbu' };
      if (singleBizMap[matchId]) {
        const v = findBiz(singleBizMap[matchId]);
        if (v) steps.push({ cardHtml: `<div class="nola-rich-wrap">${renderVentureCard(v, bn)}</div>`, delay: 260 });
        return steps;
      }

      if (matchId === 'stytronics' || matchId === 'cybervision') {
        steps.push({ cardHtml: `<div class="nola-rich-wrap"><div class="nola-action-row">${mkBtn(bn ? 'সব ব্যবসা দেখুন →' : 'Explore Ventures →', 'business.html', true, false)}${matchId === 'cybervision' && prof.youtube ? mkBtn('YouTube ↗', prof.youtube, false, true) : ''}</div></div>`, delay: 220 });
        return steps;
      }

      if (matchId === 'bots') {
        const firstBatch = bots.slice(0, 2);
        const restBatch = bots.slice(2);
        if (!firstBatch.length) {
          steps.push({ cardHtml: `<div class="nola-rich-wrap"><div class="nola-action-row">${mkBtn(bn ? 'সব বট দেখুন →' : 'All Bots →', 'bots.html', true, false)}</div></div>`, delay: 220 });
        } else {
          firstBatch.forEach((b, i) => {
            steps.push({ cardHtml: `<div class="nola-rich-wrap">${renderBotCard(b, bn)}</div>`, delay: i === 0 ? 280 : 240 });
          });
          if (restBatch.length) {
            steps.push({
              node: makeMoreBtn(
                bn ? `আরও বট দেখুন (+${restBatch.length})` : `More Bots (+${restBatch.length})`,
                () => {
                  const moreSteps = restBatch.map((b, i) => ({
                    cardHtml: `<div class="nola-rich-wrap">${renderBotCard(b, bn)}</div>`,
                    delay: i === 0 ? 260 : 220
                  }));
                  enqueueSteps(moreSteps);
                }
              ),
              delay: 200
            });
          }
        }
        return steps;
      }

      if (matchId === 'achievements') {
        const orderedIds = ['iphyc-2026', 'iymc-2026', 'canva-ai-essentials-2026'];
        const firstBatch = orderedIds.map(findCert).filter(Boolean);
        const restBatch = certs.filter((c) => !orderedIds.includes(c.id));
        if (!firstBatch.length) {
          steps.push({ cardHtml: `<div class="nola-rich-wrap"><div class="nola-action-row">${mkBtn(bn ? 'সব সার্টিফিকেট →' : 'All Certificates →', 'achievements.html', true, false)}</div></div>`, delay: 220 });
        } else {
          firstBatch.forEach((c, i) => {
            steps.push({ cardHtml: `<div class="nola-rich-wrap">${renderCertCard(c, bn)}</div>`, delay: i === 0 ? 280 : 240 });
          });
          if (restBatch.length) {
            steps.push({
              node: makeMoreBtn(
                bn ? `আরও সার্টিফিকেট দেখুন (+${restBatch.length})` : `More Certificates (+${restBatch.length})`,
                () => {
                  const moreSteps = restBatch.map((c, i) => ({
                    cardHtml: `<div class="nola-rich-wrap">${renderCertCard(c, bn)}</div>`,
                    delay: i === 0 ? 260 : 220
                  }));
                  moreSteps.push({
                    cardHtml: `<div class="nola-rich-wrap"><div class="nola-action-row">${mkBtn(bn ? 'সব সার্টিফিকেট পেজ →' : 'All Certificates Page →', 'achievements.html', true, false)}</div></div>`,
                    delay: 180
                  });
                  enqueueSteps(moreSteps);
                }
              ),
              delay: 200
            });
          }
        }
        return steps;
      }

      const singleCertMap = { iphyc: 'iphyc-2026', iymc: 'iymc-2026', canva: 'canva-ai-essentials-2026' };
      if (singleCertMap[matchId]) {
        const c = findCert(singleCertMap[matchId]);
        if (c) steps.push({ cardHtml: `<div class="nola-rich-wrap">${renderCertCard(c, bn)}</div>`, delay: 260 });
        return steps;
      }

      if (matchId === 'contact' || matchId === 'hire' || matchId === 'pricing' || matchId === 'timeline' || matchId === 'payment' || matchId === 'collaboration' || matchId === 'services' || matchId === 'hours') {
        const btns = [mkBtn(bn ? 'কন্টাক্ট পেজ →' : 'Contact Page →', 'contact.html', true, false)];
        if (prof.telegram) btns.push(mkBtn('Telegram ↗', prof.telegram, false, true));
        if (prof.whatsapp) btns.push(mkBtn('WhatsApp ↗', prof.whatsapp, false, true));
        steps.push({ cardHtml: `<div class="nola-rich-wrap"><div class="nola-action-row">${btns.join('')}</div></div>`, delay: 220 });
        return steps;
      }

      if (matchId === 'cv') {
        steps.push({ cardHtml: `<div class="nola-rich-wrap"><div class="nola-action-row">${mkBtn(bn ? 'রেজ্যুমে খুলুন (PDF) →' : 'Open Resume (PDF) →', 'resume.html', true, false)}${mkBtn(bn ? 'কন্টাক্ট পেজ →' : 'Contact →', 'contact.html', false, false)}</div></div>`, delay: 220 });
        return steps;
      }

      if (matchId === 'github') {
        const btns = [];
        if (prof.github) btns.push(mkBtn(bn ? 'GitHub প্রোফাইল ↗' : 'GitHub Profile ↗', prof.github, true, true));
        btns.push(mkBtn(bn ? 'বট ও স্ট্যাটাস →' : 'Bots & Status →', 'bots.html', false, false));
        steps.push({ cardHtml: `<div class="nola-rich-wrap"><div class="nola-action-row">${btns.join('')}</div></div>`, delay: 220 });
        return steps;
      }

      if (matchId === 'experience') {
        steps.push({ cardHtml: `<div class="nola-rich-wrap"><div class="nola-action-row">${mkBtn(bn ? 'প্রজেক্ট →' : 'Projects →', 'projects.html', true, false)}${mkBtn(bn ? 'সার্টিফিকেট →' : 'Certificates →', 'achievements.html', false, false)}${mkBtn(bn ? 'রেজ্যুমে →' : 'Resume →', 'resume.html', false, false)}</div></div>`, delay: 220 });
        return steps;
      }

      if (matchId === 'fallback') {
        steps[0] = {
          content: bn
            ? `<strong>"${escHtml(rawText)}"</strong> সম্পর্কে আমার কাছে সরাসরি তথ্য নেই।<br><br>তবে ওমরকে সরাসরি মেসেজ পাঠাতে নিচের <mark class="nura-hl">কন্টাক্ট পেজ</mark> ব্যবহার করতে পারেন:`
            : `I don't have a direct answer for <strong>"${escHtml(rawText)}"</strong>.<br><br>You can reach Omar directly via the <mark class="nura-hl">Contact Page</mark> below:`,
          isHtml: true,
          delay: 300
        };
        steps.push({
          cardHtml: `<div class="nola-rich-wrap"><div class="nola-fallback-card">
            <p>${bn ? 'সরাসরি ওমরের সাথে কথা বলতে চাইলে নিচের বাটনে ক্লিক করে কন্টাক্ট পেজ থেকে মেসেজ পাঠাতে পারেন।' : 'Want to ask Omar directly? Send a quick message through the contact page below.'}</p>
            <div class="nola-action-row">
              ${mkBtn(bn ? 'কন্টাক্ট পেজ →' : 'Go to Contact Page →', 'contact.html', true, false)}
              ${prof.telegram ? mkBtn('Telegram ↗', prof.telegram, false, true) : ''}
              ${mkBtn(bn ? 'সব প্রজেক্ট →' : 'All Projects →', 'projects.html', false, false)}
            </div>
          </div></div>`,
          delay: 240
        });
        return steps;
      }

      return steps;
    }

    function trChip(label) {
      try {
        if (isBn()) {
          if (NURA_CHIPS_BN[label]) return NURA_CHIPS_BN[label];
          if (window.OMAR_I18N_BN && window.OMAR_I18N_BN[label]) return window.OMAR_I18N_BN[label];
        }
      } catch (e) {}
      return label;
    }

    function renderQuickChips(items) {
      if (!quick) return;
      const list = (items && items.length) ? items : ['Who is Omar / Rifat?', 'Top projects & tools', 'Contact details', 'Achievements & certificates'];
      quick.innerHTML = '';
      list.forEach((label) => {
        const display = trChip(label);
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'chat-chip';
        b.textContent = display;
        b.addEventListener('click', () => ask(display, label));
        quick.appendChild(b);
      });
      quick.scrollLeft = 0;
      if (typeof quick._syncArrows === 'function') {
        setTimeout(quick._syncArrows, 40);
      }
    }

    function ask(raw, matchQuery) {
      const text = String(raw || '').trim();
      if (!text) return;
      appendMsg(text, 'user');
      input.value = '';
      const sendBtn = document.getElementById('chat-send-btn');
      if (sendBtn) {
        sendBtn.classList.remove('is-pulse');
        void sendBtn.offsetWidth;
        sendBtn.classList.add('is-pulse');
      }

      const match = findBestAnswer(matchQuery || text);
      const replyText = isBn()
        ? (NOLA_BN[match.id] || `"${text}" এর জন্য সরাসরি উত্তর পাইনি—তবে নিচের কন্টাক্ট পেজ থেকে ওমরকে মেসেজ পাঠাতে পারেন, অথবা তাঁর প্রজেক্ট, সার্টিফিকেট, বট ও সার্ভিস সম্পর্কে জিজ্ঞাসা করুন!`)
        : match.reply;
      saveNuraHistory();
      const steps = buildSteps(match.id, replyText, text);
      enqueueSteps(steps, () => {
        renderQuickChips(match.next);
        saveNuraHistory(match.next);
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      ask(input.value);
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        activeSeq++;
        msgs.innerHTML = '';
        appendMsg(isBn() ? RICH_BN.greet : RICH_EN.greet, 'bot', { isHtml: true });
        const initChips = ['Who is Omar / Rifat?', 'Top projects & tools', 'Contact details', 'Achievements & certificates'];
        renderQuickChips(initChips);
        try {
          localStorage.removeItem(NURA_HIST_KEY);
          localStorage.removeItem(NURA_CHIPS_KEY);
        } catch (e) {}
      });
    }

    let restoredChips = null;
    try {
      const rawChips = localStorage.getItem(NURA_CHIPS_KEY);
      if (rawChips) {
        const parsed = JSON.parse(rawChips);
        if (Array.isArray(parsed) && parsed.length) restoredChips = parsed;
      }
    } catch (e) {}

    renderQuickChips(restoredChips || ['Who is Omar / Rifat?', 'Top projects & tools', 'Contact details', 'Achievements & certificates']);
    restoreNuraState();
  }

  /* ── 4. Filterable Work Showcase (6 Unique Visual Mockups) ── */
  function initWorkShowcase() {
    const grid = document.getElementById('work-showcase-grid');
    const filters = document.querySelectorAll('#work-filters [data-work-filter]');
    const projects = window.PORTFOLIO_DATA?.projects || [];
    if (!grid || !projects.length) return;

    function buildMockup(p) {
      if (p.previewType === 'dashboard') {
        return `<div class="sc-mock m-ai">
          <div class="mock-row"><span>AI STUDY SESSION</span><span class="mock-pill ok">● Synced</span></div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px">
            <div><div class="mock-timer-big">02:14:38</div><div style="font-size:0.68rem;color:var(--ink-dim);font-family:var(--fmono)">Physics · Deep Work</div></div>
            <div class="lc-wave-bars" style="width:82px;height:28px"><span></span><span></span><span></span><span></span></div>
          </div>
          <div class="mock-row"><span class="mock-pill">Streak: 14d</span><span class="mock-pill warn">AI Plan Ready</span></div>
        </div>`;
      }
      if (p.previewType === 'store') {
        return `<div class="sc-mock m-store">
          <div class="mock-row"><span>DROP // SS26</span><span class="mock-pill ok">In Stock</span></div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px">
            <div><strong style="font-family:var(--fdisplay);font-size:0.98rem">Oversized Tee</strong><div style="font-size:0.7rem;color:var(--champagne);font-family:var(--fmono)">Variant Matrix · Live</div></div>
            <div class="mock-sizes"><b>S</b><b class="sel">M</b><b>L</b><b>XL</b></div>
          </div>
          <div class="mock-row"><span class="mock-pill">Wishlist +</span><span class="mock-pill warn">Instant Cart</span></div>
        </div>`;
      }
      if (p.previewType === 'resizer') {
        return `<div class="sc-mock m-resizer">
          <div class="mock-row"><span>300 DPI ENGINE</span><span class="mock-pill ok">Zero Upload</span></div>
          <div>
            <div class="mock-row" style="margin-bottom:6px"><span>2.4 MB Raw</span><strong style="color:var(--champagne)">88 KB Output</strong></div>
            <div class="mini-ui-bar"><span style="width:86%"></span></div>
          </div>
          <div class="mock-row"><span class="mock-pill">3.5 × 4.5 cm</span><span class="mock-pill warn">Passport Ready</span></div>
        </div>`;
      }
      if (p.previewType === 'invoice') {
        return `<div class="sc-mock m-invoice">
          <div class="mock-row"><span>METER LEDGER</span><span class="mock-pill ok">PDF Export</span></div>
          <div class="mock-ledger">
            <div><span>Flat 2A · 142 kWh</span><strong style="color:#4ade80">Paid</strong></div>
            <div><span>Flat 3B · 118 kWh</span><strong style="color:var(--champagne)">Due</strong></div>
          </div>
          <div class="mock-row"><span class="mock-pill">Auto-Saved</span><span>Local Storage</span></div>
        </div>`;
      }
      if (p.previewType === 'routine') {
        return `<div class="sc-mock m-routine">
          <div class="mock-row"><span>DAILY TIME BLOCKS</span><span class="mock-pill ok">Bilingual</span></div>
          <div class="mock-slots">
            <span>05:30 Fajr</span>
            <span class="now">08:00 Code</span>
            <span>14:00 Study</span>
          </div>
          <div class="mock-row"><span class="mock-pill">Print Layout</span><span class="mock-pill warn">Mobile-First</span></div>
        </div>`;
      }
      return `<div class="sc-mock m-clock">
        <div class="mock-row"><span>FOCUS ENGINE</span><span class="mock-pill ok">Zero Drift</span></div>
        <div style="display:flex;align-items:baseline;justify-content:space-between">
          <div class="mock-timer-big">25:00</div>
          <span class="mock-pill warn">Audio Chime</span>
        </div>
        <div class="mini-ui-bar"><span style="width:68%"></span></div>
      </div>`;
    }

    function render(filter = 'all') {
      const list = filter === 'all' ? projects : projects.filter((p) => p.catKey === filter);
      grid.innerHTML = list.map((p, i) => `
        <article class="showcase-card">
          <div class="sc-top">
            <span class="proof-badge">${p.category}</span>
            <span style="font-family:var(--fmono);font-size:0.74rem;color:var(--champagne)">0${i + 1} // ${p.badge || p.category}</span>
          </div>
          ${buildMockup(p)}
          <div>
            <h3 class="sc-title">${p.title}</h3>
            <p class="sc-desc">${p.description}</p>
          </div>
          ${p.solutions ? `<div class="mock-meta-extra"><strong style="color:var(--accent-ice)">Build note:</strong> ${p.solutions}</div>` : ''}
          <div class="sc-footer">
            <div class="card-tags">${(p.tags || []).slice(0, 4).map((t) => `<span>${t}</span>`).join('')}</div>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
              <button type="button" class="cs-trigger-btn" data-case-study="${p.id}">Case Study</button>
              <a href="${p.liveUrl && p.liveUrl !== '#' ? p.liveUrl : '#'}" class="card-link">${p.liveUrl && p.liveUrl !== '#' ? 'Explore &rarr;' : 'Coming soon'}</a>
            </div>
          </div>
        </article>
      `).join('');
    }
    render('all');
    filters.forEach((btn) => btn.addEventListener('click', () => {
      filters.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      render(btn.dataset.workFilter);
    }));
  }

  /* ── 5. Code Wave Canvas ─────────────────────────────────── */
  function initCodeWave() {
    const canvas = document.getElementById('code-wave-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const snippets = [
      'const compress = (img, targetKB) => binarySearchQuality(canvas, targetKB); ',
      'await fetch("https://api.telegram.org/bot" + TOKEN + "/sendMessage"); ',
      'const theme = { bg: "#050911", accent: "#7dd3fc", pearl: "#e2e8b0" }; ',
      'function fibonacciSphere(n) { const phi = Math.PI * (3 - Math.sqrt(5)); return pts; } ',
      'if (webhook.event === "lead.created") triggerN8nWorkflow("elite-progen"); '
    ];
    const palette = ['#7dd3fc', '#e2e8b0', '#a5b4fc', '#38bdf8', '#bae6fd'];
    let w = 0, h = 0, dpr = 1, t = 0, heroVisible = true, rafId = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      w = canvas.offsetWidth || window.innerWidth;
      h = canvas.offsetHeight || 460;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawSurfer(sx, sy, angle) {
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(angle);
      ctx.fillStyle = '#7dd3fc'; ctx.fillRect(-30, 8, 60, 8);
      ctx.fillStyle = '#e2e8b0'; ctx.fillRect(-20, 12, 40, 4);
      ctx.fillStyle = '#a5b4fc'; ctx.fillRect(-16, -24, 32, 26);
      ctx.fillStyle = '#e0f2fe'; ctx.fillRect(-10, -32, 20, 8);
      ctx.fillStyle = '#050911'; ctx.fillRect(-9, -16, 6, 7); ctx.fillRect(3, -16, 6, 7);
      ctx.fillStyle = '#7dd3fc'; ctx.fillRect(-16, -6, 5, 4); ctx.fillRect(11, -6, 5, 4);
      ctx.fillStyle = '#050911'; ctx.fillRect(-8, 2, 5, 7); ctx.fillRect(3, 2, 5, 7);
      ctx.restore();
    }

    function draw() {
      if (!isVisible || document.hidden) { waveRaf = 0; return; }
      if (!state.motionPaused) t += 0.016;
      ctx.clearRect(0, 0, w, h);
      ctx.font = '12px "Share Tech Mono", monospace';
      const isMobileWave = w < 680;
      const rows = isMobileWave ? 8 : 11;
      const surferX = (isMobileWave ? w * 0.5 : w * 0.28) + state.mouseX * (isMobileWave ? 22 : 40);
      let surferY = h * (isMobileWave ? 0.72 : 0.62), surferA = -0.2;
      for (let r = 0; r < rows; r++) {
        const baseY = isMobileWave
          ? h * 0.44 + r * (h * 0.062)
          : h * 0.14 + r * (h * 0.065);
        const line = snippets[r % snippets.length].repeat(3);
        const step = isMobileWave ? 9.4 : 9.0, maxCols = Math.min(Math.floor(w / step), line.length);
        ctx.fillStyle = palette[r % palette.length];
        ctx.globalAlpha = 0.24 + (r / rows) * 0.62;
        for (let c = 0; c < maxCols; c++) {
          const x = c * step;
          const wave = Math.sin(c * 0.065 + t * 1.6 + r * 0.35 + state.mouseX) * (isMobileWave ? 14 + r * 1.1 : 20 + r * 1.6) + Math.cos(c * 0.03 - t + r * 0.2) * (isMobileWave ? 8 : 12);
          const y = baseY + wave;
          ctx.fillText(line[(c + Math.floor(t * 14 + r * 7)) % line.length], x, y);
          if (r === (isMobileWave ? 5 : 8) && Math.abs(x - surferX) < step) {
            surferY = y - 18; surferA = Math.cos(c * 0.065 + t * 1.6 + r * 0.35 + state.mouseX) * 0.32;
          }
        }
      }
      ctx.globalAlpha = 1; drawSurfer(surferX, surferY, surferA);
      waveRaf = requestAnimationFrame(draw);
    }
    let isVisible = true, waveRaf = 0;
    const startWave = () => { if (!waveRaf && isVisible && !document.hidden) waveRaf = requestAnimationFrame(draw); };
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        isVisible = Boolean(entries[0] && entries[0].isIntersecting);
        if (isVisible) startWave();
        else if (waveRaf) { cancelAnimationFrame(waveRaf); waveRaf = 0; }
      }, { rootMargin: '100px' });
      obs.observe(canvas);
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && waveRaf) { cancelAnimationFrame(waveRaf); waveRaf = 0; }
      else if (!document.hidden && isVisible) startWave();
    });
    resize(); window.addEventListener('resize', resize, { passive: true }); startWave();
  }

  /* ── 6. Dual-Tab Terminal ────────────────────────────────── */
  function initTerminal() {
    const pillsWrap = document.getElementById('terminal-tool-pills');
    const toolLink = document.getElementById('terminal-tool-link');
    const tdTitle = document.getElementById('td-title');
    const tdDesc = document.getElementById('td-desc');
    const tdMeta = document.getElementById('td-meta');
    const out = document.getElementById('term-output');
    const form = document.getElementById('term-form');
    const input = document.getElementById('term-input');
    const prefix = document.getElementById('term-prompt-prefix');
    const tabs = document.querySelectorAll('[data-term-tab]');
    const suggestions = document.getElementById('term-suggestions');
    const data = window.PORTFOLIO_DATA || {};
    const tools = data.terminalTools || [];
    const profile = data.profile || {};
    if (!out || !form || !input) return;

    const selectTool = (tool) => {
      state.activeToolId = tool.id;
      document.querySelectorAll('.tool-pill').forEach((p) => p.classList.toggle('active', p.dataset.tool === tool.id));
      if (tdTitle) tdTitle.textContent = tool.name;
      if (tdDesc) tdDesc.textContent = tool.summary;
      if (tdMeta) tdMeta.textContent = tool.stack;
      if (toolLink) { toolLink.href = tool.url; toolLink.textContent = `Open ${tool.name} in full →`; }
    };

    if (pillsWrap && tools.length) {
      pillsWrap.innerHTML = tools.map((t, i) => `<button type="button" class="tool-pill${i === 0 ? ' active' : ''}" data-tool="${t.id}">${t.name}</button>`).join('');
      selectTool(tools[0]);
      pillsWrap.addEventListener('click', (e) => {
        const btn = e.target.closest('.tool-pill');
        const found = btn && tools.find((t) => t.id === btn.dataset.tool);
        if (found) { selectTool(found); appendLine(found.name, `${found.summary}\nStack: ${found.stack}`); }
      });
    }

    const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (m) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
    const appendLine = (cmd, ans) => {
      const div = document.createElement('div');
      div.className = 'term-line';
      div.innerHTML = `<span class="cmd">${state.termTab === 'zsh' ? 'omar@dev:~$ ' : '> '}${escapeHtml(cmd)}</span><span class="ans">${escapeHtml(ans)}</span>`;
      out.appendChild(div);
      const body = document.getElementById('term-body');
      if (body) body.scrollTop = body.scrollHeight;
    };

    const handleCommand = (raw) => {
      const cmd = raw.trim(); if (!cmd) return;
      const lower = cmd.toLowerCase();
      if (lower === 'clear' || lower === '/clear') { out.innerHTML = ''; return; }
      if (state.termTab === 'zsh') {
        if (lower === 'help' || lower === '/help') appendLine(cmd, 'Commands: fastfetch, ls, whoami, projects, bots, ventures, skills, time, contact, clear');
        else if (lower === 'fastfetch') appendLine(cmd, `OMAR FARUK (Rifat Hassan) @ omarfaruk.dev.bd\nTheme: Midnight Obsidian + Ice Blue + Soft Champagne\nLocation: ${profile.location || 'Tongi, Bangladesh'}\nEducation: HSC Science · Dakhil Science`);
        else if (lower === 'ls') appendLine(cmd, 'index.html  about.html  projects.html  bots.html  business.html  contact.html  resume.html  assets/  tools/  legal/  archive/');
        else if (lower === 'whoami') appendLine(cmd, 'Omar Faruk Miah (Rifat Hassan) — developer & AI automation builder.');
        else if (lower === 'projects') appendLine(cmd, (data.projects || []).map((p) => `• ${p.title} (${p.category})`).join('\n'));
        else if (lower === 'bots') appendLine(cmd, (data.bots || []).map((b) => `• ${b.name} — ${b.statusText}`).join('\n'));
        else if (lower === 'ventures') appendLine(cmd, (data.businesses || []).map((v) => `• ${v.name} (${v.category})`).join('\n'));
        else if (lower === 'skills') appendLine(cmd, (data.globeSkills || []).join(', '));
        else if (lower === 'time') appendLine(cmd, new Date().toLocaleString('en-GB', { timeZone: 'Asia/Dhaka' }) + ' (Asia/Dhaka)');
        else if (lower === 'contact') appendLine(cmd, `Email: ${profile.email}\nPhone: ${profile.phone}\nTelegram: @NotMrRifat`);
        else appendLine(cmd, `zsh: command not found: ${cmd}. Try "help" or "fastfetch".`);
        return;
      }
      if (lower === '/help' || lower === 'help') appendLine(cmd, 'Commands: /about, /projects, /bots, /tools, /ventures, /skills, /resume, /social, /time, /contact, /clear');
      else if (lower === '/about') appendLine(cmd, 'Omar Faruk Miah (Rifat Hassan) — Full-Stack Developer & AI Automation Engineer from Tongi, Bangladesh.');
      else if (lower === '/resume') appendLine(cmd, 'Open resume.html for the interactive web resume — prints cleanly to one A4 PDF page.');
      else if (lower === '/bots' || lower.includes('bot')) appendLine(cmd, (data.bots || []).map((b) => `• ${b.name}: ${b.category}`).join('\n'));
      else if (lower === '/ventures' || lower.includes('venture')) appendLine(cmd, (data.businesses || []).map((v) => `• ${v.name} — ${v.category}`).join('\n'));
      else if (lower === '/social') appendLine(cmd, 'GitHub, LinkedIn, Telegram, Facebook, Instagram: @NotMrRifat\nYouTube: @NonTechRifat');
      else if (lower === '/time') appendLine(cmd, new Date().toLocaleString('en-GB', { timeZone: 'Asia/Dhaka' }) + ' (Asia/Dhaka)');
      else if (lower.includes('styresizer')) { const t = tools.find((x) => x.id === 'styresizer'); appendLine(cmd, t ? `${t.summary}\nOpen: ${t.url}` : 'StyResizer is a privacy-first browser photo resizer.'); }
      else if (lower.includes('hire') || lower.includes('contact') || lower === '/contact') appendLine(cmd, `Email: ${profile.email}\nWhatsApp: ${profile.phone}\nTelegram: @NotMrRifat\nPage: contact.html`);
      else if (lower === '/projects' || lower.includes('project')) appendLine(cmd, (data.projects || []).map((p) => `• ${p.title} — ${p.badge}`).join('\n'));
      else if (lower === '/tools' || lower.includes('tool')) appendLine(cmd, tools.map((t) => `• ${t.name}: ${t.url}`).join('\n'));
      else if (lower === '/skills' || lower.includes('skill')) appendLine(cmd, (data.skills || []).map((s) => s.name).join(' · '));
      else appendLine(cmd, `Looked up "${cmd}" locally. Try /help to see all commands.`);
    };

    tabs.forEach((tab) => tab.addEventListener('click', () => {
      state.termTab = tab.dataset.termTab;
      tabs.forEach((t) => t.classList.toggle('active', t === tab));
      prefix.textContent = state.termTab === 'zsh' ? 'omar@dev:~$' : '>';
      if (suggestions) suggestions.style.display = state.termTab === 'zsh' ? 'none' : 'flex';
      out.innerHTML = '';
      if (state.termTab === 'zsh') handleCommand('fastfetch');
    }));
    if (suggestions) suggestions.addEventListener('click', (e) => {
      const chip = e.target.closest('.term-prompt-chip');
      if (chip) handleCommand(chip.dataset.cmd);
    });
    // Live typing autocomplete suggestion bar
    const omarCmds = [
      { cmd: '/help', desc: 'List all commands' },
      { cmd: '/about', desc: 'Who is Omar / Rifat Hassan' },
      { cmd: '/projects', desc: 'All shipped web apps & tools' },
      { cmd: '/bots', desc: 'Telegram & AI automation bots' },
      { cmd: '/tools', desc: 'Free privacy-first browser utilities' },
      { cmd: '/ventures', desc: 'Active brands & ventures' },
      { cmd: '/skills', desc: 'Core tech stack' },
      { cmd: '/resume', desc: 'Interactive A4 web CV' },
      { cmd: '/social', desc: 'GitHub, Telegram, LinkedIn & more' },
      { cmd: '/time', desc: 'Live Bangladesh time (Asia/Dhaka)' },
      { cmd: '/contact', desc: 'Email, WhatsApp & hiring info' },
      { cmd: '/clear', desc: 'Clear terminal output' },
      { cmd: 'What does StyResizer do?', desc: '300 DPI browser photo resizer' }
    ];
    const zshCmds = [
      { cmd: 'fastfetch', desc: 'Show system / profile summary' },
      { cmd: 'ls', desc: 'List portfolio files & folders' },
      { cmd: 'whoami', desc: 'Current user identity' },
      { cmd: 'projects', desc: 'List projects' },
      { cmd: 'bots', desc: 'List Telegram & AI bots' },
      { cmd: 'ventures', desc: 'List ventures & brands' },
      { cmd: 'skills', desc: 'Show technical skills' },
      { cmd: 'time', desc: 'Live Asia/Dhaka clock' },
      { cmd: 'contact', desc: 'Contact information' },
      { cmd: 'help', desc: 'Available zsh commands' },
      { cmd: 'clear', desc: 'Clear screen' }
    ];

    const acBox = document.createElement('div');
    acBox.className = 'term-autocomplete';
    acBox.id = 'term-autocomplete';
    acBox.setAttribute('role', 'listbox');
    form.parentNode.insertBefore(acBox, form);

    let acIndex = -1;
    let acMatches = [];

    function closeAc() {
      acBox.innerHTML = '';
      acBox.classList.remove('open');
      acIndex = -1;
      acMatches = [];
    }

    function renderAc(q) {
      const val = q.trim().toLowerCase();
      if (!val) { closeAc(); return; }
      const list = state.termTab === 'zsh' ? zshCmds : omarCmds;
      acMatches = list.filter((item) =>
        item.cmd.toLowerCase().includes(val) || item.desc.toLowerCase().includes(val)
      ).slice(0, 5);
      if (!acMatches.length) { closeAc(); return; }
      acIndex = -1;
      acBox.innerHTML = acMatches.map((item, i) => `
        <button type="button" class="term-ac-item" data-ac-idx="${i}" role="option">
          <span class="term-ac-cmd">${escapeHtml(item.cmd)}</span>
          <span class="term-ac-desc">${escapeHtml(item.desc)}</span>
        </button>
      `).join('');
      acBox.classList.add('open');
    }

    function updateAcActive() {
      acBox.querySelectorAll('.term-ac-item').forEach((el, i) => {
        el.classList.toggle('active', i === acIndex);
      });
    }

    input.addEventListener('input', () => renderAc(input.value));
    input.addEventListener('focus', () => { if (input.value.trim()) renderAc(input.value); });
    input.addEventListener('keydown', (e) => {
      if (!acBox.classList.contains('open') || !acMatches.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        acIndex = (acIndex + 1) % acMatches.length;
        updateAcActive();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        acIndex = (acIndex - 1 + acMatches.length) % acMatches.length;
        updateAcActive();
      } else if (e.key === 'Tab') {
        e.preventDefault();
        const pick = acMatches[acIndex >= 0 ? acIndex : 0];
        if (pick) { input.value = pick.cmd; closeAc(); }
      } else if (e.key === 'Escape') {
        closeAc();
      }
    });
    acBox.addEventListener('click', (e) => {
      const btn = e.target.closest('.term-ac-item');
      if (!btn) return;
      const pick = acMatches[Number(btn.dataset.acIdx)];
      if (pick) {
        input.value = '';
        closeAc();
        handleCommand(pick.cmd);
        input.focus();
      }
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#term-autocomplete') && !e.target.closest('#term-form')) closeAc();
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (acBox.classList.contains('open') && acIndex >= 0 && acMatches[acIndex]) {
        const pick = acMatches[acIndex].cmd;
        input.value = '';
        closeAc();
        handleCommand(pick);
        return;
      }
      handleCommand(input.value);
      input.value = '';
      closeAc();
    });
  }

  /* ── 7. BIGGER Dual-Tone 3D Particle Globe + Clickable Skill→Projects ─ */
  function initParticleGlobe() {
    const stage = document.getElementById('globe-stage');
    const canvas = document.getElementById('globe-canvas');
    const labelsWrap = document.getElementById('globe-labels');
    const panel = document.getElementById('toolkit-skill-panel');
    const badges = window.PORTFOLIO_DATA?.globeSkills || [];
    if (!stage || !canvas || !labelsWrap || !badges.length) return;

    const ctx = canvas.getContext('2d');
    const dots = [];
    const totalDots = 1400;
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < totalDots; i++) {
      const y = 1 - (i / (totalDots - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      dots.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r });
    }

    // Build latitude & longitude grid arcs for a subtle earth-like silhouette
    const gridLines = [];
    [-0.5, 0, 0.5].forEach((lat) => {
      const r = Math.sqrt(1 - lat * lat);
      const pts = [];
      for (let s = 0; s <= 48; s++) {
        const a = (s / 48) * Math.PI * 2;
        pts.push({ x: Math.cos(a) * r, y: lat, z: Math.sin(a) * r });
      }
      gridLines.push(pts);
    });
    [0, Math.PI / 3, (2 * Math.PI) / 3].forEach((lon) => {
      const pts = [];
      for (let s = 0; s <= 48; s++) {
        const a = (s / 48) * Math.PI * 2;
        pts.push({
          x: Math.cos(a) * Math.cos(lon),
          y: Math.sin(a),
          z: Math.cos(a) * Math.sin(lon)
        });
      }
      gridLines.push(pts);
    });

    // Helper: parse CSS color (#hex or rgb/rgba) into [r,g,b]
    function parseRgb(str, fallback) {
      if (!str) return fallback;
      const s = str.trim();
      const hex = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
      if (hex) {
        let h = hex[1];
        if (h.length === 3) h = h.split('').map(c => c + c).join('');
        return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
      }
      const m = s.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i);
      if (m) return [Number(m[1]), Number(m[2]), Number(m[3])];
      return fallback;
    }

    function getThemeColors() {
      const root = document.documentElement;
      const cs = getComputedStyle(root);
      const isLight = root.getAttribute('data-mode') === 'light';
      const primary = parseRgb(cs.getPropertyValue('--accent'), [125, 211, 252]);
      const bright = parseRgb(cs.getPropertyValue('--accent-bright') || cs.getPropertyValue('--accent-ice'), [186, 230, 253]);
      const warm = parseRgb(cs.getPropertyValue('--champagne'), [226, 232, 176]);
      return {
        isLight,
        primary: primary.join(', '),
        bright: bright.join(', '),
        warm: warm.join(', '),
        back: isLight ? '71, 85, 105' : '148, 163, 184'
      };
    }

    // Skill → matching projects/tools/bots lookup using live PORTFOLIO_DATA
    const SKILL_KEYWORDS = {
      'html5': ['html', 'html5', 'canvas', 'web app', 'portfolio', 'routine'],
      'css3': ['css', 'css3', 'tailwind', 'responsive', 'grid', 'layout', 'portfolio'],
      'javascript': ['javascript', 'vanilla js', 'js', 'canvas', 'pdf.js', 'local storage', 'web audio', 'portfolio'],
      'react': ['react'],
      'vite': ['vite'],
      'tailwind css': ['tailwind'],
      'three.js': ['three.js', '3d', 'portfolio'],
      'gsap': ['gsap', 'portfolio'],
      'lenis': ['lenis', 'portfolio'],
      'python': ['python'],
      'node.js': ['node.js', 'node'],
      'c++': ['c++'],
      'telegram api': ['telegram'],
      'n8n': ['n8n', 'webhook'],
      'openai api': ['openai', 'gpt'],
      'gemini api': ['gemini', 'ai', 'nola', 'portfolio'],
      'ai agents': ['ai agent', 'assistant', 'support', 'knowledge', 'nola'],
      'firebase': ['firebase', 'firestore'],
      'sqlite': ['sqlite'],
      'pdf.js': ['pdf.js', 'pdf'],
      'canvas api': ['canvas', '300 dpi', 'resizer'],
      'git & github': ['github', 'git', 'portfolio'],
      'vercel': ['vercel', 'portfolio'],
      'rest apis': ['rest api', 'api', 'coingecko', 'webhook'],
      'webhooks': ['webhook', 'n8n', 'telegram'],
      'ui/ux design': ['ui/ux', 'editorial', 'storefront', 'portfolio', 'routine'],
      'figma': ['figma'],
      'vibe coding': ['vibe coding', 'ai', 'react', 'vanilla js', 'portfolio', 'styresizer', 'focus clock']
    };

    const EXTRA_ENTRIES = [
      {
        title: 'OmarFaruk.dev.bd Portfolio',
        kind: 'Web App',
        desc: 'Interactive developer portfolio with 3D hero, theme engine, NOLA assistant, and particle toolkit globe.',
        tags: ['HTML5', 'CSS3', 'JavaScript', 'Three.js', 'GSAP', 'Lenis', 'UI/UX Design', 'Vibe Coding', 'Git & GitHub', 'Vercel', 'Gemini API'],
        url: 'index.html'
      }
    ];

    function findItemsForSkill(skillName) {
      const data = window.PORTFOLIO_DATA || {};
      const key = skillName.toLowerCase();
      const kws = SKILL_KEYWORDS[key] || [key];
      const pool = [];

      (data.projects || []).forEach((p) => {
        pool.push({
          title: p.title,
          kind: 'Project',
          desc: p.badge || p.category || '',
          hay: [p.title, p.category, p.badge, p.description, ...(p.tags || []), ...(p.features || [])].join(' ').toLowerCase(),
          url: p.liveUrl && p.liveUrl !== '#' ? p.liveUrl : 'projects.html'
        });
      });
      (data.tools || []).forEach((t) => {
        pool.push({
          title: t.title,
          kind: 'Live Tool',
          desc: t.category || 'Utility',
          hay: [t.title, t.category, t.description, ...(t.techStack || [])].join(' ').toLowerCase(),
          url: t.openUrl || 'projects.html'
        });
      });
      (data.bots || []).forEach((b) => {
        pool.push({
          title: b.name,
          kind: 'Bot / Auto',
          desc: b.category || 'Automation',
          hay: [b.name, b.category, b.description, ...(b.tech || []), ...(b.features || [])].join(' ').toLowerCase(),
          url: 'bots.html'
        });
      });
      EXTRA_ENTRIES.forEach((e) => {
        pool.push({
          title: e.title,
          kind: e.kind,
          desc: e.desc,
          hay: [e.title, e.desc, ...(e.tags || [])].join(' ').toLowerCase(),
          url: e.url
        });
      });

      const seen = new Set();
      return pool.filter((item) => {
        const normTitle = item.title.toLowerCase().replace(/\s+study tracker|\s+automation pipeline/g, '').trim();
        if (item.url === 'tools/StyResizer.html' && seen.has('styresizer')) return false;
        if (item.url === 'tools/timer.html' && seen.has('timer')) return false;
        if (item.url === 'tools/pilodetailsnode.html' && seen.has('routine')) return false;
        const matched = kws.some((kw) => item.hay.includes(kw));
        if (!matched) return false;
        if (item.url === 'tools/StyResizer.html') seen.add('styresizer');
        if (item.url === 'tools/timer.html') seen.add('timer');
        if (item.url === 'tools/pilodetailsnode.html') seen.add('routine');
        if (seen.has(normTitle)) return false;
        seen.add(normTitle);
        return true;
      }).slice(0, 6);
    }

    let activeSkill = null;
    const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    function closePanel() {
      activeSkill = null;
      labelPoints.forEach((lp) => lp.el.classList.remove('is-active'));
      if (panel) {
        panel.hidden = true;
        panel.innerHTML = '';
      }
    }

    function openSkillPanel(skillName, el) {
      if (!panel) return;
      if (activeSkill === skillName) {
        closePanel();
        return;
      }
      activeSkill = skillName;
      labelPoints.forEach((lp) => lp.el.classList.toggle('is-active', lp.el === el));

      const matches = findItemsForSkill(skillName);
      const countText = matches.length ? `${matches.length} built` : 'Core skill';
      const bodyHtml = matches.length
        ? `<ul class="tsp-list">${matches.map((m) => `
            <li class="tsp-item">
              <div class="tsp-meta">
                <strong>${esc(m.title)}</strong>
                <span>${esc(m.kind)}${m.desc ? ' · ' + esc(m.desc) : ''}</span>
              </div>
              <a class="tsp-link" href="${esc(m.url)}">Open &rarr;</a>
            </li>`).join('')}</ul>`
        : `<p class="tsp-empty">Used in core problem-solving and design workflows. Explore all shipped work in the projects hub.</p>`;

      panel.innerHTML = `
        <div class="tsp-head">
          <div>
            <span class="tsp-kicker">Skill &rarr; Projects</span>
            <h3 class="tsp-title">${esc(skillName)} <em class="tsp-count">${esc(countText)}</em></h3>
          </div>
          <button type="button" class="tsp-close" aria-label="Close skill panel">&times;</button>
        </div>
        ${bodyHtml}
        <div class="tsp-foot">
          <a href="projects.html" class="tsp-all">View all projects &rarr;</a>
        </div>
      `;
      panel.hidden = false;
      const closeBtn = panel.querySelector('.tsp-close');
      if (closeBtn) closeBtn.addEventListener('click', closePanel);
    }

    labelsWrap.innerHTML = '';
    const labelPoints = badges.map((name, i, arr) => {
      const y = 1 - ((i + 0.5) / arr.length) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i * 3.1;
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'globe-pill';
      el.textContent = name;
      el.setAttribute('aria-label', `View projects built with ${name}`);
      el.addEventListener('click', (e) => {
        if (didDrag) { e.preventDefault(); return; }
        e.stopPropagation();
        openSkillPanel(name, el);
      });
      labelsWrap.appendChild(el);
      return { x: Math.cos(theta) * r, y, z: Math.sin(theta) * r, el, name };
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && activeSkill) closePanel();
    });

    let rotY = 0, rotX = 0.2, velY = 0.0028, velX = 0;
    let dragging = false, didDrag = false, downX = 0, downY = 0, lastX = 0, lastY = 0;
    let w = 0, h = 0, dpr = 1;

    function resize() {
      const cw = stage.clientWidth || canvas.clientWidth || 620;
      const ch = stage.clientHeight || canvas.clientHeight || 620;
      dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      w = Math.max(280, cw);
      h = Math.max(280, ch);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    stage.addEventListener('pointerdown', (e) => {
      dragging = true;
      didDrag = false;
      downX = lastX = e.clientX;
      downY = lastY = e.clientY;
    });
    window.addEventListener('pointerup', () => {
      dragging = false;
      setTimeout(() => { didDrag = false; }, 0);
    });
    window.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) didDrag = true;
      lastX = e.clientX;
      lastY = e.clientY;
      rotY += dx * 0.008;
      rotX = Math.max(-1.05, Math.min(1.05, rotX + dy * 0.006));
      velY = dx * 0.0009;
      velX = dy * 0.0005;
    });

    const project = (p, radius) => {
      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.x * sinY + p.z * cosY;
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;
      const scale = 2.7 / (2.7 - z2 * 0.85);
      return { sx: w / 2 + x1 * radius * scale, sy: h / 2 + y2 * radius * scale, z: z2 };
    };

    function draw() {
      if (!state.motionPaused && !dragging) {
        const speedTarget = activeSkill ? 0.001 : 0.0024;
        rotY += velY;
        rotX = Math.max(-0.95, Math.min(0.95, rotX + velX));
        velY = velY * 0.98 + speedTarget * 0.02;
        velX *= 0.95;
      }
      const radius = Math.min(w, h) * 0.41;
      const tc = getThemeColors();
      ctx.clearRect(0, 0, w, h);

      // Soft atmospheric sphere halo
      const halo = ctx.createRadialGradient(w / 2, h / 2, radius * 0.25, w / 2, h / 2, radius * 1.15);
      halo.addColorStop(0, `rgba(${tc.primary}, ${tc.isLight ? 0.14 : 0.12})`);
      halo.addColorStop(0.65, `rgba(${tc.primary}, ${tc.isLight ? 0.05 : 0.04})`);
      halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, radius * 1.15, 0, Math.PI * 2);
      ctx.fill();

      // Earth-like meridian & latitude wireframe arcs
      ctx.save();
      ctx.lineWidth = 0.85;
      ctx.strokeStyle = `rgba(${tc.primary}, ${tc.isLight ? 0.22 : 0.14})`;
      for (let g = 0; g < gridLines.length; g++) {
        const pts = gridLines[g];
        ctx.beginPath();
        for (let s = 0; s < pts.length; s++) {
          const pr = project(pts[s], radius);
          if (s === 0) ctx.moveTo(pr.sx, pr.sy);
          else ctx.lineTo(pr.sx, pr.sy);
        }
        ctx.stroke();
      }
      ctx.restore();

      // Subtle glowing orbital rings
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.strokeStyle = `rgba(${tc.primary}, ${tc.isLight ? 0.36 : 0.20})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.18, radius * 0.34, -0.25, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = `rgba(${tc.warm}, ${tc.isLight ? 0.34 : 0.16})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.14, radius * 0.3, 0.32, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Dual-tone Fibonacci sphere dots
      for (let i = 0; i < dots.length; i++) {
        const pr = project(dots[i], radius);
        const front = Math.max(0, (pr.z + 1) * 0.5);
        const alpha = tc.isLight ? Math.max(0.14, front * 0.88) : Math.max(0.08, (pr.z + 1) * 0.46);
        if (pr.z > 0.25) {
          ctx.fillStyle = `rgba(${tc.primary}, ${alpha.toFixed(3)})`;
        } else if (i % 7 === 0) {
          ctx.fillStyle = `rgba(${tc.warm}, ${(alpha * (tc.isLight ? 0.95 : 0.88)).toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(${tc.back}, ${(alpha * (tc.isLight ? 0.62 : 0.72)).toFixed(3)})`;
        }
        ctx.beginPath();
        ctx.arc(pr.sx, pr.sy, 1.05 + Math.max(0, pr.z) * 1.25, 0, Math.PI * 2);
        ctx.fill();
      }

      // Orbiting interactive skill pills
      for (let i = 0; i < labelPoints.length; i++) {
        const lp = labelPoints[i];
        const pr = project(lp, radius * 1.06);
        const depth = (pr.z + 1) * 0.5;
        const isActive = activeSkill === lp.name;
        const scale = (0.74 + depth * 0.34) * (isActive ? 1.1 : 1);
        lp.el.style.transform = `translate3d(${pr.sx.toFixed(1)}px, ${pr.sy.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        lp.el.style.opacity = isActive ? '1' : (0.30 + depth * 0.70).toFixed(2);
        lp.el.style.zIndex = isActive ? '180' : String(Math.round(depth * 100));
      }
      if (isVisible && !document.hidden) {
        globeRaf = requestAnimationFrame(draw);
      } else {
        globeRaf = 0;
      }
    }

    let isVisible = true, globeRaf = 0;
    const startGlobe = () => {
      if (!globeRaf && isVisible && !document.hidden) {
        const cw = stage.clientWidth;
        const ch = stage.clientHeight;
        if (cw > 0 && ch > 0 && (Math.abs(cw - w) > 1 || Math.abs(ch - h) > 1)) resize();
        globeRaf = requestAnimationFrame(draw);
      }
    };
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        isVisible = Boolean(entries[0] && entries[0].isIntersecting);
        if (isVisible) startGlobe();
        else if (globeRaf) { cancelAnimationFrame(globeRaf); globeRaf = 0; }
      }, { rootMargin: '120px' });
      obs.observe(stage || canvas);
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && globeRaf) { cancelAnimationFrame(globeRaf); globeRaf = 0; }
      else if (!document.hidden && isVisible) startGlobe();
    });
    resize();
    window.addEventListener('resize', resize, { passive: true });
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(() => resize()).observe(stage);
    }
    startGlobe();
  }

  function initHomeVentures() {
    const grid = document.getElementById('home-ventures-grid');
    const items = window.PORTFOLIO_DATA?.businesses || [];
    if (!grid || !items.length) return;
    grid.classList.add('ventures-stack');
    grid.innerHTML = items.map((b, i) => {
      const num = String(i + 1).padStart(2, '0');
      const linkUrl = b.url || b.link || 'business.html';
      const isExt = /^https?:\/\//i.test(linkUrl);
      const linkLabel = isExt ? 'Visit live brand ↗' : 'Explore venture →';
      return `
      <article class="venture-card stack-card" style="--stack-idx:${i};--stack-total:${items.length};">
        <div class="stack-card-inner">
          <div class="stack-card-top" role="button" tabindex="0" title="Click to focus ${b.name}">
            <div class="stack-index-wrap">
              <span class="stack-num">${num}</span>
              <span class="stack-tab-title">${b.name}</span>
              <span class="stack-cat">${b.category || b.role || 'Venture'}</span>
            </div>
            <div class="stack-top-right">
              <span class="status-chip">${b.status}</span>
              <span class="stack-peek-hint">View ↑</span>
            </div>
          </div>
          <div class="stack-card-body">
            <div class="stack-main">
              <div class="stack-icon">${b.icon}</div>
              <h3 class="stack-title">${b.name}</h3>
              <p class="stack-desc">${b.overview}</p>
            </div>
            <div class="stack-side">
              <div class="stack-side-label">Core Offerings</div>
              <div class="card-tags stack-tags">${(b.services || []).slice(0, 4).map((s) => `<span>${s}</span>`).join('')}</div>
              <a href="${linkUrl}"${isExt ? ' target="_blank" rel="noopener"' : ''} class="stack-cta">${linkLabel}</a>
            </div>
          </div>
        </div>
      </article>`;
    }).join('');

    // Smooth depth-scale effect on covered sticky cards while scrolling
    const cards = Array.from(grid.querySelectorAll('.stack-card'));
    if (!cards.length) return;
    let ticking = false;
    function updateStackDepth() {
      ticking = false;
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) {
          card.style.setProperty('--stack-scale', '1');
          card.style.setProperty('--stack-dim', '1');
          return;
        }
        const rect = card.getBoundingClientRect();
        const nextRect = next.getBoundingClientRect();
        const cardH = Math.max(1, rect.height);
        const overlap = Math.max(0, Math.min(cardH, rect.bottom - nextRect.top));
        const progress = overlap / cardH; // 0 = uncovered, 1 = fully covered
        const scale = (1 - progress * 0.055).toFixed(4);
        const dim = (1 - progress * 0.28).toFixed(4);
        card.style.setProperty('--stack-scale', scale);
        card.style.setProperty('--stack-dim', dim);
      });
    }
    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateStackDepth);
      }
    }, { passive: true });
    window.addEventListener('resize', updateStackDepth, { passive: true });

    // Real card-holder interaction: click any card tab to bring it smoothly into focus
    cards.forEach((card, i) => {
      const topBar = card.querySelector('.stack-card-top');
      const activateCard = () => {
        cards.forEach((c) => c.classList.remove('is-focused'));
        card.classList.add('is-focused');
        // Gently scroll card into comfortable view so its full body opens
        const targetY = card.getBoundingClientRect().top + window.scrollY - (84 + i * 44);
        window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
      };
      if (topBar) {
        topBar.addEventListener('click', (e) => {
          e.stopPropagation();
          activateCard();
        });
        topBar.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            activateCard();
          }
        });
      }
      card.addEventListener('click', (e) => {
        if (e.target.closest('a, button')) return;
        activateCard();
      });
    });

    updateStackDepth();
  }

  function initCardGlow() {
    document.addEventListener('pointermove', (e) => {
      const card = e.target.closest('.showcase-card, .tool-card, .proj-card, .bot-card, .venture-card, .biz-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    }, { passive: true });
  }

  function initContact() {
    const emailBtn = document.getElementById('copy-email-btn');
    if (emailBtn) {
      emailBtn.addEventListener('click', (e) => {
        if (navigator.clipboard) {
          e.preventDefault();
          navigator.clipboard.writeText('md.rifat@myself.com')
            .then(() => showToast('Email copied: md.rifat@myself.com'))
            .catch(() => { window.location.href = emailBtn.href; });
        }
      });
    }
    const form = document.getElementById('contact-form');
    if (!form) return;

    // Optional Cloudflare Turnstile widget (auto-loads only when turnstileSiteKey is configured)
    const siteKey = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.turnstileSiteKey || '').trim();
    const mount = document.getElementById('cf-turnstile-mount');
    let turnstileWidgetId = null;

    const resetTurnstile = () => {
      try {
        if (window.turnstile && turnstileWidgetId !== null) {
          window.turnstile.reset(turnstileWidgetId);
        }
      } catch (err) { /* ignore transient reset errors */ }
    };

    if (mount) {
      if (siteKey) {
        const renderWidget = () => {
          if (!window.turnstile || turnstileWidgetId !== null) return;
          const mode = document.documentElement.getAttribute('data-mode') === 'light' ? 'light' : 'dark';
          try {
            turnstileWidgetId = window.turnstile.render(mount, {
              sitekey: siteKey,
              theme: mode,
              size: 'flexible',
              retry: 'auto',
              'retry-interval': 2500,
              'refresh-expired': 'auto',
              'refresh-timeout': 'auto',
              'error-callback': () => {
                // Allow Turnstile auto-retry without blocking the user with a hard failure
                setTimeout(() => {
                  try {
                    if (window.turnstile && turnstileWidgetId !== null && !window.turnstile.getResponse(turnstileWidgetId)) {
                      window.turnstile.reset(turnstileWidgetId);
                    }
                  } catch (e) { /* ignore */ }
                }, 2800);
                return true;
              },
              'expired-callback': () => {
                resetTurnstile();
              },
              'timeout-callback': () => {
                resetTurnstile();
              }
            });
          } catch (e) { /* ignore render race */ }
        };
        if (window.turnstile) {
          renderWidget();
        } else {
          const existing = document.querySelector('script[src*="challenges.cloudflare.com/turnstile"]');
          if (existing) {
            existing.addEventListener('load', renderWidget, { once: true });
          } else {
            const s = document.createElement('script');
            s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
            s.async = true;
            s.defer = true;
            s.onload = renderWidget;
            document.head.appendChild(s);
          }
        }
      } else {
        mount.innerHTML = `<span class="cf-shield-badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg><span>Protected by Cloudflare Turnstile</span></span>`;
      }
    }

    // Inject interactive Pack-to-Letter → Plane → Inbox dispatch stage (NO mention of internal routing)
    let dispatchStage = form.querySelector('.cf-dispatch-stage');
    if (!dispatchStage) {
      dispatchStage = document.createElement('div');
      dispatchStage.className = 'cf-dispatch-stage';
      dispatchStage.setAttribute('aria-live', 'polite');
      dispatchStage.innerHTML = `
        <div class="cf-flight-scene" aria-hidden="true">
          <svg class="cf-flight-arc" viewBox="0 0 240 92" fill="none">
            <path d="M 38 48 Q 120 -6 202 48" stroke="currentColor" stroke-opacity="0.32" stroke-width="1.6" stroke-dasharray="5 5"/>
          </svg>
          <div class="cf-envelope-node">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
          </div>
          <div class="cf-plane-runner">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </div>
          <div class="cf-inbox-node">
            <svg class="cf-inbox-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>
          </div>
        </div>
        <h3 class="cf-dispatch-title">Packing your message...</h3>
        <p class="cf-dispatch-sub">Sending directly to Omar's inbox</p>
        <button type="button" class="cf-dispatch-reset">Send another message</button>
      `;
      form.appendChild(dispatchStage);
      const resetBtn = dispatchStage.querySelector('.cf-dispatch-reset');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          form.classList.remove('is-packing', 'is-sent');
          form.reset();
          resetTurnstile();
        });
      }
    }

    const dTitle = dispatchStage.querySelector('.cf-dispatch-title');
    const dSub = dispatchStage.querySelector('.cf-dispatch-sub');

    const formatDur = (totalSec) => {
      const s = Math.max(0, Math.round(Number(totalSec || 0)));
      const m = Math.floor(s / 60);
      const r = s % 60;
      return m > 0 ? `${m}m ${r}s` : `${r}s`;
    };

    const getSessionMeta = () => {
      try {
        if (typeof window.__omarFlushPageDwell === 'function') window.__omarFlushPageDwell();
        const store = JSON.parse(sessionStorage.getItem('omar_session_meta') || '{}');
        const startedAt = Number(store.startedAt || Date.now());
        const elapsedSec = Math.max(0, Math.round((Date.now() - startedAt) / 1000));
        const duration = formatDur(elapsedSec);
        const pageDwell = (store.pageDwell && typeof store.pageDwell === 'object') ? store.pageDwell : {};
        const pageTimes = Object.keys(pageDwell).map((k) => `${k} (${formatDur(pageDwell[k])})`);
        const ua = navigator.userAgent || '';
        const isMobile = /Mobi|Android|iPhone|iPad/i.test(ua);
        const os = /Windows/i.test(ua) ? 'Windows' : /Mac OS/i.test(ua) ? 'macOS' : /Android/i.test(ua) ? 'Android' : /iPhone|iPad/i.test(ua) ? 'iOS' : /Linux/i.test(ua) ? 'Linux' : 'Unknown OS';
        const browser = /Edg\//i.test(ua) ? 'Edge' : /Chrome\//i.test(ua) ? 'Chrome' : /Firefox\//i.test(ua) ? 'Firefox' : /Safari\//i.test(ua) ? 'Safari' : 'Browser';
        return {
          duration,
          pages: Array.isArray(store.pages) ? store.pages : [],
          pageTimes,
          sections: Array.isArray(store.sections) ? store.sections : [],
          interactions: Array.isArray(store.interactions) ? store.interactions : [],
          device: `${isMobile ? 'Mobile' : 'Desktop'} (${os} · ${browser})`,
          screen: `${window.screen ? `${window.screen.width}×${window.screen.height}` : ''}`,
          language: navigator.language || '',
          timezone: (Intl && Intl.DateTimeFormat && Intl.DateTimeFormat().resolvedOptions().timeZone) || ''
        };
      } catch (e) {
        return {};
      }
    };

    // Inline error banner (always visible, unmistakable failure feedback)
    let errBanner = form.querySelector('.cf-error-banner');
    if (!errBanner) {
      errBanner = document.createElement('div');
      errBanner.className = 'cf-error-banner';
      errBanner.setAttribute('role', 'alert');
      errBanner.setAttribute('aria-live', 'assertive');
      const submitBtnEl = form.querySelector('button[type="submit"]');
      if (submitBtnEl && submitBtnEl.parentNode) {
        submitBtnEl.parentNode.insertBefore(errBanner, submitBtnEl);
      } else {
        form.appendChild(errBanner);
      }
    }

    const hideFormError = () => {
      errBanner.classList.remove('is-visible');
      errBanner.innerHTML = '';
    };
    const showFormError = (title, detail) => {
      form.classList.remove('is-packing', 'is-sent');
      errBanner.innerHTML = '';
      const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      icon.setAttribute('width', '18');
      icon.setAttribute('height', '18');
      icon.setAttribute('viewBox', '0 0 24 24');
      icon.setAttribute('fill', 'none');
      icon.setAttribute('stroke', 'currentColor');
      icon.setAttribute('stroke-width', '2.2');
      icon.setAttribute('stroke-linecap', 'round');
      icon.setAttribute('stroke-linejoin', 'round');
      icon.innerHTML = '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>';
      const wrap = document.createElement('div');
      const st = document.createElement('strong');
      st.textContent = title || 'Message could not be sent';
      const sp = document.createElement('span');
      sp.textContent = detail || 'Please check your details and try again.';
      wrap.appendChild(st);
      wrap.appendChild(sp);
      errBanner.appendChild(icon);
      errBanner.appendChild(wrap);
      errBanner.classList.remove('is-visible');
      void errBanner.offsetWidth;
      errBanner.classList.add('is-visible');
      showToast(detail || title || 'Message could not be sent.');
    };

    form.addEventListener('input', hideFormError);
    form.addEventListener('change', hideFormError);

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      hideFormError();
      const fd = new FormData(form);
      const name = String(fd.get('name') || '').trim();
      const email = String(fd.get('email') || '').trim();
      const phone = String(fd.get('phone') || '').trim();
      const budget = String(fd.get('budget') || '').trim();
      const timeline = String(fd.get('timeline') || '').trim();
      const subject = String(fd.get('subject') || 'Portfolio Inquiry').trim();
      const msg = String(fd.get('message') || '').trim();
      const website = String(fd.get('website') || '').trim();
      const turnstileToken = (siteKey && window.turnstile && turnstileWidgetId !== null)
        ? (window.turnstile.getResponse(turnstileWidgetId) || '')
        : String(fd.get('cf-turnstile-response') || '').trim();

      const webhook = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.contactWebhook || '').trim();
      const submitBtn = form.querySelector('button[type="submit"]');
      const origLabel = submitBtn ? submitBtn.textContent : '';

      // Instant client-side validation BEFORE running any sending animation
      if (!name || name.length < 2) {
        showFormError('Name is required', 'Please enter your name (at least 2 characters).');
        return;
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFormError('Invalid email address', 'Please enter a valid email address so I can reply.');
        return;
      }
      if (!phone || phone.length < 7) {
        showFormError('Phone / WhatsApp required', 'Please enter a valid phone or WhatsApp number (at least 7 digits).');
        return;
      }
      if (!msg || msg.length < 5) {
        showFormError('Message is too short', 'Please write at least 5 characters explaining your project or inquiry.');
        return;
      }
      if (siteKey && !turnstileToken) {
        showFormError('Verification required', 'Please complete the human verification check before sending.');
        return;
      }

      const fallbackBody = [
        `Name: ${name}`,
        `Reply-To: ${email}`,
        phone ? `Phone/WhatsApp: ${phone}` : '',
        budget ? `Budget: ${budget}` : '',
        timeline ? `Timeline: ${timeline}` : '',
        `Topic: ${subject}`,
        '',
        msg
      ].filter((line, idx) => line || idx === 6).join('\n');

      if (webhook && window.location.protocol !== 'file:') {
        try {
          if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Sending...'; }
          form.classList.remove('is-sent');
          form.classList.add('is-packing');
          if (dTitle) dTitle.textContent = 'Sending your message...';
          if (dSub) dSub.textContent = `Packing inquiry for ${subject}`;

          const minAnimDelay = new Promise((resolve) => setTimeout(resolve, 1050));
          const fetchPromise = fetch(webhook, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify({
              name,
              email,
              phone,
              budget,
              timeline,
              subject,
              message: msg,
              website,
              turnstileToken,
              source: window.location.pathname || window.location.href,
              meta: getSessionMeta()
            })
          });

          const [res] = await Promise.all([fetchPromise, minAnimDelay]);
          const data = await res.json().catch(() => ({}));
          if (!res.ok || data.ok === false) {
            showFormError(
              res.status >= 500 ? 'Server error while sending' : 'Could not send message',
              data.error || `Request failed (status ${res.status}). Please review your inputs and try again.`
            );
            resetTurnstile();
            return;
          }
          form.classList.remove('is-packing');
          form.classList.add('is-sent');
          if (dTitle) dTitle.textContent = 'Message sent!';
          if (dSub) dSub.textContent = 'I received your message and will contact you very soon.';
          showToast('Message received! I will get back to you very soon.');
          form.reset();
          resetTurnstile();
        } catch (err) {
          showFormError(
            'Connection error',
            'Could not reach the server. Please check your internet connection or try again — opening your email app as backup.'
          );
          setTimeout(() => { window.location.href = `mailto:md.rifat@myself.com?subject=${encodeURIComponent('[' + subject + '] from ' + name)}&body=${encodeURIComponent(fallbackBody)}`; }, 800);
        } finally {
          if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = origLabel; }
        }
        return;
      }

      form.classList.add('is-packing');
      if (dTitle) dTitle.textContent = 'Packing your letter...';
      if (dSub) dSub.textContent = 'Opening email client in a moment';
      setTimeout(() => {
        window.location.href = `mailto:md.rifat@myself.com?subject=${encodeURIComponent('[' + subject + '] from ' + name)}&body=${encodeURIComponent(fallbackBody)}`;
        form.classList.remove('is-packing');
        form.reset();
      }, 900);
    });
  }

  function initSessionTelemetry() {
    const KEY = 'omar_session_meta';
    const read = () => {
      try {
        const s = JSON.parse(sessionStorage.getItem(KEY) || '{}');
        return {
          startedAt: Number(s.startedAt || Date.now()),
          pages: Array.isArray(s.pages) ? s.pages : [],
          pageDwell: (s.pageDwell && typeof s.pageDwell === 'object') ? s.pageDwell : {},
          sections: Array.isArray(s.sections) ? s.sections : [],
          interactions: Array.isArray(s.interactions) ? s.interactions : []
        };
      } catch (e) {
        return { startedAt: Date.now(), pages: [], pageDwell: {}, sections: [], interactions: [] };
      }
    };
    const save = (s) => {
      try { sessionStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* ignore */ }
    };
    const pushUnique = (arr, val, max) => {
      const v = String(val || '').trim();
      if (!v) return;
      if (!arr.includes(v)) {
        arr.push(v);
        if (arr.length > max) arr.shift();
      }
    };

    const pageName = (window.location.pathname || '/').split('/').pop() || 'home';
    const st = read();
    pushUnique(st.pages, pageName, 12);
    if (typeof st.pageDwell[pageName] !== 'number') st.pageDwell[pageName] = 0;
    save(st);

    let activeStart = document.hidden ? 0 : Date.now();
    const flushDwell = () => {
      if (!activeStart) return;
      const delta = Math.max(0, (Date.now() - activeStart) / 1000);
      activeStart = document.hidden ? 0 : Date.now();
      if (delta < 0.2) return;
      const cur = read();
      cur.pageDwell[pageName] = Number(((cur.pageDwell[pageName] || 0) + delta).toFixed(1));
      save(cur);
    };
    window.__omarFlushPageDwell = flushDwell;

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        flushDwell();
        activeStart = 0;
      } else {
        activeStart = Date.now();
      }
    });
    window.addEventListener('pagehide', flushDwell);
    window.addEventListener('beforeunload', flushDwell);

    if ('IntersectionObserver' in window) {
      const secObs = new IntersectionObserver((entries) => {
        let changed = false;
        const cur = read();
        entries.forEach((en) => {
          if (en.isIntersecting && en.target.id) {
            const before = cur.sections.length;
            pushUnique(cur.sections, '#' + en.target.id, 14);
            if (cur.sections.length !== before) changed = true;
          }
        });
        if (changed) save(cur);
      }, { threshold: 0.35 });
      document.querySelectorAll('section[id]').forEach((sec) => secObs.observe(sec));
    }

    document.addEventListener('click', (e) => {
      const el = e.target.closest('a[href], button[data-work-filter], button[data-bot-filter], button[data-tool-filter], .case-study-btn, .globe-pill');
      if (!el) return;
      const label = (el.dataset.caseStudy || el.textContent || el.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 40);
      if (!label) return;
      const cur = read();
      pushUnique(cur.interactions, label, 12);
      save(cur);
    }, { passive: true });
  }

  function formatRelativeTime(iso) {
    if (!iso) return '—';
    const diffMs = Date.now() - new Date(iso).getTime();
    if (!Number.isFinite(diffMs) || diffMs < 0) return 'just now';
    const mins = Math.floor(diffMs / 60000);
    if (mins < 60) return `${Math.max(1, mins)}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    if (days < 30) return `${days}d ago`;
    const months = Math.floor(days / 30);
    return `${months}mo ago`;
  }

  async function initGitHubLive() {
    const strip = document.getElementById('github-live-strip');
    if (!strip || window.location.protocol === 'file:') return;
    const endpoint = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.githubStatusApi || '/api/github').trim();
    try {
      const res = await fetch(endpoint, { headers: { 'Accept': 'application/json' } });
      if (!res.ok) return;
      const data = await res.json().catch(() => null);
      if (!data || !data.ok || !data.stats) return;

      const userEl = document.getElementById('gh-live-user');
      if (userEl) {
        userEl.textContent = `@${data.username} ↗`;
        if (data.profileUrl) userEl.href = data.profileUrl;
      }
      const reposEl = document.getElementById('gh-stat-repos');
      const starsEl = document.getElementById('gh-stat-stars');
      const followersEl = document.getElementById('gh-stat-followers');
      const pushEl = document.getElementById('gh-stat-push');
      if (reposEl) reposEl.textContent = String(data.stats.publicRepos ?? '—');
      if (starsEl) starsEl.textContent = String(data.stats.totalStars ?? '—');
      if (followersEl) followersEl.textContent = String(data.stats.followers ?? '—');
      if (pushEl) pushEl.textContent = formatRelativeTime(data.stats.lastPushAt);

      const chips = document.getElementById('gh-repo-chips');
      if (chips && Array.isArray(data.repos) && data.repos.length) {
        chips.innerHTML = '';
        data.repos.slice(0, 5).forEach((r) => {
          const a = document.createElement('a');
          a.className = 'gh-repo-chip';
          a.href = r.url;
          a.target = '_blank';
          a.rel = 'noopener';
          const nameSpan = document.createElement('span');
          nameSpan.textContent = r.name;
          const langEm = document.createElement('em');
          langEm.textContent = r.language || 'Code';
          a.appendChild(nameSpan);
          a.appendChild(langEm);
          chips.appendChild(a);
        });
      }
      strip.hidden = false;
    } catch (e) {
      // Fail silently when offline or before Vercel deploy
    }
  }

  function initSubPages() {
    const data = window.PORTFOLIO_DATA;
    if (!data) return;

    const extAttr = (url) => (url && /^https?:\/\//.test(String(url).trim()) ? ' target="_blank" rel="noopener"' : '');
    const sourceBtn = (codeUrl) => {
      const hasRepo = codeUrl && String(codeUrl).trim() && String(codeUrl).trim() !== '#';
      const href = hasRepo ? String(codeUrl).trim() : 'contact.html';
      const label = hasRepo ? 'View Source' : 'Request Source';
      return `<a href="${href}"${extAttr(href)} class="cs-trigger-btn">${label}</a>`;
    };

    const toolsGrid = document.getElementById('tools-grid') || document.querySelector('.tools-grid');
    if (toolsGrid && data.tools) {
      const renderTools = (filter = 'all', q = '') => {
        toolsGrid.innerHTML = data.tools.filter((t) => (filter === 'all' || (filter === 'custom' ? t.isCustom : t.catKey === filter)) && (!q || t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)))
          .map((t) => `<article class="tool-card"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><div class="card-icon">${t.icon}</div><span class="status-chip">${t.statusLabel}</span></div><h3 style="font-family:var(--fdisplay);font-size:1.18rem">${t.title}</h3><p class="p-text">${t.description}</p><div class="card-tags">${(t.techStack || []).map((s) => `<span>${s}</span>`).join('')}</div><div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:auto"><a href="${t.openUrl}"${extAttr(t.openUrl)} class="card-link">${t.btnText}</a>${sourceBtn(t.codeUrl)}</div></article>`).join('');
      };
      renderTools();
      document.querySelectorAll('[data-tool-filter]').forEach((btn) => btn.addEventListener('click', () => { document.querySelectorAll('[data-tool-filter]').forEach((b) => b.classList.remove('active')); btn.classList.add('active'); renderTools(btn.dataset.toolFilter, (document.getElementById('tool-search')?.value || '').trim().toLowerCase()); }));
      document.getElementById('tool-search')?.addEventListener('input', (e) => renderTools(document.querySelector('[data-tool-filter].active')?.dataset.toolFilter || 'all', e.target.value.trim().toLowerCase()));
    }

    const projectsGrid = document.getElementById('projects-container');
    if (projectsGrid && data.projects) {
      const renderProjects = (filter = 'all', q = '') => {
        projectsGrid.innerHTML = data.projects.filter((p) => (filter === 'all' || p.catKey === filter) && (!q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)))
          .map((p) => `<article class="proj-card"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><div class="card-icon">${p.icon}</div><span class="status-chip">${p.badge || p.category}</span></div><h3 style="font-family:var(--fdisplay);font-size:1.22rem">${p.title}</h3><p class="p-text">${p.description}</p><div class="card-tags">${(p.tags || []).map((s) => `<span>${s}</span>`).join('')}</div><div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:auto"><button type="button" class="cs-trigger-btn" data-case-study="${p.id}">Case Study</button><a href="${p.liveUrl || '#'}"${extAttr(p.liveUrl)} class="card-link">Open Project &rarr;</a></div></article>`).join('');
      };
      renderProjects();
      document.querySelectorAll('[data-proj-filter]').forEach((btn) => btn.addEventListener('click', () => { document.querySelectorAll('[data-proj-filter]').forEach((b) => b.classList.remove('active')); btn.classList.add('active'); renderProjects(btn.dataset.projFilter, (document.getElementById('proj-search')?.value || '').trim().toLowerCase()); }));
      document.getElementById('proj-search')?.addEventListener('input', (e) => renderProjects(document.querySelector('[data-proj-filter].active')?.dataset.projFilter || 'all', e.target.value.trim().toLowerCase()));
    }

    const botsGrid = document.getElementById('bots-container') || document.getElementById('bots-grid');
    if (botsGrid && data.bots) {
      const renderBots = (filter = 'all', q = '') => {
        botsGrid.innerHTML = data.bots.filter((b) => (filter === 'all' || b.catKey === filter) && (!q || b.name.toLowerCase().includes(q) || b.description.toLowerCase().includes(q)))
          .map((b) => `<article class="bot-card"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><div class="card-icon">${b.icon}</div><span class="bot-status ${b.statusClass || 'active'}">${b.statusText}</span></div><h3 style="font-family:var(--fdisplay);font-size:1.18rem">${b.name}</h3><p class="p-text">${b.description}</p><div class="card-tags">${(b.tech || []).map((s) => `<span>${s}</span>`).join('')}</div><div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:auto"><a href="${b.demoUrl}"${extAttr(b.demoUrl)} class="card-link">Open Bot &rarr;</a>${sourceBtn(b.codeUrl)}</div></article>`).join('');
      };
      renderBots();
      document.querySelectorAll('[data-bot-filter]').forEach((btn) => btn.addEventListener('click', () => { document.querySelectorAll('[data-bot-filter]').forEach((b) => b.classList.remove('active')); btn.classList.add('active'); renderBots(btn.dataset.botFilter, (document.getElementById('bot-search')?.value || '').trim().toLowerCase()); }));
      document.getElementById('bot-search')?.addEventListener('input', (e) => renderBots(document.querySelector('[data-bot-filter].active')?.dataset.botFilter || 'all', e.target.value.trim().toLowerCase()));
    }
  }

  /* ?? 8. Gentle Clamped 3D Hero Parallax (Wordmark + Portrait) ? */
  function initHero3DParallax() {
    const hero = document.getElementById('hero-section');
    const wordmarkWrap = document.querySelector('.hero-wordmark-wrap');
    const portrait = document.getElementById('hero-portrait-img');
    if (!hero || (!wordmarkWrap && !portrait)) return;
    if (!window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = null;
    const apply = () => {
      rafId = null;
      if (state.motionPaused) return;
      const mx = Math.max(-1, Math.min(1, state.targetMouseX));
      const my = Math.max(-1, Math.min(1, state.targetMouseY));
      if (wordmarkWrap) {
        const wx = (-mx * 5).toFixed(2);
        const wy = (-my * 3).toFixed(2);
        const wrx = (my * 1.6).toFixed(2);
        const wry = (-mx * 1.6).toFixed(2);
        wordmarkWrap.style.transform = `translate3d(${wx}px, ${wy}px, 0) rotateX(${wrx}deg) rotateY(${wry}deg)`;
      }
      if (portrait) {
        const px = (mx * 4).toFixed(2);
        const py = (my * 2).toFixed(2);
        const prx = (-my * 0.9).toFixed(2);
        const pry = (mx * 1.2).toFixed(2);
        portrait.style.transform = `translate3d(${px}px, ${py}px, 0) rotateX(${prx}deg) rotateY(${pry}deg)`;
      }
    };

    hero.addEventListener('pointermove', () => {
      if (!rafId) rafId = requestAnimationFrame(apply);
    }, { passive: true });
    hero.addEventListener('pointerleave', () => {
      if (wordmarkWrap) wordmarkWrap.style.transform = '';
      if (portrait) portrait.style.transform = '';
    });
  }

  /* ?? 9. Interactive Project Case Study Modal ??????????????? */
  function initCaseStudyModal() {
    const projects = window.PORTFOLIO_DATA?.projects || [];
    if (!projects.length) return;

    let overlay = document.getElementById('cs-modal-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'cs-modal-overlay';
      overlay.className = 'cs-modal-overlay';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.innerHTML = `<div class="cs-modal" id="cs-modal-body"></div>`;
      document.body.appendChild(overlay);
    }
    const body = document.getElementById('cs-modal-body');

    const close = () => {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    };

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay || e.target.closest('#cs-close-btn')) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('open')) close();
    });

    const openCaseStudy = (p) => {
      if (!p) return;
      const feats = (p.features || []).map((f) => `<li>${f}</li>`).join('');
      const tags = (p.tags || []).map((t) => `<span>${t}</span>`).join('');
      const hasLive = p.liveUrl && p.liveUrl !== '#';
      const hasCode = p.codeUrl && p.codeUrl !== '#';

      body.innerHTML = `
        <button type="button" class="cs-modal-close" id="cs-close-btn" aria-label="Close case study">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
        <span class="proof-badge">${p.category} &middot; Case Study</span>
        <h2>${p.title}</h2>
        <p class="cs-desc">${p.description}</p>
        <div class="cs-preview">
          ${p.screenshot ? `<img src="${p.screenshot}" alt="${p.title} screenshot" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.classList.add('visible');">` : ''}
          <div class="cs-preview-fallback${p.screenshot ? '' : ' visible'}">
            <strong>${p.title}</strong>
            <span>Preview slot ready · ${p.screenshot || 'Add screenshot in assets/images/projects/'}</span>
          </div>
        </div>
        <div class="cs-grid">
          <div class="cs-box"><small>Challenge</small><p>${p.challenges || 'Balancing speed, usability, and clean architecture.'}</p></div>
          <div class="cs-box"><small>Solution</small><p>${p.solutions || 'Engineered a modular, responsive solution tailored to real workflows.'}</p></div>
        </div>
        ${feats ? `<small style="font-family:var(--fmono);font-size:0.68rem;color:var(--champagne);text-transform:uppercase;letter-spacing:0.08em">Key Features</small><ul class="cs-features">${feats}</ul>` : ''}
        <div class="card-tags">${tags}</div>
        <div class="cs-actions">
          ${hasLive ? `<a href="${p.liveUrl}" class="pill-cta">Open Project &rarr;</a>` : ''}
          ${hasCode ? `<a href="${p.codeUrl}" target="_blank" rel="noopener" class="btn-outline">View GitHub</a>` : ''}
          <button type="button" class="btn-outline" id="cs-copy-link-btn">Copy Share Link</button>
        </div>
      `;
      const copyBtn = body.querySelector('#cs-copy-link-btn');
      if (copyBtn) {
        copyBtn.addEventListener('click', () => {
          const shareUrl = `${window.location.origin}${window.location.pathname}?project=${encodeURIComponent(p.id)}`;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(shareUrl).then(() => showToast('Project share link copied!')).catch(() => showToast(shareUrl));
          } else {
            showToast(shareUrl);
          }
        });
      }
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    };

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-case-study]');
      if (!btn) return;
      const p = projects.find((x) => x.id === btn.dataset.caseStudy);
      if (p) openCaseStudy(p);
    });

    try {
      const params = new URLSearchParams(window.location.search);
      const deepId = params.get('project');
      if (deepId) {
        const match = projects.find((x) => x.id === deepId);
        if (match) setTimeout(() => openCaseStudy(match), 180);
      }
    } catch (e) { /* ignore */ }
  }

  /* ── Global Command Palette (Ctrl + K / Cmd + K) ── */
  function initCommandPalette() {
    let overlay = document.getElementById('cmdk-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'cmdk-overlay';
      overlay.className = 'cmdk-overlay';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-label', 'Command palette');
      overlay.innerHTML = `
        <div class="cmdk-modal">
          <div class="cmdk-head">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="text" class="cmdk-input" id="cmdk-input" placeholder="Search pages, projects, bots, or actions..." autocomplete="off" />
            <span class="cmdk-esc">ESC</span>
          </div>
          <div class="cmdk-list" id="cmdk-list"></div>
          <div class="cmdk-foot">
            <span>↑↓ Navigate &nbsp;·&nbsp; Enter Open</span>
            <span>Ctrl + K</span>
          </div>
        </div>
      `;
      document.body.appendChild(overlay);
    }

    const input = overlay.querySelector('#cmdk-input');
    const list = overlay.querySelector('#cmdk-list');
    let activeIdx = 0;
    let filtered = [];

    const setThemeAttr = (attr, val, key) => {
      document.documentElement.setAttribute(attr, val);
      try { localStorage.setItem(key, val); } catch (e) { /* ignore */ }
    };

    const buildItems = () => {
      const data = window.PORTFOLIO_DATA || {};
      const items = [
        { label: 'Home', meta: 'Page', run: () => { window.location.href = 'index.html'; } },
        { label: 'About Me', meta: 'Page', run: () => { window.location.href = 'about.html'; } },
        { label: 'Projects Showcase', meta: 'Page', run: () => { window.location.href = 'projects.html'; } },
        { label: 'Bots & GitHub Live', meta: 'Page', run: () => { window.location.href = 'bots.html'; } },
        { label: 'Business Ventures', meta: 'Page', run: () => { window.location.href = 'business.html'; } },
        { label: 'Resume / CV', meta: 'Page', run: () => { window.location.href = 'resume.html'; } },
        { label: 'Contact & Inquiry', meta: 'Page', run: () => { window.location.href = 'contact.html'; } },
        {
          label: 'Toggle Light / Dark Mode',
          meta: 'Action',
          run: () => {
            const cur = document.documentElement.getAttribute('data-mode') === 'light' ? 'dark' : 'light';
            setThemeAttr('data-mode', cur, 'omar_mode');
            showToast(`Switched to ${cur} mode`);
          }
        },
        { label: 'Accent: Sapphire', meta: 'Theme', run: () => { setThemeAttr('data-accent', 'sapphire', 'omar_accent'); showToast('Accent: Sapphire'); } },
        { label: 'Accent: Sage Lime', meta: 'Theme', run: () => { setThemeAttr('data-accent', 'lime', 'omar_accent'); showToast('Accent: Sage Lime'); } },
        { label: 'Accent: Violet', meta: 'Theme', run: () => { setThemeAttr('data-accent', 'violet', 'omar_accent'); showToast('Accent: Violet'); } },
        { label: 'Accent: Emerald', meta: 'Theme', run: () => { setThemeAttr('data-accent', 'emerald', 'omar_accent'); showToast('Accent: Emerald'); } },
        { label: 'Accent: Coral', meta: 'Theme', run: () => { setThemeAttr('data-accent', 'coral', 'omar_accent'); showToast('Accent: Coral'); } },
        {
          label: 'Toggle Soft / Sharp Corners',
          meta: 'Theme',
          run: () => {
            const cur = document.documentElement.getAttribute('data-radius') === 'sharp' ? 'soft' : 'sharp';
            setThemeAttr('data-radius', cur, 'omar_radius');
            showToast(`Corners: ${cur}`);
          }
        },
        {
          label: 'Copy Email (md.rifat@myself.com)',
          meta: 'Action',
          run: () => {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText('md.rifat@myself.com').then(() => showToast('Email copied!')).catch(() => showToast('md.rifat@myself.com'));
            } else {
              showToast('md.rifat@myself.com');
            }
          }
        }
      ];

      (data.projects || []).forEach((p) => {
        const deepUrl = `projects.html?project=${encodeURIComponent(p.id)}`;
        items.push({
          label: p.title,
          meta: 'Project',
          keywords: [p.id, deepUrl, p.category, p.badge, p.liveUrl, ...(p.tags || [])].filter(Boolean).join(' ').toLowerCase(),
          run: () => { window.location.href = deepUrl; }
        });
      });
      (data.bots || []).forEach((b) => {
        items.push({
          label: b.name,
          meta: 'Bot',
          keywords: [b.id, b.category, b.demoUrl, b.telegramUrl, ...(b.tech || [])].filter(Boolean).join(' ').toLowerCase(),
          run: () => { window.location.href = b.demoUrl && b.demoUrl !== '#' ? b.demoUrl : 'bots.html'; }
        });
      });
      (data.tools || []).forEach((t) => {
        items.push({
          label: t.title,
          meta: 'Tool',
          keywords: [t.id, t.category, t.openUrl, ...(t.techStack || [])].filter(Boolean).join(' ').toLowerCase(),
          run: () => { window.location.href = t.openUrl && t.openUrl !== '#' ? t.openUrl : 'projects.html'; }
        });
      });
      return items;
    };

    const allItems = buildItems();

    const renderList = (q = '') => {
      const term = q.trim().toLowerCase();
      filtered = term
        ? allItems.filter((it) => {
            const hay = `${it.label} ${it.meta} ${it.keywords || ''}`.toLowerCase();
            return hay.includes(term);
          })
        : allItems;
      if (activeIdx >= filtered.length) activeIdx = 0;

      if (!filtered.length) {
        list.innerHTML = '<div class="cmdk-empty">No matching commands found.</div>';
        return;
      }

      list.innerHTML = '';
      filtered.slice(0, 18).forEach((it, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cmdk-item' + (idx === activeIdx ? ' is-active' : '');
        const st = document.createElement('strong');
        st.textContent = it.label;
        const sp = document.createElement('span');
        sp.textContent = it.meta;
        btn.appendChild(st);
        btn.appendChild(sp);
        btn.addEventListener('mouseenter', () => {
          activeIdx = idx;
          list.querySelectorAll('.cmdk-item').forEach((el, i) => el.classList.toggle('is-active', i === activeIdx));
        });
        btn.addEventListener('click', () => {
          close();
          it.run();
        });
        list.appendChild(btn);
      });
    };

    const open = () => {
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      input.value = '';
      activeIdx = 0;
      renderList('');
      setTimeout(() => input.focus(), 40);
    };
    const close = () => {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    };

    input.addEventListener('input', () => {
      activeIdx = 0;
      renderList(input.value);
    });
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) close();
    });
    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-open-cmdk]')) open();
    });
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (overlay.classList.contains('open')) close();
        else open();
        return;
      }
      if (!overlay.classList.contains('open')) return;
      const visibleCount = Math.min(filtered.length, 18);
      if (e.key === 'Escape') {
        close();
      } else if (e.key === 'ArrowDown' && visibleCount > 0) {
        e.preventDefault();
        activeIdx = (activeIdx + 1) % visibleCount;
        list.querySelectorAll('.cmdk-item').forEach((el, i) => el.classList.toggle('is-active', i === activeIdx));
      } else if (e.key === 'ArrowUp' && visibleCount > 0) {
        e.preventDefault();
        activeIdx = (activeIdx - 1 + visibleCount) % visibleCount;
        list.querySelectorAll('.cmdk-item').forEach((el, i) => el.classList.toggle('is-active', i === activeIdx));
      } else if (e.key === 'Enter' && visibleCount > 0) {
        e.preventDefault();
        const chosen = filtered[activeIdx];
        close();
        if (chosen) chosen.run();
      }
    });
  }

  /* ?? 10. Data-Driven Business Page Renderer ???????????????? */
  function initBusinessPage() {
    const grid = document.getElementById('business-grid');
    const items = window.PORTFOLIO_DATA?.businesses || [];
    if (!grid || !items.length) return;

    grid.innerHTML = items.map((b) => {
      const isExt = b.contactUrl && /^https?:\/\//.test(b.contactUrl);
      const isMail = b.contactUrl && b.contactUrl.startsWith('mailto:');
      const ctaLabel = isExt ? `Visit ${b.name} &rarr;` : (isMail ? `Work With ${b.name} &rarr;` : 'Partner With Us &rarr;');
      const targetAttr = isExt ? ' target="_blank" rel="noopener"' : '';
      const badgeHtml = b.isElite
        ? `<div class="elite-badge">${b.status}</div>`
        : `<span class="bot-status ${b.statusClass || 'active'}">${b.status}</span>`;

      return `
        <div class="biz-card${b.isElite ? ' elite-card' : ''} glass-card" data-expandable>
          ${badgeHtml}
          <div class="blog">${b.icon}</div>
          <div class="biz-category">${b.category}</div>
          <h2 class="biz-title">${b.name}</h2>
          <p class="p-text">${b.overview}</p>
          <div class="biz-stats">
            ${(b.stats || []).map((s) => `<div class="stat-item"><span class="stat-val">${s.val}</span><span class="stat-lbl">${s.label}</span></div>`).join('')}
          </div>
          <div class="biz-detail">
            <div class="stag" style="margin-bottom:6px">Focus &amp; Services</div>
            <div class="biz-services">
              ${(b.services || []).map((sv) => `<span class="biz-service-tag">${sv}</span>`).join('')}
            </div>
            <a href="${b.contactUrl || 'contact.html'}"${targetAttr} class="btnP" style="margin-top:10px">${ctaLabel}</a>
          </div>
        </div>
      `;
    }).join('');
  }


  /* ?? v8.2 KINETIC BIDIRECTIONAL SCROLL CHOREOGRAPHY ???????? */
  function initScrollChoreography() {
    // Respect in-page #motion-toggle button (always run scroll FX by default)

    // Remove legacy top #scroll-progress bar if present (using custom right-side scrollbar)
    const legacyBar = document.getElementById('scroll-progress');
    if (legacyBar) legacyBar.remove();

    // 2. Varied animation pools so sections & sibling cards each feel unique
    const sectionPresets = [
      'blur-lift',
      'rise-tilt',
      'curtain-wipe',
      'slide-left',
      'zoom-pop',
      'slide-right'
    ];
    const cardPresets = [
      'flip-up',
      'slide-left',
      'zoom-pop',
      'slide-right',
      'swing-in',
      'rise-tilt',
      'blur-lift'
    ];

    const targets = [];
    const seen = new Set();

    function register(el, preset, delayMs) {
      if (!el || seen.has(el)) return;
      // Never hide or animate hero content or modals/header/drawer
      if (el.closest('.hero') || el.closest('.site-header') || el.closest('.mmenu') || el.closest('.cs-modal-overlay')) return;
      // Never apply transform directly onto sticky .work-card (would break stacking)
      if (el.classList.contains('work-card')) return;
      seen.add(el);
      el.setAttribute('data-sr', preset);
      el.style.setProperty('--sr-delay', `${Math.min(delayMs, 320)}ms`);
      targets.push(el);
    }

    // Section headers / kickers / main intros get alternating distinct presets
    const sectionHeads = document.querySelectorAll(
      'main > section:not(.hero) .section-kicker, ' +
      'main > section:not(.hero) .section-title, ' +
      'main > section:not(.hero) .section-sub, ' +
      'main > section:not(.hero) .manifesto-text, ' +
      'main > section:not(.hero) .wave-copy, ' +
      'main > section:not(.hero) .term-window, ' +
      'main > section:not(.hero) .contact-grid > *, ' +
      '.page-hero .ctr > *, .phero .ctr > *, .page-head > *, ' +
      'footer.site-footer .footer-grid > *'
    );
    sectionHeads.forEach((el, idx) => {
      register(el, sectionPresets[idx % sectionPresets.length], (idx % 3) * 65);
    });

    // Cards inside grids: each sibling cycles through a DIFFERENT animation preset!
    const cardContainers = document.querySelectorAll(
      '.stats-strip, .cap-grid, .process-grid, .proof-grid, ' +
      '.ventures-grid, .biz-grid, .proj-grid, .bots-grid, ' +
      '.info-grid, .tools-grid, .timeline, .edu-grid, .skills-grid, ' +
      '.contact-cards, .contact-channels, .social-grid, .faq-list, .links-grid, .projects-grid, .digital-grid, .avail-grid, .agrid, .contact-rows, .social-row'
    );
    cardContainers.forEach((container, cIdx) => {
      const children = Array.from(container.children);
      children.forEach((card, i) => {
        const preset = cardPresets[(cIdx * 2 + i) % cardPresets.length];
        register(card, preset, (i % 6) * 55);
      });
    });

    // Individual fallback cards not inside the containers above
    const standaloneCards = document.querySelectorAll(
      '.cap-card, .process-card, .proof-card, .biz-card, .venture-card, ' +
      '.glass-card, .stat-item, .proj-card, .bot-card, .tool-card, ' +
      '.edu-card, .timeline-item, .bcard, .pcard, .tcard, .info-card, ' +
      '.contact-card, .social-card, .map-card, .faq-item, .about-card, .story-card, .avail-card, .icard, .crow'
    );
    standaloneCards.forEach((card, idx) => {
      register(card, cardPresets[(idx + 3) % cardPresets.length], (idx % 4) * 60);
    });

    // Subtle entrance on sticky work-card inner content only (keeps sticky intact)
    document.querySelectorAll('.work-card .work-copy, .work-card .work-visual').forEach((el, idx) => {
      register(el, idx % 2 === 0 ? 'slide-left' : 'slide-right', (idx % 2) * 85);
    });

    if (!targets.length) return;

    let ticking = false;
    function updateScrollStates() {
      ticking = false;
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docH = Math.max(1, document.documentElement.scrollHeight - vh);

      // Scrollbar handled natively via custom right-side CSS scrollbar

      // If motion is paused by user toggle, keep everything crisp & visible
      if (state.motionPaused) {
        for (let i = 0; i < targets.length; i++) {
          targets[i].setAttribute('data-sr-state', 'in');
        }
        return;
      }

      // Bidirectional state detection: below -> in -> above
      const enterBottom = vh * 0.88;
      const exitTop = vh * 0.12;

      for (let i = 0; i < targets.length; i++) {
        const el = targets[i];
        const rect = el.getBoundingClientRect();
        const nextState = rect.top > enterBottom ? 'below' : (rect.bottom < exitTop ? 'above' : 'in');
        if (el.getAttribute('data-sr-state') !== nextState) {
          el.setAttribute('data-sr-state', nextState);
        }
      }
    }

    function requestUpdate() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScrollStates);
      }
    }

    // Run once on load so visible elements appear immediately
    updateScrollStates();

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });

    // Re-sync immediately when motion toggle button is clicked
    const motionBtn = document.getElementById('motion-toggle');
    if (motionBtn) {
      motionBtn.addEventListener('click', () => {
        window.requestAnimationFrame(updateScrollStates);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const safeInit = (fn, name) => {
      try { fn(); } catch (err) { console.warn('[Portfolio init]', name, err); }
    };
    safeInit(initMouseTracker, 'initMouseTracker');
    safeInit(initHeader, 'initHeader');
    safeInit(initLiveClock, 'initLiveClock');
    safeInit(initDynamicStats, 'initDynamicStats');
    safeInit(initHeroSwirl, 'initHeroSwirl');
    safeInit(initManifestoReveal, 'initManifestoReveal');
    safeInit(initThreeProofCard, 'initThreeProofCard');
    safeInit(initDinoGame, 'initDinoGame');
    safeInit(initCodePreviewToggle, 'initCodePreviewToggle');
    safeInit(initUxThemeLab, 'initUxThemeLab');
    safeInit(initMiniChat, 'initMiniChat');
    safeInit(initWorkShowcase, 'initWorkShowcase');
    safeInit(initCodeWave, 'initCodeWave');
    safeInit(initTerminal, 'initTerminal');
    safeInit(initParticleGlobe, 'initParticleGlobe');
    safeInit(initHomeVentures, 'initHomeVentures');
    safeInit(initCardGlow, 'initCardGlow');
    safeInit(initContact, 'initContact');
    safeInit(initSubPages, 'initSubPages');
    safeInit(initHero3DParallax, 'initHero3DParallax');
    safeInit(initCaseStudyModal, 'initCaseStudyModal');
    safeInit(initCommandPalette, 'initCommandPalette');
    safeInit(initBusinessPage, 'initBusinessPage');
    safeInit(initScrollChoreography, 'initScrollChoreography');
    safeInit(initGitHubLive, 'initGitHubLive');
    safeInit(initSessionTelemetry, 'initSessionTelemetry');
  });
})();
