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
  /* the drafting table: border, pencil guides, dimensions, title block, then outline, hatching and ink. Every number is measured from the name on screen.
     The whole sheet is drawn on arrival; between pages only the guides, the outline and the width */
  const INK = { sheet: .28, quick: .5 }, INKED = "cubic-bezier(.5,0,.2,1)"; /* the last part of the time is the inking */
  const NS = "http://www.w3.org/2000/svg", board = document.createElementNS(NS, "svg"), ghost = document.createElement("span"); board.setAttribute("class", "cl-board"); ghost.className = "cl-name cl-ghost"; name.before(board, ghost);
  const draft = (html, ms, delay, live, sheet, on = { name, board, ghost }) => {
    const { name, board, ghost } = on;
    let when; const part = (from, pace) => { when = at => +(from + at * pace).toFixed(3); }; /* the order of work: sheet, guides, outline, dimensions, ink */
    const wrap = name.parentElement.getBoundingClientRect(), css = getComputedStyle(name), text = name.firstChild, g = document.createElement("canvas").getContext("2d");
    ghost.style.cssText = name.style.cssText + `;width:${name.offsetWidth}px`; ghost.innerHTML = `<span>${html}</span>` + (sheet ? `<span class="cl-hatch">${html}</span>` : "");
    g.font = `${css.fontWeight} ${css.fontSize} ${css.fontFamily}`; const up = c => g.measureText(c).actualBoundingBoxAscent, rise = g.measureText("x").fontBoundingBoxAscent, capH = up("H"), xH = up("x");
    const letters = [], walk = document.createTreeWalker(text, NodeFilter.SHOW_TEXT), R = document.createRange(); let n;
    while ((n = walk.nextNode())) for (let i = 0; i < n.data.length; i++) { if (!n.data[i].trim()) continue; R.setStart(n, i); R.setEnd(n, i + 1); const b = R.getBoundingClientRect(); letters.push({ c: n.data[i], l: b.left - wrap.left, r: b.right - wrap.left, base: b.top - wrap.top + rise }); }
    if (!letters.length) return;
    const lines = [...new Set(letters.map(a => Math.round(a.base)))], left = Math.min(...letters.map(a => a.l)), right = Math.max(...letters.map(a => a.r)), w = right - left, first = lines[0], last = lines[lines.length - 1], f = v => Math.round(v) + .5;
    const size = Math.round(parseFloat(css.fontSize)), gut = parseFloat(getComputedStyle(name.parentElement).right) || wrap.left, room = innerWidth - wrap.left - right, edge = innerWidth - 2 * wrap.left, count = letters.length;
    /* the sheet: a border inside the page margin, under the header */
    const x0 = f(gut / 2 - wrap.left), x1 = f(innerWidth - gut / 2 - wrap.left), y0 = f(document.getElementById("nav").offsetHeight - wrap.top), y1 = f(innerHeight - gut / 2 - wrap.top), wide = innerWidth > 700;
    const chain = sheet && lines.length === 1 && size >= 48, dim = f(last + capH * .34 + (on.gap || 44)), all = dim + (chain ? 30 : 0), side = f(right + 26), sq = last - first + capH * 2.1;
    const L = (x1, y1, x2, y2, c, at) => `<line class="${c}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" pathLength="1" style="--at:${when(at)}"/>`;
    const T = (x, y, t, at, c = "", a = "start") => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}" style="--at:${when(at)}">${t.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</text>`;
    const head = (x, y, dx, dy, at) => `<path class="a" d="M${x} ${y}l${dx * 7 + dy * 2} ${dy * 7 + dx * 2}l${-dy * 4} ${-dx * 4}Z" style="--at:${when(at)}"/>`; /* arrowhead, pointing at x y */
    const upright = (x, top, base, at, real = base - top) => L(x, f(top), x, f(base), "d", at) + L(x - 5, f(top), x + 5, f(top), "d", at) + L(x - 5, f(base), x + 5, f(base), "d", at + .1) + head(x, f(top), 0, 1, at + .2) + head(x, f(base), 0, -1, at + .2) + T(x + 12, (top + base) / 2 + 4, `${Math.round(real)} px`, at + .2);
    let h = "";

    if (sheet) {
    /* 1 border, a little past each corner, with centre marks and zones */
    part(0, .35);
    h += L(x0 - 6, y0, x1 + 6, y0, "f", 0) + L(x1, y0 - 6, x1, y1 + 6, "f", .04) + L(x1 + 6, y1, x0 - 6, y1, "f", .08) + L(x0, y1 + 6, x0, y0 - 6, "f", .12);
    const cols = wide ? 8 : 4, rows = 4;
    for (let i = 0; i < cols; i++) { const x = x0 + (x1 - x0) * i / cols; if (i) h += (x < x1 - 400 ? L(f(x), y1, f(x), y1 - (i * 2 === cols ? 10 : 5), "f", .1) : "") /* clear of the title block */; if (wide && gut >= 40) h += T(x + (x1 - x0) / cols / 2, y1 + 15, `${i + 1}`, .12, "k", "middle"); }
    for (let x = 0; x < x1 - x0; x += 100) { const e = Math.min(x + 100, x1 - x0), at = .04 + .2 * x / (x1 - x0); h += `<line class="t" x1="${x0 + x - .5}" y1="${y0 + 2.5}" x2="${x0 + e}" y2="${y0 + 2.5}" style="--at:${when(at)}"/>` + (x ? L(x0 + x, y0, x0 + x, y0 + 11, "f", at) + (e - x > 24 ? T(x0 + x, y0 + 23, `${x}`, at, "k", "middle") : "") : ""); } /* a ruler along the top */
    for (let i = 0; i < rows; i++) { const y = y0 + (y1 - y0) * i / rows; if (i) h += L(x0, f(y), x0 + (i * 2 === rows ? 10 : 5), f(y), "f", .1) + L(x1, f(y), x1 - (i * 2 === rows ? 10 : 5), f(y), "f", .1); if (wide && gut >= 40) h += T(x0 - 12, y + (y1 - y0) / rows / 2 + 4, "ABCD"[i], .12, "k", "middle"); }
    }

    /* 2 pencil: guides for every line of letters, the sides of each letter, compass circles with their centres */
    sheet ? part(.1, .4) : part(0, .4);
    h += lines.map(y => [0, xH, capH].map((k, i) => L(x0, f(y - k), x1, f(y - k), "g", .06 + i * .04)).join("")).join("");
    if (sheet) {
    const words = ink(cap), wordsTop = words.top - wrap.top, roof = wordsTop - 10; /* guides run up to the border, and stop either side of the small line */
    const some = letters.slice(0, wide ? 3 : 2), span = some[some.length - 1].r - some[0].l, high = roof - y0 - 34, k = Math.min(6, Math.floor(Math.min(high * .72 / capH, (wide ? (x1 - x0) * .42 : (x1 - x0) * .62) / span)));
    const dx = f(edge - span * k - (wide ? 56 : 40)), dy = f(roof - high * .2), from = x => k > 1 && x > dx - 46 ? dy + 46 : y0 + 34; /* the long guides stop below the enlarged detail */
    letters.forEach((a, i) => {
      if (a.base - lines[0] < 2) h += a.l < words.right - wrap.left + 6 ? L(f(a.l), roof, f(a.l), Math.min(roof, from(a.l)), "v", .1 + .26 * i / count) : L(f(a.l), a.base - capH * 1.2, f(a.l), from(a.l), "v", .1 + .26 * i / count);
      const at = .12 + .26 * i / count, cx = (a.l + a.r) / 2, cy = a.base - xH / 2;
      h += L(f(a.l), a.base + capH * (.3 + i % 3 * .05), f(a.l), a.base - capH * (1.24 + i % 2 * .07), "v", at);
      if (/[oecdbpqag]/.test(a.c)) h += `<circle class="v" cx="${cx}" cy="${cy}" r="${xH / 2 + 1}" pathLength="1" style="--at:${when(at + .04)}"/>` + L(cx - 3, cy, cx + 3, cy, "v", at) + L(cx, cy - 3, cx, cy + 3, "v", at);
    });
    h += `<line class="c" x1="${f(left + w / 2)}" y1="${first - capH * 1.6}" x2="${f(left + w / 2)}" y2="${dim - 8}" style="--at:${when(.4)}"/>`;

    /* the first letters again, enlarged in the empty top of the sheet: pencil only, so the name is the one thing in ink */
    if (k > 1) {
      const X = v => dx + (v - some[0].l) * k, far = X(some[some.length - 1].r);
      part(.1, .45); h += `<g class="q">` + [0, xH, capH].map((v, i) => L(dx - 40, f(dy - v * k), x1, f(dy - v * k), "g", .14 + i * .04)).join("");
      some.forEach((a, i) => { const at = .18 + i * .06; h += L(f(X(a.l)), y0 + 34, f(X(a.l)), dy + 22, "v", at) + `<text class="big" x="${X(a.l)}" y="${dy}" style="--at:${when(at + .04)};--len:${size * k * 12};font:${css.fontWeight} ${size * k}px ${css.fontFamily.replace(/"/g, "'")}">${a.c.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</text>`;
        if (/[oecdbpqag]/.test(a.c)) { const cx = X((a.l + a.r) / 2), cy = dy - xH * k / 2, q = xH * k / 2; h += `<circle class="v" cx="${cx}" cy="${cy}" r="${q}" pathLength="1" style="--at:${when(at + .1)}"/>` + L(cx - q - 12, cy, cx + q + 12, cy, "v", at + .1) + L(cx, cy - q - 12, cx, cy + q + 12, "v", at + .1); }
        h += L(f(X(a.l)) - 3, dy + 25, f(X(a.l)) + 3, dy + 19, "d", at + .2) + T((X(a.l) + X(a.r)) / 2, dy + 37, `${Math.round(a.r - a.l)}`, at + .26, "s", "middle"); });
      h += L(f(far), y0 + 34, f(far), dy + 22, "v", .4) + L(f(far) - 3, dy + 25, f(far) + 3, dy + 19, "d", .5) + L(dx, dy + 22, f(far), dy + 22, "d", .3) + T(dx, dy - capH * k - 12, `Detail, scale ${k}:1`, .34) + (wide ? upright(f(far + 14), dy - capH * k, dy, .4, capH) : "") + "</g>";
    }
    }

    /* 3 dimensions: each letter, then the whole width on a graduated scale, then the heights and one radius */
    sheet ? part(.42, .3) : part(.1, .4); const count0 = when(.25); h += T(left + w / 2, all + 18, "0 px", .25, "n", "middle"); /* counts up as the line is drawn */
    h += [left, right].map((x, i) => L(f(x), dim - 14, f(x), all + 9, "v", .22 + i * .2)).join("");
    if (chain) { h += L(f(left), dim, f(right), dim, "d", .22); letters.forEach((a, i) => { const at = .24 + .34 * i / count; h += L(f(a.l) - 3, dim + 3, f(a.l) + 3, dim - 3, "d", at) + (a.r - a.l > 14 ? T((a.l + a.r) / 2, dim + 13, `${Math.round(a.r - a.l)}`, at + .04, "s", "middle") : ""); }); h += L(f(right) - 3, dim + 3, f(right) + 3, dim - 3, "d", .58); }
    h += L(f(left), all, f(right), all, "d", .25) + head(f(left), all, 1, 0, .4) + head(f(right), all, -1, 0, .6);
    for (let x = 10; x < w; x += 10) h += L(f(left + x), all, f(left + x), all - (x % 50 ? 4 : 8), "d", .25 + .35 * x / w);
    if (sheet) {
    if (room > 150) h += upright(side, first - capH, last, .36);
    if (room > 420) h += upright(side + 76, last - xH, last, .44) + T(edge, f(first - capH) - 7, "cap height", .3, "", "end") + T(edge - 96, f(first - xH) + 15, "x-height", .35, "", "end") + T(edge, f(last) + 16, "baseline", .4, "", "end");
    const o = letters.filter(a => /[oecdbpqag]/.test(a.c) && a.base === letters[count - 1].base).pop();
    if (o) { const cx = (o.l + o.r) / 2, cy = o.base - xH / 2; h += L(cx, cy, cx + xH, cy + xH, "d", .5) + T(cx + xH + 5, cy + xH + 6, `r ${Math.round(xH / 2)}`, .56); }

    /* 4 title block in the corner of the border, and the notes; left out where the drawing needs the room */
    const tw = Math.min(400, x1 - x0), bx = x1 - tw, u = tw / 374, top = y1 - 80, sub = cap.textContent, now = new Date(), two = v => String(v).padStart(2, "0");
    part(0, .35);
    if (tw > 330 && top > all + 34) {
      const cell = (x, y, cw, k, v, at) => T(x + 8, y + 15, k, at, "k") + T(x + 8, y + 31, v, at + .05) + (x > bx ? L(x, y, x, y + 40, "f", at) : "");
      h += L(bx, y1, bx, top - 6, "f", .14) + L(bx - 6, top, x1, top, "f", .14) + L(bx, top + 40, x1, top + 40, "f", .18)
        + cell(bx, top, 0, "Title", text.textContent.trim(), .22) + cell(bx + 298 * u, top, 0, "Sheet", (sub.match(/\d+ \/ \d+/) || [kind === "home" ? "Cover" : "Index"])[0], .28)
        + cell(bx, top + 40, 0, "Drawn by", "R. Azucena", .34) + cell(bx + 92 * u, top + 40, 0, "Scale", "1:1", .4) + cell(bx + 148 * u, top + 40, 0, "Type", `${css.fontFamily.split(",")[0].replace(/["']/g, "")} ${css.fontWeight}, ${size} px`, .46) + cell(bx + 298 * u, top + 40, 0, "Date", `${two(now.getDate())}.${two(now.getMonth() + 1)}.${two(now.getFullYear() % 100)}`, .52);
      if (wide) h += ["Notes", "1  All dimensions in pixels", "2  Drawn at full size", `3  Letter spacing ${(parseFloat(css.letterSpacing) || 0).toFixed(1).replace("-", "\u2212")} px`].map((t, i) => T(0, y1 - 66 + i * 17, t, .3 + i * .07, i ? "" : "k")).join("");
    }

    /* the pen, with the set square standing on the baseline */
    h += `<g class="p"><path d="M0 ${f(first - capH * 1.45)}V${f(last + capH * .45)}"/><path class="sq" d="M0 ${f(last)}V${f(last - sq)}L${sq * .58} ${f(last)}ZM${sq * .1} ${f(last - sq * .1)}V${f(last - sq * .62)}L${sq * .4} ${f(last - sq * .1)}Z"/></g>`;
    }
    board.innerHTML = h; board.style.setProperty("--ms", ms + "ms"); board.style.setProperty("--d", delay + "ms");
    /* outline, then hatching, then ink; the outline goes as the ink arrives, or the letters look bolder */
    const wipe = { easing: "cubic-bezier(.45,.05,.4,1)", fill: "both" }, inked = sheet ? INK.sheet : INK.quick, pass = { ...wipe, duration: ms * (sheet ? .3 : .45), delay: delay + ms * (sheet ? .3 : .05) }, shut = "inset(-20% 100% -20% 0)", full = "inset(-20% -2% -20% 0)";
    ghost.firstChild.animate([{ clipPath: shut }, { clipPath: full }], pass);
    if (sheet) ghost.lastChild.animate([{ clipPath: shut }, { clipPath: full }], { ...wipe, duration: ms * .26, delay: delay + ms * .42 });
    ghost.animate([{ clipPath: full }, { clipPath: "inset(-20% -2% -20% 102%)" }], { duration: ms * inked, delay: delay + ms * (1 - inked), easing: INKED, fill: "both" });
    const pen = board.querySelector(".p"); if (pen) { pen.animate([{ transform: `translateX(${left}px)` }, { transform: `translateX(${right}px)` }], pass); pen.animate([{ opacity: 0 }, { opacity: 1, offset: .08 }, { opacity: 1, offset: .9 }, { opacity: 0 }], { ...pass, easing: "linear" }); }
    const label = board.querySelector(".n"), t0 = performance.now() + delay + ms * count0, took = ms * .25; (function tally() { if (!live()) return; const t = Math.min(1, Math.max(0, (performance.now() - t0) / took)); label.textContent = Math.round(w * (1 - (1 - t) ** 2)) + " px"; if (t < 1) requestAnimationFrame(tally); })();
  };
  const clearDraft = ms => [board, ghost].forEach(e => { if (ms) e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms, fill: "both" }); else { e.getAnimations({ subtree: true }).forEach(a => a.cancel()); e.innerHTML = ""; } });
  /* the same quick drafting on a title that is already on the page: its ink turns to outline, then it is inked in again */
  const trace = (title, ms) => {
    const html = title.innerHTML, on = { name: document.createElement("span"), board: board.cloneNode(), ghost: document.createElement("span"), gap: 10 /* there is a picture right under it */ }, shut = "inset(-20% 100% -20% 0)", full = "inset(-20% -2% -20% 0)";
    on.name.className = "cl-name"; on.ghost.className = "cl-ghost"; on.name.innerHTML = `<span>${html}</span>`; title.replaceChildren(on.board, on.ghost, on.name);
    draft(html, ms, 0, () => title.isConnected, false, on);
    on.name.firstChild.animate([{ clipPath: full }, { clipPath: "inset(-20% -2% -20% 102%)" }], { duration: ms * .45, delay: ms * .05, easing: "cubic-bezier(.45,.05,.4,1)", fill: "both" });
    on.name.firstChild.animate([{ clipPath: shut }, { clipPath: full }], { duration: ms * INK.quick, delay: ms * (1 - INK.quick), easing: INKED, fill: "forwards" });
    [on.board, on.ghost].forEach(e => e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, delay: ms, fill: "forwards" }));
  };
  const CAP = { work: "#workCount" };
  const wait = ms => new Promise(r => setTimeout(r, ms));

  const again = performance.getEntriesByType("navigation")[0]?.type === "reload"; /* a refresh is not an arrival: it gets the short version */
  /* a fade always starts from what is on screen now, or a click during another fade would flash */
  const main = () => document.querySelector("main:not([hidden])"), hold = () => root.style.setProperty("--o", getComputedStyle(main()).opacity);
  const close = (k, html, sub, first) => {
    if (!first && !root.classList.contains("case-out")) hold();
    const id = ++run, full = first && !again; kind = k; glideMs = full ? 700 : 520;
    held.forEach(e => e.classList.remove("cl-wait"));
    box.classList.remove("done"); root.classList.add("case-out");
    if (!full) root.classList.add("cl-nav"); /* the header stays where it is from now on */
    [name, cap].forEach(e => e.getAnimations().forEach(a => a.cancel()));
    fillReset(); clearDraft(); name.innerHTML = `<span style="clip-path:inset(-20% 100% -20% 0)">${html}</span>`; cap.textContent = sub; dress(name, kind !== "case" && document.querySelector(TITLE.work)); dress(cap, kind !== "case" && document.querySelector(CAP.work));
    const d = first ? 0 : 280, ms = full ? 2200 : 700, inked = full ? INK.sheet : INK.quick; /* the old page has faded by then */
    const go = first ? fonts() : Promise.resolve();
    risen = go.then(() => {
      if (id !== run) return;
      const wrap = name.parentElement; wrap.style.top = px((innerHeight - name.offsetHeight) / 2) + "px"; /* whole pixels, so the letters are drawn the same standing and moving */
      fillUp(ms * .85, d); draft(html, ms, d, () => id === run, full);
      cap.animate([{ opacity: 1, clipPath: "inset(-20% 100% -20% 0)" }, { opacity: 1, clipPath: "inset(-20% -2% -20% 0)" }], { duration: ms * (full ? .3 : .45), delay: d + ms * (full ? .2 : .05), easing: "cubic-bezier(.45,.05,.4,1)", fill: "both" }); /* lettered by hand, just ahead of the name */
      return name.firstChild.animate([{ clipPath: "inset(-20% 100% -20% 0)" }, { clipPath: "inset(-20% -2% -20% 0)" }], { duration: ms * inked, delay: d + ms * (1 - inked), easing: INKED, fill: "both" }).finished.catch(() => {});
    });
    /* the page changes only when the fade has really ended, however busy the browser is */
    const out = first ? 0 : main().getAnimations().find(a => a.animationName === "pageOut")?.finished.catch(() => {});
    return Promise.race([out, wait(first ? 0 : 900)]).then(() => id === run);
  };
  /* Back before the old page had gone: it comes back from where the fade was. True if there was a move to call off */
  const cancel = () => {
    if (!root.classList.contains("case-out") || !root.classList.contains("ready")) return false;
    ++run; hold(); root.classList.remove("case-out"); box.classList.add("done");
    [name, cap].forEach(e => e.getAnimations().forEach(a => a.cancel())); fillReset(); clearDraft(); name.innerHTML = "";
    return true;
  };

  const inView = e => { const r = e && e.getBoundingClientRect(); return r && r.width && r.height && r.bottom > 0 && r.top < innerHeight; };
  /* the name is inked in; leaving earlier would send it off half drawn */
  const ready = () => risen;
  const open = () => {
    const id = run, title = document.querySelector(TITLE[kind]);
    held.forEach(e => e.classList.remove("cl-still")); held = [];
    root.style.setProperty("--o", 0); root.classList.remove("case-out"); box.classList.add("done"); fillEnd(); clearDraft(180);
    const ct = document.querySelector(CAP[kind]), top = kind === "home" ? hello() : null;
    if (inView(ct)) { held.push(ct); land(cap, ct, glideMs, () => id === run); } else if (top !== null) glide(cap, top.left - ink(cap).left, top.top - ink(name).top); else cap.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: "both" });
    if (inView(title)) { held.push(title); land(name, title, glideMs, () => id === run); }
    else if (top !== null) glide(name, top.left - ink(name).left, top.top - ink(name).top);
    else name.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: "both" });
  };
  return { close, open, cancel, ready, trace };
})();
