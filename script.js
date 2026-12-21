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
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 2600);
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
    let w = 0, h = 0, dpr = 1, t = 0;
    const rings = [];

    for (let i = 0; i < 820; i++) {
      const ring = i % 5;
      rings.push({
        angle: Math.random() * Math.PI * 2,
        rNorm: 0.18 + ring * 0.095 + (Math.random() - 0.5) * 0.032,
        speed: (0.0005 + (5 - ring) * 0.00018) * (ring % 2 === 0 ? 1 : -0.7),
        size: 0.9 + Math.random() * 1.9,
        alpha: 0.22 + Math.random() * 0.65,
        hue: Math.random() > 0.28 ? '125, 211, 252' : '226, 232, 176'
      });
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.offsetWidth || window.innerWidth;
      h = canvas.offsetHeight || window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw() {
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
        ctx.fillStyle = `rgba(${p.hue}, ${(p.alpha * (0.28 + fade * 0.72)).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      orbitCards.forEach((card, idx) => {
        const depth = Number(card.dataset.depth || 16);
        const dir = idx % 2 === 0 ? 1 : -1;
        const tx = state.mouseX * depth * dir;
        const ty = state.mouseY * (depth * 0.65) * dir + Math.sin(t * 0.025 + idx) * 6;
        const rot = (idx % 2 === 0 ? -4 : 4) + state.mouseX * 3;
        card.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg)`;
      });
      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    draw();
  }

  /* ── 2. Word-by-Word Scroll Reveal Manifesto ─────────────── */
  function initManifestoReveal() {
    const el = document.getElementById('manifesto-text');
    if (!el) return;
    const raw = el.textContent.trim().split(/\s+/);
    const accents = new Set(['prove', 'live', 'clean', 'responsive', 'AI', 'automation', 'usable', 'software.']);
    el.innerHTML = raw.map((w) => `<span class="word${accents.has(w) ? ' accent' : ''}">${w}</span>`).join(' ');
    const words = Array.from(el.querySelectorAll('.word'));
    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const p = Math.max(0, Math.min(1, (vh * 0.85 - rect.top) / (vh * 0.58 + rect.height * 0.5)));
      const lit = Math.floor(p * words.length);
      words.forEach((w, idx) => w.classList.toggle('lit', idx < lit));
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ── 3A. Interactive 3D Wireframe Card ───────────────────── */
  function initThreeProofCard() {
    const stage = document.getElementById('three-proof-stage');
    if (!stage) return;
    let dragging = false, lastX = 0, lastY = 0;
    let rotX = 0.45, rotY = 0.65, velX = 0.004, velY = 0.009;

    stage.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; lastY = e.clientY; });
    window.addEventListener('pointerup', () => { dragging = false; });
    window.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      rotY += dx * 0.01; rotX += dy * 0.01;
      velY = dx * 0.0012; velX = dy * 0.0012;
    });

    const canvas = document.createElement('canvas');
    stage.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    const cubeVerts = [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
    const cubeEdges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
    const octVerts = [[0,1.25,0],[0,-1.25,0],[1.25,0,0],[-1.25,0,0],[0,0,1.25],[0,0,-1.25]];
    const octEdges = [[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,4],[4,3],[3,5],[5,2]];

    const proj = (v, rxA, ryA, w, h) => {
      const [x, y, z] = v;
      const rx = x * Math.cos(ryA) - z * Math.sin(ryA);
      const rz = x * Math.sin(ryA) + z * Math.cos(ryA);
      const ry = y * Math.cos(rxA) - rz * Math.sin(rxA);
      const pz = y * Math.sin(rxA) + rz * Math.cos(rxA) + 4.2;
      const s = Math.min(w, h) * 0.92 / pz;
      return [w / 2 + rx * s, h / 2 + ry * s];
    };

    function render() {
      const w = stage.clientWidth || 460, h = stage.clientHeight || 220;
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      if (!state.motionPaused && !dragging) {
        rotX += velX; rotY += velY;
        velX = velX * 0.985 + 0.004 * 0.015; velY = velY * 0.985 + 0.008 * 0.015;
      }
      ctx.clearRect(0, 0, w, h);
      const mx = state.mouseX * 0.25, my = state.mouseY * 0.2;
      const cp = cubeVerts.map((v) => proj(v, rotX + my, rotY + mx, w, h));
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.85)'; ctx.lineWidth = 1.6;
      cubeEdges.forEach(([a, b]) => { ctx.beginPath(); ctx.moveTo(cp[a][0], cp[a][1]); ctx.lineTo(cp[b][0], cp[b][1]); ctx.stroke(); });
      const op = octVerts.map((v) => proj(v, -rotX * 0.9 + my, -rotY * 1.15 + mx, w, h));
      ctx.strokeStyle = 'rgba(226, 232, 176, 0.78)'; ctx.lineWidth = 1.25;
      octEdges.forEach(([a, b]) => { ctx.beginPath(); ctx.moveTo(op[a][0], op[a][1]); ctx.lineTo(op[b][0], op[b][1]); ctx.stroke(); });
      ctx.fillStyle = '#e0f2fe';
      cp.forEach(([x, y]) => { ctx.beginPath(); ctx.arc(x, y, 2.6, 0, Math.PI * 2); ctx.fill(); });
      requestAnimationFrame(render);
    }
    render();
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
    let currentAccentKey = 'sapphire';

    const themes = {
      sapphire: { accent: '#38bdf8', label: 'Sapphire + Amber', site: '' },
      violet:   { accent: '#a78bfa', label: 'Violet + Ice', site: 'violet' },
      emerald:  { accent: '#34d399', label: 'Emerald + Gold', site: 'emerald' },
      sunset:   { accent: '#fb7185', label: 'Coral + Ice', site: 'sunset' }
    };

    swatches.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentAccentKey = btn.dataset.labAccent;
        const t = themes[currentAccentKey] || themes.sapphire;
        swatches.forEach((s) => s.classList.toggle('active', s === btn));
        lab.style.setProperty('--lab-accent', t.accent);
        if (syncNote) syncNote.textContent = `Active preview: ${t.label}`;
      });
    });

    modes.forEach((btn) => {
      btn.addEventListener('click', () => {
        const isDark = btn.dataset.labMode === 'dark';
        modes.forEach((m) => m.classList.toggle('active', m === btn));
        lab.style.setProperty('--lab-bg', isDark ? '#0b1322' : '#f8fafc');
        lab.style.setProperty('--lab-ink', isDark ? '#f1f5f9' : '#0f172a');
        lab.style.setProperty('--lab-muted', isDark ? '#94a3b8' : '#334155');
        lab.style.setProperty('--lab-border', isDark ? '#38bdf8' : '#0f172a');
        lab.style.setProperty('--lab-card', isDark ? '#111d33' : '#ffffff');
      });
    });

    radii.forEach((btn) => {
      btn.addEventListener('click', () => {
        const r = btn.dataset.labRadius === 'sharp' ? '4px' : '14px';
        radii.forEach((x) => x.classList.toggle('active', x === btn));
        lab.style.setProperty('--lab-radius', r);
      });
    });

    if (applyBtn) {
      applyBtn.addEventListener('click', () => {
        const t = themes[currentAccentKey] || themes.sapphire;
        if (t.site) document.documentElement.setAttribute('data-accent', t.site);
        else document.documentElement.removeAttribute('data-accent');
        showToast(`Site theme switched to ${t.label}`);
      });
    }
  }

  /* ── 3C. FULL In-Built Knowledge AI Assistant ────────────── */
  function initMiniChat() {
    const msgs = document.getElementById('chat-messages');
    const form = document.getElementById('chat-form');
    const input = document.getElementById('chat-input');
    const quick = document.getElementById('chat-quick');
    const clearBtn = document.getElementById('chat-clear-btn');
    if (!msgs || !form || !input) return;

    const data = window.PORTFOLIO_DATA || {};
    const profile = data.profile || {};

    function answerQuery(q) {
      const s = q.toLowerCase();
      if (/^(hi|hello|hey|salam|assalam|yo)/.test(s)) {
        return "Hey! I'm Omar Faruk's (Rifat Hassan) built-in assistant. Ask about his skills, projects, Telegram bots, free tools, ventures, education, or how to hire him!";
      }
      if (s.includes('who') || s.includes('name') || s.includes('about') || s.includes('rifat') || s.includes('omar') || s.includes('ke')) {
        return "Omar Faruk Miah (also known online as Rifat Hassan) is a Full-Stack Developer & AI Automation Engineer from Tongi, Gazipur, Bangladesh. He builds web apps, 3D interfaces, Telegram bots, and n8n workflows.";
      }
      if (s.includes('skill') || s.includes('stack') || s.includes('tech') || s.includes('language') || s.includes('par')) {
        const list = (data.skills || []).map((x) => x.name).join(', ');
        return `Core technical skills (${(data.skills || []).length}):\n${list}`;
      }
      if (s.includes('project') || s.includes('work') || s.includes('portfolio')) {
        const list = (data.projects || []).map((p) => `• ${p.title} (${p.category})`).join('\n');
        return `Featured projects (${(data.projects || []).length}):\n${list}\nSee more on projects.html.`;
      }
      if (s.includes('styresizer') || s.includes('photo') || s.includes('resize')) {
        return "StyResizer is a 100% private in-browser photo tool to crop, resize (px/cm/in), compress to exact KB, and export at 300 DPI. Open StyResizer.html!";
      }
      if (s.includes('tool') || s.includes('timer') || s.includes('routine')) {
        const list = (data.tools || []).map((t) => `• ${t.title} → ${t.openUrl}`).join('\n');
        return `Live tools & utilities:\n${list}`;
      }
      if (s.includes('bot') || s.includes('telegram') || s.includes('n8n') || s.includes('automat')) {
        const list = (data.bots || []).map((b) => `• ${b.name} (${b.statusText})`).join('\n');
        return `Bots & AI automation systems:\n${list}\nExplore full details on bots.html.`;
      }
      if (s.includes('business') || s.includes('venture') || s.includes('agency') || s.includes('elite') || s.includes('stymetics')) {
        const list = (data.businesses || []).map((v) => `• ${v.name} — ${v.category}`).join('\n');
        return `Active ventures & brands:\n${list}\nOpen business.html for full profiles.`;
      }
      if (s.includes('edu') || s.includes('study') || s.includes('college') || s.includes('hsc') || s.includes('dakhil')) {
        return "Education:\n• HSC — Science (Tongi Government College, Batch 2026)\n• Dakhil — Science (Tamirul Millat Kamil Madrasah, 2022–2024)";
      }
      if (s.includes('resume') || s.includes('cv') || s.includes('pdf')) {
        return "Open cv.html for his interactive dark-blue web resume — click Print / Save as PDF for a clean single-page A4 document.";
      }
      if (s.includes('time') || s.includes('clock') || s.includes('now')) {
        return `Current time in Bangladesh: ${new Date().toLocaleString('en-GB', { timeZone: 'Asia/Dhaka' })}`;
      }
      if (s.includes('hire') || s.includes('contact') || s.includes('email') || s.includes('phone') || s.includes('whatsapp') || s.includes('social') || s.includes('reach')) {
        return `Direct contact:\n• Email: ${profile.email || 'md.rifat@myself.com'}\n• WhatsApp: ${profile.phone || '+880 1814-892163'}\n• Telegram: @NotMrRifat\nOr visit contact.html!`;
      }
      return "I didn't match that exact keyword yet. Try asking about: projects, skills, bots, n8n, StyResizer, ventures, education, resume, time, or contact!";
    }

    function addBubble(text, cls) {
      const div = document.createElement('div');
      div.className = `chat-bubble ${cls}`;
      div.textContent = text;
      msgs.appendChild(div);
      msgs.scrollTop = msgs.scrollHeight;
    }

    function send(text) {
      const clean = text.trim();
      if (!clean) return;
      addBubble(clean, 'user');
      setTimeout(() => addBubble(answerQuery(clean), 'bot'), 180);
    }

    if (quick) {
      quick.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-q]');
        if (btn) send(btn.dataset.q);
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      send(input.value);
      input.value = '';
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        msgs.innerHTML = '<div class="chat-bubble bot">Chat cleared! Ask me anything about Omar Faruk (Rifat Hassan).</div>';
      });
    }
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
            <a href="${p.liveUrl && p.liveUrl !== '#' ? p.liveUrl : '#'}" class="card-link">${p.liveUrl && p.liveUrl !== '#' ? 'Explore &rarr;' : 'Coming soon'}</a>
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
    let w = 0, h = 0, dpr = 1, t = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.offsetWidth || window.innerWidth;
      h = canvas.offsetHeight || 460;
      canvas.width = w * dpr; canvas.height = h * dpr;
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
      if (!state.motionPaused) t += 0.016;
      ctx.clearRect(0, 0, w, h);
      ctx.font = '12px "Share Tech Mono", monospace';
      const isMobileWave = w < 680;
      const rows = isMobileWave ? 10 : 15;
      const surferX = (isMobileWave ? w * 0.5 : w * 0.28) + state.mouseX * (isMobileWave ? 22 : 40);
      let surferY = h * (isMobileWave ? 0.72 : 0.62), surferA = -0.2;
      for (let r = 0; r < rows; r++) {
        const baseY = isMobileWave
          ? h * 0.44 + r * (h * 0.052)
          : h * 0.14 + r * (h * 0.05);
        const line = snippets[r % snippets.length].repeat(3);
        const step = 7.6, maxCols = Math.min(Math.floor(w / step), line.length);
        ctx.fillStyle = palette[r % palette.length];
        ctx.globalAlpha = 0.24 + (r / rows) * 0.62;
        for (let c = 0; c < maxCols; c++) {
          const x = c * step;
          const wave = Math.sin(c * 0.065 + t * 1.6 + r * 0.35 + state.mouseX) * (isMobileWave ? 14 + r * 1.1 : 20 + r * 1.6) + Math.cos(c * 0.03 - t + r * 0.2) * (isMobileWave ? 8 : 12);
          const y = baseY + wave;
          ctx.fillText(line[(c + Math.floor(t * 14 + r * 7)) % line.length], x, y);
          if (r === (isMobileWave ? 6 : 10) && Math.abs(x - surferX) < step) {
            surferY = y - 18; surferA = Math.cos(c * 0.065 + t * 1.6 + r * 0.35 + state.mouseX) * 0.32;
          }
        }
      }
      ctx.globalAlpha = 1; drawSurfer(surferX, surferY, surferA);
      requestAnimationFrame(draw);
    }
    resize(); window.addEventListener('resize', resize, { passive: true }); draw();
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
        else if (lower === 'ls') appendLine(cmd, 'index.html  projects.html  bots.html  business.html  contact.html  cv.html  StyResizer.html  header.png');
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
      else if (lower === '/resume') appendLine(cmd, 'Open cv.html for the interactive web resume — prints cleanly to one A4 PDF page.');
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
    form.addEventListener('submit', (e) => { e.preventDefault(); handleCommand(input.value); input.value = ''; });
  }

  /* ── 7. BIGGER Dual-Tone 3D Particle Globe + Orbital Rings ─ */
  function initParticleGlobe() {
    const stage = document.getElementById('globe-stage');
    const canvas = document.getElementById('globe-canvas');
    const labelsWrap = document.getElementById('globe-labels');
    const badges = window.PORTFOLIO_DATA?.globeSkills || [];
    if (!stage || !canvas || !labelsWrap || !badges.length) return;

    const ctx = canvas.getContext('2d');
    const dots = [];
    const totalDots = 1350;
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < totalDots; i++) {
      const y = 1 - (i / (totalDots - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      dots.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r });
    }

    const labelPoints = badges.map((name, i, arr) => {
      const y = 1 - ((i + 0.5) / arr.length) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i * 3.1;
      const el = document.createElement('span');
      el.className = 'globe-pill';
      el.textContent = name;
      labelsWrap.appendChild(el);
      return { x: Math.cos(theta) * r, y, z: Math.sin(theta) * r, el };
    });

    let rotY = 0, rotX = 0.2, velY = 0.0028, velX = 0;
    let dragging = false, lastX = 0, lastY = 0, w = 0, h = 0, dpr = 1;

    function resize() {
      const rect = stage.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(280, rect.width || 620);
      h = Math.max(280, rect.height || 620);
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    stage.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; lastY = e.clientY; });
    window.addEventListener('pointerup', () => { dragging = false; });
    window.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      rotY += dx * 0.008; rotX = Math.max(-1.05, Math.min(1.05, rotX + dy * 0.006));
      velY = dx * 0.0009; velX = dy * 0.0005;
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
        rotY += velY; rotX = Math.max(-0.95, Math.min(0.95, rotX + velX));
        velY = velY * 0.98 + 0.0024 * 0.02; velX *= 0.95;
      }
      const radius = Math.min(w, h) * 0.41;
      ctx.clearRect(0, 0, w, h);

      // Subtle glowing orbital rings
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.14)';
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.ellipse(0, 0, radius * 1.18, radius * 0.34, -0.25, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(226, 232, 176, 0.12)';
      ctx.beginPath(); ctx.ellipse(0, 0, radius * 1.14, radius * 0.3, 0.32, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      for (let i = 0; i < dots.length; i++) {
        const pr = project(dots[i], radius);
        const alpha = Math.max(0.08, (pr.z + 1) * 0.46);
        ctx.fillStyle = pr.z > 0.25 ? `rgba(125, 211, 252, ${alpha.toFixed(3)})` : (i % 7 === 0 ? `rgba(226, 232, 176, ${(alpha * 0.9).toFixed(3)})` : `rgba(165, 180, 252, ${(alpha * 0.72).toFixed(3)})`);
        ctx.beginPath();
        ctx.arc(pr.sx, pr.sy, 1.05 + Math.max(0, pr.z) * 1.2, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < labelPoints.length; i++) {
        const lp = labelPoints[i];
        const pr = project(lp, radius * 1.04);
        const depth = (pr.z + 1) * 0.5;
        lp.el.style.transform = `translate3d(${pr.sx.toFixed(1)}px, ${pr.sy.toFixed(1)}px, 0) translate(-50%, -50%) scale(${(0.72 + depth * 0.36).toFixed(3)})`;
        lp.el.style.opacity = (0.26 + depth * 0.74).toFixed(2);
        lp.el.style.zIndex = String(Math.round(depth * 100));
      }
      requestAnimationFrame(draw);
    }

    resize(); window.addEventListener('resize', resize, { passive: true }); draw();
  }

  function initHomeVentures() {
    const grid = document.getElementById('home-ventures-grid');
    const items = window.PORTFOLIO_DATA?.businesses || [];
    if (!grid || !items.length) return;
    grid.innerHTML = items.map((b) => `
      <article class="venture-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px">
          <div class="card-icon">${b.icon}</div>
          <span class="status-chip">${b.status}</span>
        </div>
        <h3 style="font-family:var(--fdisplay);font-size:1.18rem">${b.name}</h3>
        <p style="font-size:0.88rem;color:var(--ink-dim)">${b.overview}</p>
        <div class="card-tags">${(b.services || []).slice(0, 3).map((s) => `<span>${s}</span>`).join('')}</div>
      </article>
    `).join('');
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
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const name = fd.get('name') || 'Visitor';
        const email = fd.get('email') || '';
        const subject = fd.get('subject') || 'Portfolio Inquiry';
        const msg = fd.get('message') || '';
        const body = `Name: ${name}\nReply-To: ${email}\nTopic: ${subject}\n\n${msg}`;
        showToast(`Opening email: ${subject}`);
        setTimeout(() => { window.location.href = `mailto:md.rifat@myself.com?subject=${encodeURIComponent('[' + subject + '] from ' + name)}&body=${encodeURIComponent(body)}`; }, 380);
        form.reset();
      });
    }
  }

  function initSubPages() {
    const data = window.PORTFOLIO_DATA;
    if (!data) return;

    const toolsGrid = document.getElementById('tools-grid') || document.querySelector('.tools-grid');
    if (toolsGrid && data.tools) {
      const renderTools = (filter = 'all', q = '') => {
        toolsGrid.innerHTML = data.tools.filter((t) => (filter === 'all' || (filter === 'custom' ? t.isCustom : t.catKey === filter)) && (!q || t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)))
          .map((t) => `<article class="tool-card"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><div class="card-icon">${t.icon}</div><span class="status-chip">${t.statusLabel}</span></div><h3 style="font-family:var(--fdisplay);font-size:1.18rem">${t.title}</h3><p class="p-text">${t.description}</p><div class="card-tags">${(t.techStack || []).map((s) => `<span>${s}</span>`).join('')}</div><a href="${t.openUrl}" class="card-link">${t.btnText}</a></article>`).join('');
      };
      renderTools();
      document.querySelectorAll('[data-tool-filter]').forEach((btn) => btn.addEventListener('click', () => { document.querySelectorAll('[data-tool-filter]').forEach((b) => b.classList.remove('active')); btn.classList.add('active'); renderTools(btn.dataset.toolFilter, (document.getElementById('tool-search')?.value || '').trim().toLowerCase()); }));
      document.getElementById('tool-search')?.addEventListener('input', (e) => renderTools(document.querySelector('[data-tool-filter].active')?.dataset.toolFilter || 'all', e.target.value.trim().toLowerCase()));
    }

    const projectsGrid = document.getElementById('projects-container');
    if (projectsGrid && data.projects) {
      const renderProjects = (filter = 'all', q = '') => {
        projectsGrid.innerHTML = data.projects.filter((p) => (filter === 'all' || p.catKey === filter) && (!q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)))
          .map((p) => `<article class="proj-card"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><div class="card-icon">${p.icon}</div><span class="status-chip">${p.badge || p.category}</span></div><h3 style="font-family:var(--fdisplay);font-size:1.22rem">${p.title}</h3><p class="p-text">${p.description}</p><div class="card-tags">${(p.tags || []).map((s) => `<span>${s}</span>`).join('')}</div><a href="${p.liveUrl || '#'}" class="card-link">Open Project &rarr;</a></article>`).join('');
      };
      renderProjects();
      document.querySelectorAll('[data-proj-filter]').forEach((btn) => btn.addEventListener('click', () => { document.querySelectorAll('[data-proj-filter]').forEach((b) => b.classList.remove('active')); btn.classList.add('active'); renderProjects(btn.dataset.projFilter, (document.getElementById('proj-search')?.value || '').trim().toLowerCase()); }));
      document.getElementById('proj-search')?.addEventListener('input', (e) => renderProjects(document.querySelector('[data-proj-filter].active')?.dataset.projFilter || 'all', e.target.value.trim().toLowerCase()));
    }

    const botsGrid = document.getElementById('bots-container') || document.getElementById('bots-grid');
    if (botsGrid && data.bots) {
      const renderBots = (filter = 'all', q = '') => {
        botsGrid.innerHTML = data.bots.filter((b) => (filter === 'all' || b.catKey === filter) && (!q || b.name.toLowerCase().includes(q) || b.description.toLowerCase().includes(q)))
          .map((b) => `<article class="bot-card"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><div class="card-icon">${b.icon}</div><span class="bot-status ${b.statusClass || 'active'}">${b.statusText}</span></div><h3 style="font-family:var(--fdisplay);font-size:1.18rem">${b.name}</h3><p class="p-text">${b.description}</p><div class="card-tags">${(b.tech || []).map((s) => `<span>${s}</span>`).join('')}</div><a href="${b.demoUrl}" class="card-link">Open Bot &rarr;</a></article>`).join('');
      };
      renderBots();
      document.querySelectorAll('[data-bot-filter]').forEach((btn) => btn.addEventListener('click', () => { document.querySelectorAll('[data-bot-filter]').forEach((b) => b.classList.remove('active')); btn.classList.add('active'); renderBots(btn.dataset.botFilter, (document.getElementById('bot-search')?.value || '').trim().toLowerCase()); }));
      document.getElementById('bot-search')?.addEventListener('input', (e) => renderBots(document.querySelector('[data-bot-filter].active')?.dataset.botFilter || 'all', e.target.value.trim().toLowerCase()));
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMouseTracker();
    initHeader();
    initLiveClock();
    initDynamicStats();
    initHeroSwirl();
    initManifestoReveal();
    initThreeProofCard();
    initCodePreviewToggle();
    initUxThemeLab();
    initMiniChat();
    initWorkShowcase();
    initCodeWave();
    initTerminal();
    initParticleGlobe();
    initHomeVentures();
    initCardGlow();
    initContact();
    initSubPages();
  });
})();
