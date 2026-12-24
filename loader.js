/* Preloader: the name of the page you are going to, and a short line that fills while it gets ready.
   The name then glides into place as that page's real title. script.js calls close() when a move starts and open() when the new page is ready. */
window.Loader = (() => {
  const box = document.getElementById("loader"), name = box.querySelector(".cl-name"), cap = box.querySelector(".cl-cap");
  const TITLE = { work: "#work h2 .on-work", case: "#case section.k-hero .k-ht" };
  const root = document.documentElement;
  let kind = "home", run = 0, held = [], risen, glideMs = 700;

  /* the words shown here are set exactly like the real ones, so the hand-over is invisible: same font, same size, letters on letters */
  const FONT = ["fontFamily", "fontSize", "fontStyle", "fontWeight", "letterSpacing", "lineHeight", "fontFeatureSettings", "color", "textTransform"];
  const dress = (e, like) => { e.style.cssText = ""; const c = like && getComputedStyle(like); if (c) FONT.forEach(p => { e.style[p] = c[p]; }); };
  const ink = e => { const t = document.createTreeWalker(e, NodeFilter.SHOW_TEXT, n => n.data.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP).nextNode(), r = document.createRange(); r.selectNodeContents(t || e); return r.getBoundingClientRect(); };
  const px = v => Math.round(v * devicePixelRatio) / devicePixelRatio; /* whole screen pixels */
  /* one browser-run animation, so it stays smooth while the page is busy with its pictures */
  const land = (e, to, ms, still) => {
    to.classList.add("cl-still", "cl-wait"); const b = ink(to), off = (v, p) => v - p - px(v - p); let a = ink(e); /* measured with its own entrance switched off */
    /* take up the title's own fraction of a pixel first: Safari draws the letters a pixel lower without it */
    const x = off(b.left, a.left), y = off(b.top, a.top); e.style.margin = `${y}px ${-x}px ${-y}px ${x}px`; a = ink(e);
    e.animate([{ transform: "translate3d(0,0,0)", opacity: 1 }, { transform: `translate3d(${px(b.left - a.left)}px,${px(b.top - a.top)}px,0)`, opacity: 1 }], { duration: ms, easing: "cubic-bezier(.65,0,.1,1)", fill: "both" })
      .finished.then(() => { if (!still()) return; to.classList.remove("cl-wait"); e.style.visibility = "hidden"; }, () => {});
  };
  /* Home has no title with the name in it: it makes the same glide as "All work.", then gives its place to the greeting */
  const glide = (e, x, y) => e.animate([{ transform: "none", opacity: 1 }, { opacity: 1, offset: .45 }, { opacity: 0, offset: .85 }, { transform: `translate(${px(x)}px,${px(y)}px)`, opacity: 0 }], { duration: glideMs, easing: "cubic-bezier(.65,0,.1,1)", fill: "both" });
  const hello = () => { const h = document.querySelector(".intro .hello"), r = h.getBoundingClientRect(), t = parseFloat((getComputedStyle(h).translate.split(" ")[1])) || 0; return r.height && r.bottom > 0 && r.top < innerHeight ? { left: r.left, top: r.top - t } : null; };
  /* the line under the name fills while the page gets ready, waits near the end if it is slow, and completes when it opens */
  const bar = box.querySelector(".cl-bar"), fill = bar.firstChild;
  const fillUp = (ms, delay) => { bar.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay, fill: "both" }); fill.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(.92)" }], { duration: ms, delay, easing: "cubic-bezier(.3,.1,.3,1)", fill: "both" }); };
  const fillEnd = () => { const at = getComputedStyle(fill).transform; [bar, fill].forEach(e => e.getAnimations().forEach(a => a.cancel())); fill.animate([{ transform: at }, { transform: "none" }], { duration: 160, easing: "ease-out", fill: "both" }); bar.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, delay: 120, fill: "both" }); };
  const fillReset = () => [bar, fill].forEach(e => e.getAnimations().forEach(a => a.cancel()));
  /* on the first visit the words wait for their own font, or they would change shape in view */
  const fonts = () => Promise.race([new Promise(r => { const i = document.querySelector('link[rel="stylesheet"][href*="fonts.googleapis"]'); !i || i.media === "all" ? r() : (i.onload = i.onerror = () => { i.media = "all"; r(); }); })
    .then(() => Promise.all([document.fonts.load("500 40px Geist"), document.fonts.load('italic 400 40px "Instrument Serif"')])), new Promise(r => setTimeout(r, 1500))]);
  const CAP = { work: "#workCount" };
  const wait = ms => new Promise(r => setTimeout(r, ms));

  const close = (k, html, sub, first) => {
    const id = ++run; kind = k; glideMs = first ? 700 : 520;
    held.forEach(e => e.classList.remove("cl-wait"));
    box.classList.remove("done"); root.classList.add("case-out");
    if (!first) root.classList.add("cl-nav"); /* the header stays where it is from now on */
    [name, cap].forEach(e => e.getAnimations().forEach(a => a.cancel()));
    fillReset(); name.innerHTML = `<span style="transform:translateY(105%)">${html}</span>`; cap.textContent = sub; dress(name, kind !== "case" && document.querySelector(TITLE.work)); dress(cap, kind !== "case" && document.querySelector(CAP.work));
    const d = first ? 0 : 200, up = first ? 480 : 360; /* the old page has faded by then */
    const go = first ? fonts() : Promise.resolve();
    risen = go.then(() => {
      if (id !== run) return;
      const wrap = name.parentElement; wrap.style.top = px((innerHeight - name.offsetHeight) / 2) + "px"; /* whole pixels, so the letters are drawn the same standing and moving */
      fillUp(first ? 700 : 340, d);
      cap.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, delay: d, fill: "both" });
      return name.firstChild.animate([{ transform: "translateY(105%)" }, { transform: "none" }], { duration: up, delay: d, easing: "cubic-bezier(.2,.7,.1,1)", fill: "both" }).finished.catch(() => {});
    });
    return wait(first ? 0 : 260).then(() => id === run);
  };

  const inView = e => { const r = e && e.getBoundingClientRect(); return r && r.width && r.height && r.bottom > 0 && r.top < innerHeight; };
  /* the name has finished rising; leaving earlier would send it to the wrong height */
  const ready = () => risen;
  const open = () => {
    const id = run, title = document.querySelector(TITLE[kind]);
    held.forEach(e => e.classList.remove("cl-still")); held = [];
    root.classList.remove("case-out"); box.classList.add("done"); fillEnd();
    const ct = document.querySelector(CAP[kind]), top = kind === "home" ? hello() : null;
    if (inView(ct)) { held.push(ct); land(cap, ct, glideMs, () => id === run); } else if (top !== null) glide(cap, top.left - ink(cap).left, top.top - ink(name).top); else cap.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: "both" });
    if (inView(title)) { held.push(title); land(name, title, glideMs, () => id === run); }
    else if (top !== null) glide(name, top.left - ink(name).left, top.top - ink(name).top);
    else name.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: "both" });
  };
  return { close, open, ready };
})();
