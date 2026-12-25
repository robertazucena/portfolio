/* =====================================================================
   MUFG Asia Pacific — behaviour
   Small, dependency-free. Every effect is progressive enhancement:
   with JS off the page is fully visible and navigable.
   ===================================================================== */
(() => {
  const doc = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---- Header: condense on scroll ------------------------------------ */
  const header = $('.site-header');
  if (header) {
    let ticking = false;
    const update = () => { header.classList.toggle('is-scrolled', scrollY > 12); ticking = false; };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  /* ---- Menu sheet ---------------------------------------------------- */
  const menuBtn = $('.menu-btn');
  const sheet = $('#menu-sheet');
  if (menuBtn && sheet) {
    let lastFocus = null;
    const setOpen = (open) => {
      doc.classList.toggle('menu-open', open);
      document.body.classList.toggle('menu-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      sheet.setAttribute('aria-hidden', String(!open));
      sheet.toggleAttribute('inert', !open);
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
      if (open) { lastFocus = document.activeElement; setTimeout(() => $('a', sheet)?.focus({ preventScroll: true }), 80); }
      else if (lastFocus) lastFocus.focus({ preventScroll: true });
    };
    setOpen(false);
    menuBtn.addEventListener('click', () => setOpen(!doc.classList.contains('menu-open')));
    sheet.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && doc.classList.contains('menu-open')) setOpen(false); });
  }

  /* ---- Rails: snap-scroll sliders with real controls ------------------ */
  $$('[data-rail]').forEach(rail => {
    const track = $('.rail-track', rail);
    const dotsEl = $('.dots', rail);
    const prev = $('[data-prev]', rail);
    const next = $('[data-next]', rail);
    if (!track) return;
    let pages = 1, page = 0, step = 0, perView = 1;

    const measure = () => {
      const slides = [...track.children];
      if (!slides.length) return;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      step = slides[0].getBoundingClientRect().width + gap;
      perView = Math.max(1, Math.round((track.clientWidth + gap) / step));
      pages = Math.max(1, Math.ceil(slides.length / perView));
      if (dotsEl) {
        dotsEl.innerHTML = '';
        for (let i = 0; i < pages; i++) {
          const b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('aria-label', `Go to slide ${i + 1}`);
          b.addEventListener('click', () => go(i));
          dotsEl.appendChild(b);
        }
        dotsEl.hidden = pages < 2;
      }
      sync();
    };
    const go = (i) => {
      const target = Math.min(Math.max(i, 0), pages - 1);
      track.scrollTo({ left: target * perView * step, behavior: reduceMotion ? 'auto' : 'smooth' });
    };
    const sync = () => {
      const max = track.scrollWidth - track.clientWidth;
      const atEnd = track.scrollLeft >= max - 4;
      page = atEnd ? pages - 1 : Math.min(pages - 1, Math.round(track.scrollLeft / (perView * step)));
      if (dotsEl) [...dotsEl.children].forEach((d, i) => d.classList.toggle('is-active', i === page));
      if (prev) prev.setAttribute('aria-disabled', String(track.scrollLeft <= 4));
      if (next) next.setAttribute('aria-disabled', String(atEnd));
    };
    let raf = 0;
    track.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(sync); }, { passive: true });
    prev?.addEventListener('click', () => go(page - 1));
    next?.addEventListener('click', () => go(page + 1));
    addEventListener('resize', measure);
    measure();
  });

  /* ---- Count-up numbers ----------------------------------------------- */
  const easeOut = (t) => 1 - Math.pow(1 - t, 4);
  const countUp = (el) => {
    const end = parseFloat(el.dataset.count);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const group = el.dataset.group !== 'false';
    const dec = (el.dataset.count.split('.')[1] || '').length;
    const fmt = (n) => prefix + (group
      ? n.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec })
      : n.toFixed(dec)) + suffix;
    if (reduceMotion) { el.textContent = fmt(end); return; }
    const dur = 1500;
    const t0 = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / dur);
      el.textContent = fmt(end * easeOut(t));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  /* ---- Reveal on scroll (staggered) ------------------------------------ */
  const targets = $$('[data-reveal]');
  const counters = $$('[data-count]');
  const seen = new WeakSet();

  if ('IntersectionObserver' in window && !reduceMotion) {
    // Stagger siblings that sit inside the same [data-stagger] parent.
    $$('[data-stagger]').forEach(p => {
      $$('[data-reveal]', p).forEach((el, i) => { if (!el.style.getPropertyValue('--d')) el.style.setProperty('--d', `${Math.min(i, 6) * 70}ms`); });
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        io.unobserve(el);
        el.classList.add('is-in');
        // Hand the element back to its own transitions once the entrance is done,
        // so hover states on cards are never throttled by the reveal timing.
        const d = parseFloat(el.style.getPropertyValue('--d')) || 0;
        setTimeout(() => { el.removeAttribute('data-reveal'); el.classList.remove('is-in'); el.style.removeProperty('--d'); }, 650 + d + 60);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    targets.forEach(el => io.observe(el));

    const cio = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting || seen.has(entry.target)) return;
        seen.add(entry.target); cio.unobserve(entry.target); countUp(entry.target);
      });
    }, { threshold: 0.6 });
    counters.forEach(el => cio.observe(el));
  } else {
    targets.forEach(el => el.removeAttribute('data-reveal'));
    counters.forEach(el => countUp(el));
  }

  /* =====================================================================
     v2 — interactive layer
     ===================================================================== */
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const vh = () => innerHeight;

  /* ---- Hero entrance: words rise out of a mask ------------------------ */
  $$('[data-split]').forEach(h => h.querySelectorAll('.w').forEach((w, i) => w.style.setProperty('--k', i)));
  const enter = () => {
    $$('[data-split],[data-hero]').forEach(el => el.classList.add('is-in'));
  };
  if (document.fonts && document.fonts.ready) Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 900))]).then(() => requestAnimationFrame(enter));
  else enter();

  /* ---- Services: open a name, its photo follows ------------------------- */
  $$('[data-services]').forEach(root => {
    const items = $$('.sv__item', root), pics = $$('.sv__pics img', root);
    items.forEach((it, i) => $('button', it).addEventListener('click', () => {
      items.forEach((o, k) => { o.classList.toggle('is-open', k === i); $('button', o).setAttribute('aria-expanded', String(k === i)); });
      pics.forEach((p, k) => p.classList.toggle('is-on', k === i));
    }));
  });

  /* ---- Leadership voices ------------------------------------------------ */
  $$('[data-voices]').forEach(root => {
    const who = $$('.who', root), quotes = $$('.voice', root);
    const set = (i) => {
      who.forEach((w, j) => { w.classList.toggle('is-active', i === j); w.setAttribute('aria-pressed', String(i === j)); });
      quotes.forEach((q, j) => { q.classList.toggle('is-active', i === j); q.setAttribute('aria-hidden', String(i !== j)); });
    };
    who.forEach((w, i) => w.addEventListener('click', () => set(i)));
  });

  /* ---- Newsroom filter ---------------------------------------------------- */
  $$('.nr').forEach(root => {
    const chips = $$('.chip', root), items = $$('.nr__item', root), empty = $('.nr__empty', root);
    chips.forEach(c => c.addEventListener('click', () => {
      const f = c.dataset.f;
      chips.forEach(x => { x.classList.toggle('is-active', x === c); x.setAttribute('aria-pressed', String(x === c)); });
      let shown = 0;
      $('.nr__grid', root).classList.toggle('filtered', f !== 'all');
      items.forEach(it => {
        const show = f === 'all' || it.dataset.cat === f;
        it.hidden = !show;
        it.classList.remove('in');
        if (show) { it.style.setProperty('--k', shown++); void it.offsetWidth; it.classList.add('in'); }
      });
      if (empty) empty.hidden = shown > 0;
    }));
  });

  /* ---- Offices atlas ------------------------------------------------------- */
  $$('[data-atlas]').forEach(root => {
    const tabs = $$('.rg', root), els = $$('.atlas__svg [data-r]', root);
    const set = (r) => {
      root.dataset.active = r;
      tabs.forEach(t => { const on = t.dataset.r === r; t.classList.toggle('is-active', on); t.setAttribute('aria-pressed', String(on)); });
      let k = 0;
      els.forEach(el => {
        const on = el.dataset.r === r || (r === 'global' && el.dataset.g === 'global');
        if (el.classList.contains('arc')) el.style.transitionDelay = on ? `${k++ * 140}ms` : '0ms';
        el.classList.toggle('on', on);
      });
    };
    tabs.forEach(t => {
      t.addEventListener('click', () => set(t.dataset.r));
      if (finePointer) t.addEventListener('pointerenter', () => set(t.dataset.r));
    });
    set(root.dataset.active || tabs[0].dataset.r);
  });

  /* =====================================================================
     Heroes v3
     ===================================================================== */
  /* ---- Home: which offices are open, on one Singapore-time day ---------- */
  $$('[data-clock]').forEach(root => {
    const rows = $$('.clock__row', root);
    const overlay = $('.clock__overlay', root);
    const nowEl = $('.clock__now', root), scrubEl = $('.clock__scrub', root);
    const countEl = $('[data-open]', root);
    const SGT = 8 * 60;
    const names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const offsets = new Map();
    const offsetOf = (tz, at) => {
      try {
        const p = new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'longOffset' }).formatToParts(new Date(at)).find(x => x.type === 'timeZoneName').value;
        const m = /GMT([+-])(\d{2}):?(\d{2})?/.exec(p);
        return m ? (m[1] === '-' ? -1 : 1) * (parseInt(m[2], 10) * 60 + parseInt(m[3] || '0', 10)) : 0;
      } catch (e) { return 0; }
    };
    const dayStartUTC = (t) => Math.floor((t + SGT * 60000) / 864e5) * 864e5 - SGT * 60000;
    const hm = (mins) => `${String(Math.floor(mins / 60) % 24).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`;
    const span = (m) => { const h = Math.floor(m / 60), mm = m % 60; return h ? `${h}h ${mm}m` : `${mm}m`; };
    let scrub = null; // fraction 0..1 or null for live

    const layout = () => {
      const base = Date.now();
      rows.forEach(r => {
        const off = offsets.get(r.dataset.tz) ?? offsetOf(r.dataset.tz, base);
        offsets.set(r.dataset.tz, off);
        const start = ((540 - off + SGT) % 1440 + 1440) % 1440;       // 09:00 local, on the SGT axis
        const bars = $$('.clock__bar', r);
        const w1 = Math.min(480, 1440 - start);
        bars[0].style.setProperty('--s', (start / 14.4) + '%'); bars[0].style.setProperty('--w', (w1 / 14.4) + '%');
        bars[1].style.setProperty('--s', '0%'); bars[1].style.setProperty('--w', ((480 - w1) / 14.4) + '%');
      });
    };
    const render = () => {
      const live = Date.now();
      const t = scrub == null ? live : dayStartUTC(live) + scrub * 864e5;
      let open = 0;
      rows.forEach(r => {
        const off = offsets.get(r.dataset.tz) ?? 0;
        const d = new Date(t + off * 60000);
        const day = d.getUTCDay(), mins = d.getUTCHours() * 60 + d.getUTCMinutes();
        const isOpen = day >= 1 && day <= 5 && mins >= 540 && mins < 1020;
        let state;
        if (isOpen) { open++; state = `Open, closes in ${span(1020 - mins)}`; }
        else {
          let until = null, label = '';
          for (let k = 0; k <= 7; k++) {
            const dk = (day + k) % 7;
            if (dk >= 1 && dk <= 5 && (k > 0 || mins < 540)) { until = k * 1440 + 540 - mins; label = names[dk]; break; }
          }
          state = until != null && until < 1440 ? `Opens in ${span(until)}` : `Opens ${label}`;
        }
        r.dataset.open = isOpen ? '1' : '0';
        $('.clock__local', r).textContent = hm(mins);
        $('.clock__state', r).textContent = state;
      });
      if (countEl) countEl.textContent = String(open);
      $$('[data-open-mirror]').forEach(el => { el.textContent = String(open); });
      const nowMins = ((new Date(live).getUTCHours() * 60 + new Date(live).getUTCMinutes()) + SGT) % 1440;
      root.style.setProperty('--nx', (nowMins / 14.4) + '%');
      nowEl.firstElementChild.textContent = `Now ${hm(nowMins)}`;
      overlay.setAttribute('aria-valuenow', String(Math.round((scrub == null ? nowMins / 1440 : scrub) * 1439)));
      overlay.setAttribute('aria-valuetext', scrub == null ? `Now, ${open} offices open` : `${hm(Math.round(scrub * 1440))} Singapore time, ${open} offices open`);
      if (scrub != null) {
        const sm = Math.round(scrub * 1440);
        root.style.setProperty('--sx', (scrub * 100) + '%');
        scrubEl.firstElementChild.textContent = `${hm(sm === 1440 ? 1439 : sm)} SGT`;
      }
    };
    const setScrub = (f) => {
      scrub = f;
      root.classList.toggle('is-scrubbing', f != null);
      scrubEl.hidden = f == null;
      render();
    };
    const fromEvent = (e) => { const r = overlay.getBoundingClientRect(); return clamp((e.clientX - r.left) / r.width); };
    overlay.addEventListener('pointermove', e => setScrub(fromEvent(e)));
    overlay.addEventListener('pointerdown', e => setScrub(fromEvent(e)));
    overlay.addEventListener('pointerleave', () => setScrub(null));
    overlay.addEventListener('keydown', e => {
      const cur = scrub == null ? (((new Date().getUTCHours() * 60 + new Date().getUTCMinutes()) + SGT) % 1440) / 1440 : scrub;
      if (e.key === 'ArrowRight') { e.preventDefault(); setScrub(clamp(cur + 30 / 1440)); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); setScrub(clamp(cur - 30 / 1440)); }
      if (e.key === 'Escape') setScrub(null);
    });
    overlay.addEventListener('blur', () => setScrub(null));
    layout(); render();
    setInterval(() => { if (scrub == null) render(); }, 15000);
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('is-in')));
  });

  /* ---- Services: one transaction, followed through the suite ------------ */
  $$('[data-journey]').forEach(root => {
    const svg = $('svg', root); if (!svg) return;
    const run = $('.jpath--run', svg), pulse = $('.jpulse', svg);
    const nodes = $$('.jnode', root), caps = $$('.flow__cap-item', root), items = $$('.jlist li', root);
    const len = run.getTotalLength();
    run.style.setProperty('--len', len);
    // Where each stop sits along the path
    const at = nodes.map(n => {
      const x = parseFloat(n.dataset.x), y = parseFloat(n.dataset.y);
      let best = 0, bd = 1e9;
      for (let l = 0; l <= len; l += 4) { const p = run.getPointAtLength(l); const d = (p.x - x) ** 2 + (p.y - y) ** 2; if (d < bd) { bd = d; best = l; } }
      return best;
    });
    let active = 0, pinned = false, progress = 0;
    const show = (i, upto) => {
      active = i;
      nodes.forEach((n, j) => { n.classList.toggle('is-active', j === i); n.classList.toggle('is-done', j <= upto); });
      caps.forEach((c, j) => c.classList.toggle('is-active', j === i));
      items.forEach((c, j) => c.classList.toggle('is-active', j === i));
    };
    const place = (l) => {
      const p = run.getPointAtLength(l);
      if (pulse) { pulse.setAttribute('cx', p.x); pulse.setAttribute('cy', p.y); }
      run.style.setProperty('--off', len - l);
    };
    const nearest = (l) => { let k = 0; at.forEach((a, j) => { if (l >= a - 2) k = j; }); return k; };
    const link = $('.link-arrow', root);
    nodes.forEach((n, i) => {
      const pin = () => { pinned = true; progress = at[i] / len; place(at[i]); show(i, i); };
      n.addEventListener('pointerenter', pin);
      n.addEventListener('focus', pin);
      n.addEventListener('click', pin);
    });
    root.addEventListener('pointerleave', () => { pinned = false; });
    $('.flow__plot', root).addEventListener('pointerleave', () => { pinned = false; });
    if (link) link.addEventListener('click', () => {
      const b = $$('#suite .sv__item button')[active]; if (b) b.click();
    });
    items.forEach((li, i) => li.addEventListener('click', () => show(i, i)));
    place(at[0]); show(0, 0);
  });

  /* ---- Video: still picture only when motion is reduced --- */
  $$('video[data-vid]').forEach(v => {
    if (reduceMotion) { v.removeAttribute('autoplay'); v.pause(); return; }
    // some browsers skip autoplay for a film further down the page: start it when it is on screen
    new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); })).observe(v);
    v.addEventListener('canplay', () => { const r = v.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) v.play().catch(() => {}); });
  });

  /* ---- Silk wave (canvas) ---------------------------------------------- */
  $$('canvas[data-wave]').forEach(cv => {
    const ctx = cv.getContext('2d'); if (!ctx) return;
    const red = cv.dataset.wave === 'red', light = cv.dataset.wave === 'light';
    let W = 0, H = 0, dpr = 1, raf = 0, visible = true;
    const N = 70;
    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const r = cv.getBoundingClientRect(); W = r.width; H = r.height;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = (t) => {
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, W, H);
      if (red) {
        const g = ctx.createLinearGradient(0, 0, W, 0);
        g.addColorStop(0, '#B80000'); g.addColorStop(.55, '#E60000'); g.addColorStop(1, '#F21212');
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      }
      const base = red ? .78 : light ? .62 : .68, spread = red ? .26 : light ? 1.15 : .4, amp = H * (red ? .07 : .1);
      const step = Math.max(6, W / 160);
      for (let pass = 0; pass < (red ? 2 : 1); pass++) {
        const dark = red && pass === 0;
        ctx.globalCompositeOperation = dark || light ? 'source-over' : 'lighter';
        const g = ctx.createLinearGradient(0, 0, W, 0);
        if (dark) { g.addColorStop(0, 'rgba(70,0,0,0)'); g.addColorStop(.5, 'rgba(70,0,0,.55)'); g.addColorStop(1, 'rgba(40,0,0,.8)'); }
        else if (red) { g.addColorStop(0, 'rgba(255,150,150,0)'); g.addColorStop(.55, 'rgba(255,170,170,.5)'); g.addColorStop(1, 'rgba(255,255,255,.95)'); }
        else if (light) { g.addColorStop(0, 'rgba(230,0,0,0)'); g.addColorStop(.3, 'rgba(230,0,0,.55)'); g.addColorStop(.62, 'rgba(230,0,0,1)'); g.addColorStop(1, 'rgba(204,0,0,1)'); }
        else { g.addColorStop(0, 'rgba(150,0,0,0)'); g.addColorStop(.3, 'rgba(230,0,0,.8)'); g.addColorStop(.62, 'rgba(255,40,35,1)'); g.addColorStop(.85, 'rgba(255,170,150,1)'); g.addColorStop(1, 'rgba(255,236,230,1)'); }
        ctx.strokeStyle = g; ctx.fillStyle = g; ctx.lineWidth = dark ? 1.6 : 1.4;
        const yAt = (x, s, k) => {
          const u = x / W;
          const c = H * base + Math.sin(u * 2.3 + t * .22) * amp + Math.sin(u * 5.1 + t * .37 + 1.3) * amp * .35 - u * H * .16;
          const open = .35 + .65 * Math.pow(Math.sin(u * 3.2 + t * .3 + (dark ? 0 : 1.7)) * .5 + .5, 1.5);
          return c + s * H * spread * open + Math.sin(u * 4.2 + k * .11 + t * .5) * H * .018 * (.5 + Math.abs(s));
        };
        if (!dark && !light) { /* on white the solid band has hard edges: lines only */
          ctx.globalAlpha = red ? .22 : .38; ctx.beginPath();
          for (let x = -step; x <= W + step; x += step) { const y = yAt(x, -.42, 0); x <= -step + .1 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
          for (let x = W + step; x >= -step; x -= step) ctx.lineTo(x, yAt(x, .42, N));
          ctx.closePath(); ctx.fill();
        }
        for (let k = 0; k < N; k++) {
          const s = k / (N - 1) - .5;
          ctx.globalAlpha = light ? .5 * Math.pow(Math.cos(s * Math.PI), 1.6) : (dark ? .4 : .3) * (1 - Math.abs(s) * 1.1);
          ctx.beginPath();
          for (let x = -step; x <= W + step; x += step) { const y = yAt(x, s, k); x <= -step + .1 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    };
    const loop = (now) => { raf = 0; if (!visible) return; draw(now / 1000); raf = requestAnimationFrame(loop); };
    size(); draw(2.5);
    new ResizeObserver(() => { size(); draw(2.5); }).observe(cv);
    if (reduceMotion) return;
    new IntersectionObserver(es => es.forEach(e => { visible = e.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(loop); }), { threshold: 0 }).observe(cv);
  });

  /* ---- Locations: live office hours + contact form -------------------- */
  const offs = $$('.off[data-tz]');
  if (offs.length) {
    const upd = () => {
      const now = new Date();
      offs.forEach(o => {
        const parts = new Intl.DateTimeFormat('en-GB', { timeZone: o.dataset.tz, hour: '2-digit', minute: '2-digit', hour12: false, weekday: 'short' }).formatToParts(now);
        const g = t => parts.find(p => p.type === t).value;
        const mins = (parseInt(g('hour'), 10) % 24) * 60 + parseInt(g('minute'), 10), wk = g('weekday');
        const open = !['Sat', 'Sun'].includes(wk) && mins >= 540 && mins < 1020;
        $('[data-time]', o).textContent = g('hour') + ':' + g('minute');
        $('[data-state]', o).textContent = open ? 'Open now' : (['Sat', 'Sun'].includes(wk) ? 'Closed for the weekend' : 'Closed now');
        o.classList.toggle('is-open', open);
      });
    };
    const clocks = () => $$('[data-now]').forEach(c => { c.textContent = new Intl.DateTimeFormat('en-GB', { timeZone: c.dataset.now, hour: '2-digit', minute: '2-digit' }).format(new Date()) + ' now'; });
    const all = () => { upd(); clocks(); };
    all(); setInterval(all, 30000);
  }
  /* ---- Contact: one question at a time -------------------------------- */
  const cf = $('#cform');
  if (cf) {
    const qs = $$('.ask1', cf), st = $('#cf-status'), back = $('[data-back]', cf), next = $('[data-next]', cf), bar = $('.cform__bar i', cf), count = $('.cform__count', cf);
    const val = n => { const f = cf.elements[n]; return (f.value || '').trim(); };
    const names = qs.map(q => q.dataset.q);
    let i = 0, sent = false, toReview = false;
    const problem = () => {
      const n = names[i];
      if (n === 'review') return '';
      if (n === 'email') return /^\S+@\S+\.\S+$/.test(val(n)) ? '' : 'Enter a valid work email, like name@company.com.';
      if (val(n)) return '';
      return { name: 'Tell us your name to continue.', msg: 'A sentence or two is enough.' }[n] || 'Choose one to continue.';
    };
    const show = (k, focus = true) => {
      i = k;
      qs.forEach((q, j) => { q.hidden = j !== k; });
      const last = qs.length - 1;
      st.textContent = '';
      back.hidden = k === 0;
      next.textContent = k === last ? 'Send enquiry' : 'Continue';
      count.textContent = k === last ? 'Check your answers' : `Question ${k + 1} of ${last}`;
      bar.style.transform = `scaleX(${k / last})`;
      const first = val('name').split(/\s+/)[0];
      $$('[data-first]', cf).forEach(e => { e.textContent = (first ? `${e.dataset.first}, ${first}` : e.dataset.first) + '.'; });
      if (k === last) $$('[data-out]', cf).forEach(e => { e.textContent = val(e.dataset.out); });
      if (focus) ($('input:checked', qs[k]) || $('input:not([type=radio]),textarea', qs[k]) || $('legend', qs[k])).focus({ preventScroll: true });
    };
    const go = () => {
      const p = problem(), f = $('input,textarea', qs[i]);
      if (f) f.setAttribute('aria-invalid', String(!!p));
      if (p) { st.textContent = p; if (f) f.focus(); return; }
      if (i < qs.length - 1) { const k = toReview ? qs.length - 1 : i + 1; toReview = false; show(k); return; }
      sent = true;
      cf.classList.add('is-done');
      $('.cform__done h3', cf).focus();
    };
    cf.classList.add('is-steps');
    cf.addEventListener('submit', e => { e.preventDefault(); if (!sent) go(); });
    back.addEventListener('click', () => { toReview = false; show(i - 1); });
    // a tap on an answer moves on by itself; arrow keys only move the choice (their click has no pointer detail)
    cf.addEventListener('click', e => { if (e.target.closest('.pick') && e.detail) setTimeout(() => { if (problem() === '' && names[i] !== 'review') go(); }, 260); });
    $$('[data-edit]', cf).forEach(b => b.addEventListener('click', () => { show(names.indexOf(b.dataset.edit)); toReview = true; }));
    $('[data-again]', cf).addEventListener('click', () => { cf.reset(); sent = false; toReview = false; cf.classList.remove('is-done'); show(0); });
    show(0, false);
  }
})();
