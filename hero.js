/* Home headline: arrives in thin letters, then a wave of weight fills them in from left to right, ending on "people."
   Letters near the pointer thin out and fill again; a tap sends the wave out from the finger.
   script.js calls h1._replay() on every return to Home. Reduced motion: the finished headline, no script. */
(() => {
  const h1 = document.querySelector(".intro-h"), root = document.documentElement;
  if (!h1 || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const THIN = 100, FULL = 500, lines = [...h1.querySelectorAll(".ln>span")];
  h1.setAttribute("aria-label", h1.textContent.replace(/\s+/g, " ").trim());

  /* every letter keeps the place it has in the finished headline, so nothing moves sideways while the weight changes */
  const letters = [];
  const split = () => {
    const probe = h1.cloneNode(true); probe.style.cssText = "position:absolute;left:0;top:0;visibility:hidden;width:max-content;max-width:none;font-size:200px;margin:0"; probe.classList.remove("play");
    document.body.append(probe);
    const sizes = w => { probe.style.fontWeight = w; return [...probe.querySelectorAll(".ln>span")].map(s => { const t = s.firstChild, r = document.createRange(); return [...t.data].map((c, i) => { r.setStart(t, i); r.setEnd(t, i + 1); const b = r.getBoundingClientRect(); return { c, l: b.left / 200, w: b.width / 200 }; }); }); };
    const full = sizes(FULL), thin = sizes(THIN); probe.remove();
    lines.forEach((line, n) => {
      const words = []; let word;
      full[n].forEach((a, i) => {
        if (a.c === " ") { word = null; words.push(" "); return; }
        if (!word) { word = document.createElement("span"); word.className = "w"; word.setAttribute("aria-hidden", "true"); words.push(word); }
        const e = document.createElement("span"), next = full[n][i + 1]; e.className = "lt"; e.textContent = a.c;
        e.style.width = ((next ? next.l - a.l : a.w)).toFixed(4) + "em"; word.append(e);
        letters.push({ e, slack: (a.w - thin[n][i].w) / 2, v: 0, s: 0, goal: 0, shown: -1 });
      });
      line.replaceChildren(...words);
    });
  };

  let raf = 0, last = 0, timers = [];
  const paint = l => {
    const w = Math.round(THIN + (FULL - THIN) * l.v); if (w === l.shown) return;
    l.shown = w; l.e.style.fontWeight = w; l.e.style.transform = l.v > .999 ? "" : `translateX(${(l.slack * (1 - l.v)).toFixed(4)}em)`; /* a thin letter stands in the middle of its place */
  };
  const tick = now => {
    let busy = false; const dt = Math.min(48, now - last) / 1000; last = now;
    for (const l of letters) { /* glides to its weight without overshoot, the same at any frame rate */
      const k = 9, x = l.v - l.goal, c = l.s + k * x, f = Math.exp(-k * dt);
      l.v = l.goal + (x + c * dt) * f; l.s = (l.s - k * c * dt) * f;
      if (Math.abs(l.v - l.goal) < .002 && Math.abs(l.s) < .02) { l.v = l.goal; l.s = 0; } else busy = true;
      paint(l);
    }
    raf = busy ? requestAnimationFrame(tick) : 0;
  };
  const run = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const clear = () => { timers.forEach(clearTimeout); timers = []; };
  const after = (ms, f) => timers.push(setTimeout(f, ms));
  const aim = (l, goal) => { l.goal = goal; run(); };

  let waiting = true;
  const wave = () => { waiting = false; clear(); letters.forEach((l, i) => after(i * 30, () => aim(l, 1))); };
  const prepare = () => {
    clear(); cancelAnimationFrame(raf); raf = 0; waiting = true; h1.classList.add("play");
    letters.forEach(l => { l.v = l.s = l.goal = 0; paint(l); });
    after(6000, wave); /* in case the entrance never reports its start */
  };
  h1.addEventListener("animationstart", e => { if (e.target === lines[0] && waiting && root.classList.contains("ready")) { clear(); after(420, wave); } }); /* not while the preloader still covers it */
  h1._replay = () => {
    if (!letters.length) return;
    prepare();
    lines.forEach(s => s.style.animation = "none"); h1.offsetWidth; lines.forEach(s => s.style.animation = "");
  };

  /* how far every letter is from a point, in letter heights */
  const far = e => { const em = parseFloat(getComputedStyle(h1).fontSize); return letters.map(l => { const r = l.e.getBoundingClientRect(); return Math.hypot(r.left + r.width / 2 - e.clientX, r.top + r.height / 2 - e.clientY) / em; }); };
  const near = e => { if (waiting || e.pointerType !== "mouse") return; clear(); far(e).forEach((d, i) => aim(letters[i], d > 1.7 ? 1 : 1 - .5 * (1 + Math.cos(Math.PI * d / 1.7)))); };
  h1.addEventListener("pointermove", near);
  h1.addEventListener("pointerleave", () => { if (!waiting) letters.forEach(l => aim(l, 1)); });
  h1.addEventListener("click", e => { if (waiting) return; clear(); far(e).forEach((d, i) => { after(d * 90, () => aim(letters[i], 0)); after(d * 90 + 260, () => aim(letters[i], 1)); }); });

  /* the places are measured in the real font, whose stylesheet arrives on its own time; without it the headline simply stays as it is */
  const font = (tries = 100) => document.fonts.load("500 40px Geist").catch(() => []).then(f => f.length || (tries ? new Promise(r => setTimeout(r, 60)).then(() => font(tries - 1)) : 0));
  font().then(ok => {
    if (!ok) return;
    const late = root.classList.contains("ready"); split();
    if (late) { letters.forEach(l => { l.v = l.goal = 1; paint(l); }); waiting = false; } else prepare(); /* already on show: leave it finished */
  });
})();
