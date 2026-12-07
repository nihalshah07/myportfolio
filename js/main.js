/**
 * Nihal Shah Portfolio — Interactive Engine (Archer aesthetic)
 * - Live Mumbai IST real-time clock ("MUMBAI TIME - HH:MM:SS AM/PM")
 * - Transparent-to-frosted sticky top navigation + mobile drawer
 * - Subtle hero portrait scroll parallax
 * - Iconic scroll-scrubbed character-by-character opacity fill in Section 2 (#about)
 * - Handwritten orange SVG signature stroke-draw on scroll
 * - Clean 3-column interactive Knowledge Lineage (on Home)
 * - Project filter chips + Case Study modal
 * - Certificate filter chips + Clipboard copy toasts + Contact draft composer
 */
(function () {
  'use strict';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Toast ---------- */
  function showToast(msg) {
    let wrap = document.getElementById('toast-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'toast-wrap';
      wrap.className = 'toast-wrap';
      wrap.setAttribute('aria-live', 'polite');
      document.body.appendChild(wrap);
    }
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    wrap.appendChild(t);
    setTimeout(() => {
      t.style.transition = 'opacity 0.22s ease';
      t.style.opacity = '0';
      setTimeout(() => t.remove(), 230);
    }, 2200);
  }
  window.showToast = showToast;

  /* ---------- Top Navigation & Mobile Sheet ---------- */
  function initNav() {
    const nav = document.querySelector('.top-nav');
    const hero = document.querySelector('.archer-hero');
    if (nav && hero) {
      const onScroll = () => {
        const threshold = Math.max(80, hero.offsetHeight - 90);
        nav.classList.toggle('is-scrolled', window.scrollY > threshold);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    const btn = document.getElementById('mobile-toggle');
    const sheet = document.getElementById('mobile-sheet');
    if (btn && sheet) {
      btn.addEventListener('click', () => {
        const open = sheet.classList.toggle('open');
        btn.classList.toggle('open', open);
        btn.setAttribute('aria-expanded', String(open));
        document.body.classList.toggle('no-scroll', open);
      });
      sheet.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          sheet.classList.remove('open');
          btn.classList.remove('open');
          document.body.classList.remove('no-scroll');
        });
      });
    }
  }

  /* ---------- Top Scroll Progress Hairline ---------- */
  function initScrollProgress() {
    if (reduced) return;
    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    let ticking = false;
    const update = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, window.scrollY / max));
      bar.style.transform = `scaleX(${p.toFixed(4)})`;
    };
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { update(); ticking = false; });
    }, { passive: true });
    window.addEventListener('resize', () => requestAnimationFrame(update), { passive: true });
    update();
  }

  /* ---------- Sticky Hero Cover-Scroll & Portrait Parallax ---------- */
  function initHeroParallax() {
    if (reduced) return;
    const hero = document.querySelector('.archer-hero');
    const img = document.querySelector('.hero-portrait-img');
    const inner = document.querySelector('.hero-inner');
    const aboutImg = document.querySelector('.about-portrait-frame img');
    if (!hero && !aboutImg) return;

    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      if (hero && window.innerWidth > 780) {
        const h = hero.offsetHeight || 900;
        const p = Math.max(0, Math.min(1, y / h));
        hero.style.setProperty('--hero-dim', (p * 0.22).toFixed(3));
        if (img) {
          img.style.transform = `translate3d(0, ${(p * 26).toFixed(1)}px, 0) scale(${(1.03 + p * 0.05).toFixed(4)})`;
        }
        if (inner) {
          inner.style.transform = `translate3d(0, ${(-p * 38).toFixed(1)}px, 0)`;
          inner.style.opacity = String(Math.max(0.18, 1 - p * 0.85).toFixed(3));
        }
      } else if (hero) {
        hero.style.setProperty('--hero-dim', '0');
        if (inner) { inner.style.transform = ''; inner.style.opacity = '1'; }
      }
      if (aboutImg) {
        const frame = aboutImg.closest('.about-portrait-frame');
        if (frame) {
          const r = frame.getBoundingClientRect();
          const vh = window.innerHeight || 900;
          const centerDelta = (r.top + r.height / 2 - vh / 2) / vh;
          const shift = Math.max(-24, Math.min(24, centerDelta * -28));
          aboutImg.style.setProperty('--portrait-y', `${shift.toFixed(1)}px`);
        }
      }
    };

    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { update(); ticking = false; });
    }, { passive: true });
    update();
  }

  /* ---------- Iconic Archer Scroll-Scrubbed Character Reveal (#about) ---------- */
  function initScrollStatement() {
    const el = document.querySelector('[data-scroll-statement]');
    if (!el) return;
    const text = el.textContent.trim().replace(/\s+/g, ' ');
    const chars = [];

    el.innerHTML = '';
    const words = text.split(' ');
    words.forEach((word, wi) => {
      const wSpan = document.createElement('span');
      wSpan.className = 'sr-word';
      for (const ch of word) {
        const cSpan = document.createElement('span');
        cSpan.className = reduced ? 'sr-char is-lit' : 'sr-char';
        cSpan.textContent = ch;
        wSpan.appendChild(cSpan);
        chars.push(cSpan);
      }
      el.appendChild(wSpan);
      if (wi < words.length - 1) el.appendChild(document.createTextNode(' '));
    });

    if (reduced) return;

    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      // Sweep cleanly from 0% to 100% as the paragraph scrolls through the middle of the viewport
      const start = vh * 0.88;
      const end = vh * 0.24;
      const p = Math.max(0, Math.min(1, (start - r.top) / Math.max(1, start - end + r.height * 0.25)));
      const litCount = Math.round(p * chars.length);
      for (let i = 0; i < chars.length; i++) {
        chars[i].classList.toggle('is-lit', i < litCount);
      }
    };

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { update(); ticking = false; });
    }, { passive: true });
    update();
  }

  /* ---------- Handwritten Signature Reveal-On-Scroll ---------- */
  function initSignature() {
    const sig = document.querySelector('.about-sig-text');
    const box = sig ? sig.closest('.about-portrait-box') : null;
    if (!sig || !box || reduced || !('IntersectionObserver' in window)) return;
    const r = box.getBoundingClientRect();
    if (r.top > window.innerHeight * 0.92) {
      sig.classList.add('is-waiting');
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            sig.classList.remove('is-waiting');
            io.unobserve(box);
          }
        });
      }, { threshold: 0.08 });
      io.observe(box);
    }
  }

  /* ---------- Smooth Staggered Scroll Reveals Across Sections ---------- */
  function initScrollReveals() {
    if (reduced || !('IntersectionObserver' in window)) return;
    const groups = [
      '.stats-grid .stat-item',
      '.statement-inner',
      '.works-grid .work-card',
      '.lineage-shell',
      '.exp-list-compact .exp-row',
      '.exp-entry',
      '.cert-grid .cert-card',
      '.skills-grid .skill-box',
      '.contact-split > *'
    ];
    const vh = window.innerHeight || 900;
    const targets = [];

    groups.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el, idx) => {
        const r = el.getBoundingClientRect();
        if (r.top > vh * 0.92) {
          el.classList.add('reveal-ready');
          el.style.setProperty('--reveal-delay', `${Math.min(idx * 75, 240)}ms`);
          targets.push(el);
        }
      });
    });

    if (!targets.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-revealed');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    targets.forEach((el) => io.observe(el));
  }

  /* ---------- Clean 3-Column Interactive Lineage (Home) ---------- */
  function initLineage() {
    const body = document.getElementById('lineage-body');
    const bar = document.getElementById('lineage-bar');
    if (!body || !bar || !window.PORTFOLIO_DATA) return;

    const { columns, presets, nodes, edges } = window.PORTFOLIO_DATA;
    const map = new Map(nodes.map((n) => [n.id, n]));
    const adj = new Map(nodes.map((n) => [n.id, []]));
    edges.forEach((e) => {
      if (!map.has(e.s) || !map.has(e.t)) return;
      adj.get(e.s).push({ node: map.get(e.t), rel: e.rel });
      adj.get(e.t).push({ node: map.get(e.s), rel: e.rel });
    });

    let selectedId = 'google-cloud';
    let hoveredId = null;
    let presetKey = 'all';

    try {
      const p = new URLSearchParams(window.location.search).get('node');
      if (p && map.has(p)) selectedId = p;
    } catch (_) {}

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'lineage-svg');
    svg.setAttribute('aria-hidden', 'true');

    const grid = document.createElement('div');
    grid.className = 'l-cols';
    const cardMap = new Map();

    columns.forEach((col) => {
      const c = document.createElement('div');
      c.className = 'l-col';
      c.innerHTML = `<div class="l-col-head">${col.label}</div>`;
      const stack = document.createElement('div');
      stack.className = 'l-col-stack';

      nodes.filter((n) => n.col === col.key).forEach((n) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = n.id === selectedId ? 'l-node is-selected' : 'l-node';
        b.innerHTML = `<strong>${n.label}</strong><span>${n.meta}</span>`;
        b.addEventListener('mouseenter', () => { hoveredId = n.id; sync(); });
        b.addEventListener('mouseleave', () => { hoveredId = null; sync(); });
        b.addEventListener('click', () => { selectedId = n.id; renderBar(); sync(); });
        stack.appendChild(b);
        cardMap.set(n.id, b);
      });

      c.appendChild(stack);
      grid.appendChild(c);
    });

    body.innerHTML = '';
    body.appendChild(svg);
    body.appendChild(grid);

    const edgePaths = [];

    function drawEdges() {
      const r = body.getBoundingClientRect();
      if (r.width < 10 || window.innerWidth <= 780) return;
      svg.setAttribute('viewBox', `0 0 ${r.width} ${r.height}`);
      svg.innerHTML = '';
      edgePaths.length = 0;

      edges.forEach((e) => {
        const ca = cardMap.get(e.s);
        const cb = cardMap.get(e.t);
        if (!ca || !cb) return;
        const ra = ca.getBoundingClientRect();
        const rb = cb.getBoundingClientRect();
        const x1 = ra.right - r.left;
        const y1 = ra.top + ra.height / 2 - r.top;
        const x2 = rb.left - r.left;
        const y2 = rb.top + rb.height / 2 - r.top;
        const ctrl = (x2 - x1) * 0.5;
        const p = document.createElementNS(svgNS, 'path');
        p.setAttribute('class', 'l-edge');
        p.setAttribute('d', `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + ctrl).toFixed(1)} ${y1.toFixed(1)}, ${(x2 - ctrl).toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`);
        svg.appendChild(p);
        edgePaths.push({ edge: e, path: p });
      });
      sync();
    }

    function sync() {
      const focus = hoveredId || selectedId;
      const preset = presets[presetKey];
      const allowed = preset && preset.nodes ? new Set(preset.nodes) : null;
      const hop1 = new Set([focus]);
      (adj.get(focus) || []).forEach(({ node }) => hop1.add(node.id));

      cardMap.forEach((btn, id) => {
        btn.classList.toggle('is-selected', id === selectedId);
        btn.classList.toggle('is-neighbor', hop1.has(id) && id !== focus && (!allowed || allowed.has(id)));
        btn.classList.toggle('is-dim', allowed ? !allowed.has(id) : !hop1.has(id));
      });

      edgePaths.forEach(({ edge, path }) => {
        const hot = edge.s === focus || edge.t === focus;
        const ok = !allowed || (allowed.has(edge.s) && allowed.has(edge.t));
        path.classList.toggle('is-active', hot && ok);
        path.classList.toggle('is-dim', allowed ? !ok : !hot);
      });
    }

    function renderBar() {
      const n = map.get(selectedId) || nodes[0];
      const conns = adj.get(n.id) || [];
      bar.innerHTML = `
        <div>
          <div class="lineage-bar-kicker">${n.category} · ${n.metric}</div>
          <h3>${n.label}</h3>
          <p>${n.summary}</p>
        </div>
        <div>
          <div class="lineage-bar-kicker" style="margin-bottom:8px;">Connected (${conns.length})</div>
          <div class="l-chips">
            ${conns.map(({ node, rel }) => `<button type="button" class="l-chip" data-jump="${node.id}">${node.label}<em>${rel}</em></button>`).join('')}
          </div>
        </div>
        <div>
          <a href="${n.link}" class="pill-btn pill-btn--orange pill-btn--sm">${n.linkLabel} →</a>
        </div>
      `;
      bar.querySelectorAll('[data-jump]').forEach((b) => {
        b.addEventListener('click', () => {
          const nxt = b.dataset.jump;
          if (presetKey !== 'all') {
            presetKey = 'all';
            document.querySelectorAll('[data-l-preset]').forEach((t) => t.classList.toggle('active', t.dataset.lPreset === 'all'));
          }
          selectedId = nxt;
          renderBar();
          sync();
        });
      });
    }

    document.querySelectorAll('[data-l-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        presetKey = btn.dataset.lPreset;
        document.querySelectorAll('[data-l-preset]').forEach((b) => b.classList.toggle('active', b === btn));
        const p = presets[presetKey];
        if (p && p.focus) selectedId = p.focus;
        renderBar();
        sync();
      });
    });

    if ('ResizeObserver' in window) new ResizeObserver(() => requestAnimationFrame(drawEdges)).observe(body);
    window.addEventListener('resize', () => requestAnimationFrame(drawEdges), { passive: true });
    renderBar();
    drawEdges();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => requestAnimationFrame(drawEdges));
  }

  /* ---------- Copy Buttons ---------- */
  function initCopy() {
    document.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-copy]');
      if (!btn) return;
      const val = btn.dataset.copy;
      const lbl = btn.dataset.copyLabel || 'Copied';
      try { await navigator.clipboard.writeText(val); } catch (_) {
        const ta = document.createElement('textarea');
        ta.value = val;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast(`${lbl} copied to clipboard`);
    });
  }

  /* ---------- Case Study Modal & Filters ---------- */
  function initProjectsAndCerts() {
    document.querySelectorAll('[data-proj-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.projFilter;
        document.querySelectorAll('[data-proj-filter]').forEach((b) => b.classList.toggle('active', b === btn));
        document.querySelectorAll('[data-proj-cat]').forEach((c) => c.classList.toggle('is-hidden', k !== 'all' && c.dataset.projCat !== k));
      });
    });

    document.querySelectorAll('[data-cert-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.certFilter;
        document.querySelectorAll('[data-cert-filter]').forEach((b) => b.classList.toggle('active', b === btn));
        document.querySelectorAll('[data-cert-type]').forEach((c) => c.classList.toggle('is-hidden', k !== 'all' && c.dataset.certType !== k));
      });
    });

    const bg = document.getElementById('case-modal');
    const box = document.getElementById('case-modal-body');
    if (!bg || !box || !window.PORTFOLIO_DATA) return;

    function open(id) {
      const cs = window.PORTFOLIO_DATA.caseStudies[id];
      if (!cs) return;
      box.innerHTML = `
        <div class="modal-head">
          <div>
            <span class="eyebrow-orange" style="margin-bottom:6px;">${cs.category} · ${cs.period}</span>
            <h2 style="margin:0;font-size:32px;font-weight:600;letter-spacing:-0.035em;line-height:1.08;">${cs.title}</h2>
          </div>
          <button type="button" class="modal-x" id="modal-close" aria-label="Close">✕</button>
        </div>
        <div class="modal-kpis">
          ${cs.metrics.map((m) => `<div class="modal-kpi"><strong>${m.val}</strong><span>${m.label}</span></div>`).join('')}
        </div>
        <h4 style="margin:0 0 6px;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:var(--orange);">Challenge</h4>
        <p style="margin:0 0 16px;font-size:14.5px;color:#333;line-height:1.6;">${cs.challenge}</p>
        <h4 style="margin:0 0 6px;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:var(--orange);">Execution</h4>
        <p style="margin:0 0 16px;font-size:14.5px;color:#333;line-height:1.6;">${cs.solution}</p>
        <h4 style="margin:0 0 8px;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;color:var(--orange);">Key Highlights</h4>
        <ul class="exp-list" style="margin-bottom:18px;">${cs.highlights.map((h) => `<li>${h}</li>`).join('')}</ul>
        <div class="exp-tags" style="margin-bottom:22px;">${cs.stack.map((s) => `<span class="exp-tag">${s}</span>`).join('')}</div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;padding-top:16px;border-top:1px solid var(--line);">
          ${cs.liveUrl ? `<a href="${cs.liveUrl}" target="_blank" rel="noopener noreferrer" class="pill-btn pill-btn--orange pill-btn--sm">Visit Live Site ↗</a>` : ''}
          <a href="index.html?node=${encodeURIComponent(cs.graphNode)}#lineage" class="pill-btn pill-btn--gray pill-btn--sm">View in Knowledge Map →</a>
        </div>
      `;
      bg.classList.add('open');
      document.body.classList.add('no-scroll');
      box.querySelector('#modal-close').addEventListener('click', close);
    }

    function close() {
      bg.classList.remove('open');
      document.body.classList.remove('no-scroll');
    }

    document.querySelectorAll('[data-open-case]').forEach((el) => {
      el.addEventListener('click', () => open(el.dataset.openCase));
    });
    bg.addEventListener('click', (e) => { if (e.target === bg) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && bg.classList.contains('open')) close(); });
  }

  /* ---------- Contact Form ---------- */
  function initContact() {
    const form = document.getElementById('contact-form');
    const subj = document.getElementById('c-subject');
    document.querySelectorAll('[data-topic]').forEach((chip) => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('[data-topic]').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        if (subj) subj.value = chip.dataset.topic;
      });
    });

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('c-name').value.trim();
        const email = document.getElementById('c-email').value.trim();
        const message = document.getElementById('c-message').value.trim();
        const subject = (subj?.value || 'Portfolio Inquiry').trim();
        if (!name || !email || !message) { showToast('Please complete all fields'); return; }
        const body = `Hi Nihal,\n\n${message}\n\nBest regards,\n${name}\n(${email})`;
        showToast('Opening email client…');
        window.location.href = `mailto:nihalshah651@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      });
    }

    const copyDraft = document.getElementById('copy-draft-btn');
    if (copyDraft) {
      copyDraft.addEventListener('click', async () => {
        const name = (document.getElementById('c-name')?.value || '').trim();
        const subject = (subj?.value || 'Portfolio Inquiry').trim();
        const message = (document.getElementById('c-message')?.value || '').trim();
        const text = `To: nihalshah651@gmail.com\nSubject: ${subject}\n\nHi Nihal,\n\n${message || 'I would love to connect.'}\n\nBest,\n${name || '[Your Name]'}`;
        try { await navigator.clipboard.writeText(text); showToast('Draft copied to clipboard'); } catch (_) {}
      });
    }
  }

  /* ---------- Unique Editorial Custom Cursor + Magnetic & Spotlight Hovers ---------- */
  function initCursorAndHovers() {
    if (reduced || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    // 1. Pointer-tracking spotlight on cards
    const spotlightSelectors = '.about-visual-card, .skill-box, .cert-card, .exp-stream';
    document.querySelectorAll(spotlightSelectors).forEach((card) => {
      card.setAttribute('data-spotlight', '');
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(1)}px`);
        card.style.setProperty('--my', `${(e.clientY - r.top).toFixed(1)}px`);
      }, { passive: true });
    });

    // 2. Subtle magnetic pull on pill buttons
    document.querySelectorAll('.pill-btn').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy - 1).toFixed(1)}px, 0)`;
      }, { passive: true });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });

    // 3. Dual-layer precision editorial custom cursor
    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    dot.setAttribute('aria-hidden', 'true');

    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    ring.setAttribute('aria-hidden', 'true');
    const label = document.createElement('span');
    label.className = 'cursor-ring-label';
    ring.appendChild(label);

    document.body.appendChild(ring);
    document.body.appendChild(dot);
    document.body.classList.add('has-custom-cursor');

    let mx = -100, my = -100;
    let rx = -100, ry = -100;
    let visible = false;

    const setMode = (target) => {
      ring.classList.remove('is-hover', 'is-badge', 'is-badge--dark', 'is-lens');
      dot.classList.remove('is-hover', 'is-hidden');
      label.textContent = '';

      if (!target || target.closest('input, textarea, select')) {
        ring.classList.remove('is-visible');
        dot.classList.remove('is-visible');
        return;
      }
      if (visible) {
        ring.classList.add('is-visible');
        dot.classList.add('is-visible');
      }

      if (target.closest('.work-card')) {
        ring.classList.add('is-badge');
        dot.classList.add('is-hidden');
        label.textContent = 'VIEW ↗';
      } else if (target.closest('[data-copy]')) {
        ring.classList.add('is-badge', 'is-badge--dark');
        dot.classList.add('is-hidden');
        label.textContent = 'COPY';
      } else if (target.closest('.hero-portrait-card, .about-portrait-frame')) {
        ring.classList.add('is-lens');
      } else if (target.closest('a, button, .f-chip, .l-node, .skill-pill')) {
        ring.classList.add('is-hover');
        dot.classList.add('is-hover');
      }
    };

    window.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        visible = true;
        rx = mx;
        ry = my;
        dot.classList.add('is-visible');
        ring.classList.add('is-visible');
      }
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      setMode(e.target);
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      visible = false;
      dot.classList.remove('is-visible');
      ring.classList.remove('is-visible');
    });

    window.addEventListener('mousedown', () => ring.classList.add('is-down'), { passive: true });
    window.addEventListener('mouseup', () => ring.classList.remove('is-down'), { passive: true });

    const tick = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.setProperty('--cx', `${rx.toFixed(1)}px`);
      ring.style.setProperty('--cy', `${ry.toFixed(1)}px`);
      ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------- Subtle Interactive Hero Particles (Mouse Repulsion) ---------- */
  function initHeroParticles() {
    const canvas = document.getElementById('hero-particles');
    const hero = document.querySelector('.archer-hero');
    if (!canvas || !hero || reduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0, dpr = 1;
    let particles = [];
    let active = true;
    const pointer = { x: -9999, y: -9999, active: false };
    const REPEL_RADIUS = 140;
    const LINK_DIST = 108;

    function buildParticles() {
      const count = w < 640 ? 22 : w < 1080 ? 36 : 52;
      particles = Array.from({ length: count }, (_, i) => {
        const isOrange = i % 3 === 0;
        const speed = 0.18 + Math.random() * 0.24;
        const angle = Math.random() * Math.PI * 2;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          baseVx: Math.cos(angle) * speed,
          baseVy: Math.sin(angle) * speed,
          r: isOrange ? 1.8 + Math.random() * 1.6 : 1.4 + Math.random() * 1.4,
          isOrange,
          alpha: isOrange ? 0.24 + Math.random() * 0.18 : 0.12 + Math.random() * 0.12,
          glow: 0
        };
      });
    }

    function resize() {
      const rect = hero.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
    }

    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    }, { passive: true });

    hero.addEventListener('mouseleave', () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        active = entries[0].isIntersecting;
      }, { threshold: 0.02 }).observe(hero);
    }

    window.addEventListener('resize', () => requestAnimationFrame(resize), { passive: true });
    resize();

    function frame() {
      if (active) {
        ctx.clearRect(0, 0, w, h);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < REPEL_RADIUS * REPEL_RADIUS && distSq > 0.01) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / REPEL_RADIUS);
              const push = force * force * 2.4;
              p.vx += (dx / dist) * push;
              p.vy += (dy / dist) * push;
              p.glow = Math.min(1, p.glow + force * 0.25);
            } else {
              p.glow *= 0.92;
            }
          } else {
            p.glow *= 0.92;
          }

          // Smoothly relax back toward gentle ambient drift
          p.vx += (p.baseVx - p.vx) * 0.04;
          p.vy += (p.baseVy - p.vy) * 0.04;

          p.x += p.vx;
          p.y += p.vy;

          // Seamless wrap around edges
          if (p.x < -12) p.x = w + 12;
          else if (p.x > w + 12) p.x = -12;
          if (p.y < -12) p.y = h + 12;
          else if (p.y > h + 12) p.y = -12;
        }

        // Whisper-thin connecting hairlines between nearby particles
        for (let i = 0; i < particles.length; i++) {
          const a = particles[i];
          for (let j = i + 1; j < particles.length; j++) {
            const b = particles[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const dSq = dx * dx + dy * dy;
            if (dSq < LINK_DIST * LINK_DIST) {
              const alpha = (1 - Math.sqrt(dSq) / LINK_DIST) * 0.085;
              ctx.strokeStyle = (a.isOrange || b.isOrange)
                ? `rgba(255, 109, 16, ${alpha.toFixed(3)})`
                : `rgba(20, 20, 20, ${(alpha * 0.65).toFixed(3)})`;
              ctx.lineWidth = 0.8;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }

        // Render crisp micro-particles
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const a = Math.min(0.85, p.alpha + p.glow * 0.42);
          ctx.fillStyle = (p.isOrange || p.glow > 0.25)
            ? `rgba(255, 109, 16, ${a.toFixed(3)})`
            : `rgba(20, 20, 20, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r + p.glow * 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initScrollProgress();
    initHeroParticles();
    initHeroParallax();
    initScrollStatement();
    initSignature();
    initScrollReveals();
    initCursorAndHovers();
    initLineage();
    initCopy();
    initProjectsAndCerts();
    initContact();
  });
})();
