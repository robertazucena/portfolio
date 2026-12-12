/* Portfolio sound layer: synthesized UI sounds + a calm ambient pad (Web Audio, no files).
   On by default, remembered per visitor; the nav switch turns everything off. */
(() => {
  "use strict";
  const KEY = "ra-sound-2";
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  let on = true;
  try { on = localStorage.getItem(KEY) !== "off"; } catch (e) {}
  const save = (v) => { try { localStorage.setItem(KEY, v); } catch (e) {} };
  let unlocked = false, ctx = null, master = null, ui = null, amb = null, lastHover = 0, lastHoverEl = null;

  const audio = () => {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -10; comp.ratio.value = 6;
      comp.connect(ctx.destination);
      master = ctx.createGain(); master.gain.value = 1.7; master.connect(comp);
      ui = ctx.createGain(); ui.gain.value = 1; ui.connect(master);
      amb = ctx.createGain(); amb.gain.value = 0.0001; amb.connect(master);
      ctx.onstatechange = () => { if (ctx.state === "running") ambStart(); };
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  };

  // One short enveloped tone. f = start Hz, f2 = end Hz (glide), d = seconds, v = peak volume.
  const tone = (f, { f2 = f, d = 0.08, v = 0.12, type = "sine", at = 0 } = {}) => {
    const c = audio(); if (!c || !(unlocked || c.state === "running")) return;
    const t = c.currentTime + at, o = c.createOscillator(), g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (f2 !== f) o.frequency.exponentialRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g).connect(ui);
    o.start(t); o.stop(t + d + 0.02);
  };

  // Filtered noise puff for page changes.
  const whoosh = (up = true) => {
    const c = audio(); if (!c || !(unlocked || c.state === "running")) return;
    const d = 0.32, t = c.currentTime, n = c.createBufferSource(), b = c.createBuffer(1, c.sampleRate * d, c.sampleRate);
    const data = b.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const bp = c.createBiquadFilter(), g = c.createGain();
    bp.type = "bandpass"; bp.Q.value = 1.2;
    bp.frequency.setValueAtTime(up ? 500 : 2200, t);
    bp.frequency.exponentialRampToValueAtTime(up ? 2200 : 500, t + d);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.3, t + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    n.buffer = b; n.connect(bp).connect(g).connect(ui); n.start(t);
  };

  const GESTURES = ["pointerdown", "mousedown", "touchstart", "touchend", "keydown", "click"];
  // Unlock audio on the very first gesture (Safari/iOS need a sound started inside it).
  const unlock = () => {
    unlocked = true;
    const c = audio(); if (!c) return;
    if (c.resume) c.resume().then(ambStart, () => {});
    const b = c.createBufferSource(); b.buffer = c.createBuffer(1, 1, 22050); b.connect(c.destination); b.start(0);
    ambStart();
    GESTURES.forEach((t) => removeEventListener(t, unlock, true));
  };
  GESTURES.forEach((t) => addEventListener(t, unlock, true));

  const S = {
    hover: () => tone(1800, { d: 0.04, v: 0.07, type: "triangle" }),
    // What I bring rows flip to ink: a soft low thock with a faint shimmer above it.
    row: () => { tone(330, { f2: 220, d: 0.16, v: 0.22 }); tone(1320, { d: 0.12, v: 0.05, type: "triangle", at: 0.02 }); },
    click: () => tone(620, { f2: 400, d: 0.09, v: 0.35, type: "triangle" }),
    open:  () => { tone(440, { d: 0.12, v: 0.25 }); tone(660, { d: 0.16, v: 0.25, at: 0.07 }); },
    close: () => { tone(660, { d: 0.12, v: 0.25 }); tone(440, { d: 0.16, v: 0.25, at: 0.07 }); },
    success: () => { tone(784, { d: 0.14, v: 0.25 }); tone(1047, { d: 0.14, v: 0.25, at: 0.08 }); tone(1319, { d: 0.3, v: 0.25, at: 0.16 }); },
    tick: (p) => tone(520 + p * 6, { d: 0.05, v: 0.12, type: "triangle" }),
    arrive: () => { [261.63, 392.0, 523.25, 659.25].forEach((f, i) => tone(f, { d: 1.4, v: 0.16, at: i * 0.09 })); whoosh(true); },
    page: () => whoosh(true),
    back: () => whoosh(false),
  };
  const play = (name, arg) => { if (on) S[name](arg); };

  /* Ambient pad: slow, warm chords (Fmaj9, Am7, Dm9, Bbmaj7), soft-filtered,
     with an echo for space. Quiet under the UI sounds, like a studio room tone. */
  const CHORDS = [[87.31, 261.63, 329.63, 392.0, 440.0], [110.0, 261.63, 329.63, 392.0, 493.88],
                  [73.42, 220.0, 261.63, 349.23, 329.63], [58.27, 233.08, 293.66, 349.23, 440.0]];
  const BAR = 9; // seconds per chord
  let ambTimer = null, ambIdx = 0, ambFx = null;
  const ambChain = () => {
    if (ambFx) return ambFx;
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 1100; lp.Q.value = 0.4;
    const lfo = ctx.createOscillator(), lfoG = ctx.createGain();
    lfo.frequency.value = 0.04; lfoG.gain.value = 450; lfo.connect(lfoG).connect(lp.frequency); lfo.start();
    const dl = ctx.createDelay(2), fb = ctx.createGain(), wet = ctx.createGain();
    dl.delayTime.value = 0.62; fb.gain.value = 0.42; wet.gain.value = 0.5;
    lp.connect(amb); lp.connect(dl); dl.connect(fb).connect(dl); dl.connect(wet).connect(amb);
    return (ambFx = lp);
  };
  const ambChord = () => {
    const into = ambChain(), t = ctx.currentTime, life = BAR * 1.6;
    CHORDS[ambIdx++ % CHORDS.length].forEach((f, i) => {
      [-5, 5].forEach((cents) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = i === 0 ? "sine" : "triangle";
        o.frequency.value = f; o.detune.value = cents;
        const peak = i === 0 ? 0.09 : 0.035;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(peak, t + 3.5);
        g.gain.setValueAtTime(peak, t + life - 5);
        g.gain.exponentialRampToValueAtTime(0.0001, t + life);
        o.connect(g).connect(into); o.start(t); o.stop(t + life + 0.1);
      });
    });
  };
  const ambStart = () => {
    if (!on || ambTimer || !audio() || !(unlocked || ctx.state === "running")) return;
    amb.gain.cancelScheduledValues(ctx.currentTime);
    amb.gain.setTargetAtTime(0.72, ctx.currentTime, 1.2);
    ambChord(); ambTimer = setInterval(ambChord, BAR * 1000);
  };
  const ambStop = () => {
    if (!ambTimer) return;
    clearInterval(ambTimer); ambTimer = null;
    amb.gain.cancelScheduledValues(ctx.currentTime);
    amb.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.4);
  };
  document.addEventListener("visibilitychange", () => (document.hidden ? ambStop() : ambStart()));

  const INTERACTIVE = "a,button,[role=button],summary,label,input,select,textarea,[data-sound]";

  // Clicks: specific actions first, generic click otherwise.
  document.addEventListener("click", (e) => {
    const el = e.target.closest(INTERACTIVE);
    if (!el || el.id === "soundBtn") return;
    if (el.id === "copyEmail") return play("success");
    if (el.id === "menuBtn") return play(el.getAttribute("aria-expanded") === "true" ? "close" : "open");
    const href = el.getAttribute("href") || "";
    if (href.startsWith("#") && href.length > 1) return play(routeSound(href));
    play("click");
  }, true);

  // Hover: fine pointers only, throttled, once per element.
  const ROWS = ".exp-list li";
  if (fine) document.addEventListener("pointerover", (e) => {
    const el = e.target.closest(INTERACTIVE + "," + ROWS);
    if (!el || el === lastHoverEl) return;
    lastHoverEl = el;
    const now = performance.now();
    if (now - lastHover < 70) return;
    lastHover = now;
    if (ctx) play(el.matches(ROWS) ? "row" : "hover"); // only after the first click has unlocked audio
  });
  document.addEventListener("pointerout", (e) => {
    if (lastHoverEl && !lastHoverEl.contains(e.relatedTarget)) lastHoverEl = null;
  });

  // Route sounds. The site routes with pushState (no hashchange), so clicks decide here:
  // a hash with no matching section is a case study (rise), leaving a case study falls.
  const isCase = (h) => h.length > 1 && !document.getElementById(decodeURIComponent(h.slice(1)));
  const inCase = () => { const c = document.getElementById("case"); return !!c && !c.hidden; };
  const routeSound = (href) => (isCase(href) ? "page" : inCase() ? "back" : "click");
  // Browser back/forward.
  addEventListener("popstate", () => play(isCase(location.hash) ? "page" : "back"));

  // Keyboard: Escape closes things.
  addEventListener("keydown", (e) => { if (e.key === "Escape") play("close"); });

  /* Preloader: a rising tick every 10% of the count, then a soft open chord as it lifts.
     Chrome only lets a page play sound once the visitor has clicked or pressed a key, so on a
     first visit this stays silent; it plays when the browser already allows sound. */
  const ld = document.getElementById("loader"), ldNum = document.getElementById("ldNum");
  if (ld) {
    let step = -1;
    if (ldNum) new MutationObserver(() => {
      const p = parseInt(ldNum.textContent, 10) || 0, k = Math.floor(p / 10);
      if (k > step) { step = k; play("tick", p); }
    }).observe(ldNum, { childList: true, characterData: true, subtree: true });
    let wasDone = ld.classList.contains("done");
    new MutationObserver(() => {
      const done = ld.classList.contains("done");
      if (done && !wasDone) play("arrive");
      if (!done && wasDone) step = -1; // loader runs again on a route change
      wasDone = done;
    }).observe(ld, { attributes: true, attributeFilter: ["class"] });
  }

  // Try to start right away; if the browser blocks it, the first gesture starts it.
  if (on) audio();

  // Nav switch.
  const btn = document.createElement("button");
  btn.id = "soundBtn"; btn.type = "button"; btn.className = "sound-btn";
  const paint = () => {
    btn.setAttribute("aria-pressed", String(on));
    btn.setAttribute("aria-label", on ? "Sound on, turn off" : "Sound off, turn on");
    btn.title = on ? "Sound on" : "Sound off";
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/>' +
      (on ? '<path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>' : '<path d="m16 9 5 6"/><path d="m21 9-5 6"/>') + "</svg>";
  };
  btn.addEventListener("click", () => {
    on = !on;
    save(on ? "on" : "off");
    paint();
    if (on) { S.open(); ambStart(); } else ambStop();
  });
  paint();
  const navR = document.querySelector(".nav-r");
  if (navR) navR.insertBefore(btn, navR.firstChild);
})();
