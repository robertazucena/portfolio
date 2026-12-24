/* Home headline: "complexity" arrives tangled and falls into order as "simple." lands.
   Pointing at (or tapping) "complexity" loosens it again; pointing at "simple." puts it straight.
   script.js calls h1._replay() on every return to Home. Reduced motion: the finished headline, no script. */
(() => {
  const h1 = document.querySelector(".intro-h"), word = h1 && h1.querySelector(".cx");
  if (!word || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const simple = h1.querySelector(".it"), line = word.parentElement;
  // where each letter of "complexity" sits when tangled: x and y in em, turn in degrees
  const MESS = [[.16, -.1, -24], [-.12, .13, 18], [.1, -.12, 14], [-.2, .1, -32], [-.04, -.12, 34], [-.16, -.14, -20], [.14, .12, 30], [.2, -.1, -36], [-.18, .08, 24], [-.26, -.08, -18]];

  h1.setAttribute("aria-label", h1.textContent.replace(/\s+/g, " ").trim());
  const letters = [...word.textContent].map((c, i) => {
    const e = document.createElement("span");
    e.className = "lt"; e.textContent = c; e.setAttribute("aria-hidden", "true");
    return { e, mess: MESS[i % MESS.length], goal: 0, p: [0, 0, 0], v: [0, 0, 0] };
  });
  word.replaceChildren(...letters.map(l => l.e));

  let raf = 0, last = 0, timers = [];
  const paint = l => { l.e.style.transform = `translate(${l.p[0].toFixed(4)}em,${l.p[1].toFixed(4)}em) rotate(${l.p[2].toFixed(2)}deg)`; };
  const tick = now => {
    let busy = false, left = Math.min(48, now - last) / 1000; last = now;
    for (; left > 0; left -= .008) {
      const dt = Math.min(.008, left);
      for (const l of letters) for (let k = 0; k < 3; k++) { // spring with one small overshoot
        l.v[k] += ((l.mess[k] * l.goal - l.p[k]) * 260 - l.v[k] * 20) * dt;
        l.p[k] += l.v[k] * dt;
      }
    }
    for (const l of letters) {
      const moving = l.p.some((p, k) => { const s = k < 2 ? .0005 : .05; return Math.abs(l.mess[k] * l.goal - p) > s || Math.abs(l.v[k]) > s * 10; });
      if (moving) busy = true; else { l.p = l.mess.map(m => m * l.goal); l.v = [0, 0, 0]; }
      paint(l);
    }
    raf = busy ? requestAnimationFrame(tick) : 0;
  };
  const run = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const clear = () => { timers.forEach(clearTimeout); timers = []; };
  const after = (ms, f) => timers.push(setTimeout(f, ms));
  const tangle = amount => { clear(); letters.forEach(l => l.goal = amount); run(); };
  const settle = (step = 0) => { clear(); letters.forEach((l, i) => after(i * step, () => { l.goal = 0; run(); })); };

  const intro = () => { h1.classList.remove("wait"); settle(32); };
  const prepare = () => {
    clear(); cancelAnimationFrame(raf); raf = 0;
    h1.classList.add("play", "wait");
    letters.forEach(l => { l.goal = 1; l.p = [...l.mess]; l.v = [0, 0, 0]; paint(l); });
    after(6000, intro); // in case the entrance never reports its start
  };
  line.addEventListener("animationstart", e => { if (e.target === line && h1.classList.contains("wait")) { clear(); after(650, intro); } });
  h1._replay = () => {
    prepare();
    const lines = h1.querySelectorAll(".ln>span");
    lines.forEach(s => s.style.animation = "none"); h1.offsetWidth; lines.forEach(s => s.style.animation = "");
  };

  const ready = () => !h1.classList.contains("wait");
  word.addEventListener("pointerenter", e => { if (e.pointerType === "mouse" && ready()) tangle(.7); });
  word.addEventListener("pointerleave", e => { if (e.pointerType === "mouse" && ready()) { clear(); after(700, () => settle(24)); } });
  simple.addEventListener("pointerenter", () => { if (ready()) settle(); });
  word.addEventListener("click", () => { if (ready()) { tangle(1); after(650, () => settle(24)); } });
  prepare();
})();
