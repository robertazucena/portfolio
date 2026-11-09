/* Monarch Labs — the experiment log.
   Rows unfold into a bench of plates: the specimen (name woven through the lead screen, notes drawn
   to the margin), the rest of the product, and the notebook page. One experiment open at a time. */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const W = window.MLWork, data = W.order.map(W.get), n = data.length;
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const pad = (k, l = 3) => String(k).padStart(l, "0");
  const first = s => `<i>${esc(s[0])}</i>${esc(s.slice(1))}`;
  const narrow = () => innerWidth < 1024;

  /* ---------- rows ---------- */
  const list = $("#rows");
  /* the rows ship in the HTML; this only fills them in if they are missing */
  if (!list.children.length) list.innerHTML = data.map((d, k) => `
    <li class="exp" id="exp-${d.id}" style="--bg:${d.colors.bg};--ink:${d.colors.ink};--acc:${d.colors.acc}">
      <button class="row" aria-expanded="false" aria-controls="bench-${d.id}">
        <span class="n lb">${pad(k + 1)}</span>
        <span class="nm">${first(d.brand)}</span>
        <span class="hy">${esc(d.title)}</span>
        <span class="fd lb">${esc(d.cat)}</span>
        <span class="st lb"><span>Concept</span></span>
      </button>
      <div class="bench" id="bench-${d.id}" role="region" aria-label="${esc(d.brand)}, concept study" hidden></div>
    </li>`).join("");

  /* ---------- a bench ---------- */
  const fig = (ui, w, h, kind, cap, notes, n0) => `<figure><div class="scr ${kind}" role="img" aria-label="${esc(cap)}, recreated interface">${W.fitBox(ui, w, h, notes || [], n0 || 1)}</div><figcaption class="lb">${esc(cap)}</figcaption></figure>`;
  const benchHTML = (d, k) => {
    const S = d.shots || {}, N = d.notes || {};
    let lead, leadNotes = [], rest = [];
    if (S.main) {
      lead = { ui: S.main.ui, w: S.main.w, h: S.main.h, wide: true, cap: S.main.cap }; leadNotes = N.main || [];
      (S.phones || []).forEach(p => rest.push(fig(p.ui, 360, 740, "ph", p.cap)));
    } else if (S.phones) {
      const p0 = S.phones[0]; lead = { ui: p0.ui, w: 360, h: 740, wide: false, cap: p0.cap }; leadNotes = (N.phones && N.phones[0]) || [];
      S.phones.slice(1).forEach(p => rest.push(fig(p.ui, 360, 740, "ph", p.cap)));
    }
    (S.tiles || []).forEach(t => rest.push(fig(t.ui, t.w, t.h, "tile", t.cap)));
    const story = d.story || [], label = ["Context", "Hypothesis", "Method"];
    const prev = data[(k - 1 + n) % n], next = data[(k + 1) % n];
    const plates = rest.length ? 3 : 2;
    return `
      <div class="bench-bar lb">
        <span class="where">Specimen ${pad(k + 1, 2)} / ${n} — ${esc(d.brand)}, ${esc(d.field)}</span>
        <span class="pg" aria-live="polite"><span class="pgn">1</span> / ${plates}</span>
        <button class="pg pv" disabled>← Plate</button><button class="pg nx">Plate →</button>
        <button class="cl">Close</button>
      </div>
      <div class="plates" tabindex="0" aria-label="Plates, scroll sideways">
        <section class="pl pl-spec" aria-label="Plate 1, ${esc(lead ? lead.cap : d.brand)}">
          <p class="pl-cap lb"><b>Plate 1</b><span>${esc(lead ? lead.cap : "")}</span></p>
          <div class="spec">
            <p class="word back" aria-hidden="true">${first(d.brand)}</p>
            ${lead ? `<div class="lead ${lead.wide ? "wide" : "ph"}" role="img" aria-label="${esc(lead.cap)}, recreated interface with numbered notes">${W.fitBox(lead.ui, lead.w, lead.h, leadNotes, 1)}</div>` : ""}
            <p class="word front" aria-hidden="true">${first(d.brand)}</p>
            <svg class="lines" aria-hidden="true"></svg>
            <ol class="margin">${leadNotes.map((x, j) => `<li data-k="${j}"><b>${j + 1}</b><span>${esc(x[1])}</span></li>`).join("")}</ol>
          </div>
        </section>
        ${rest.length ? `<section class="pl pl-more" aria-label="Plate 2, the rest of the product">
          <p class="pl-cap lb"><b>Plate 2</b><span>${esc(S.h || "")}</span></p>
          <div class="more-row">${rest.join("")}</div>
        </section>` : ""}
        <section class="pl pl-note" aria-label="Plate ${plates}, notebook">
          <p class="pl-cap lb"><b>Plate ${plates}</b><span>Notebook</span></p>
          <p class="statement sm">${esc(d.title)}</p>
          <p>${esc(d.overview)}</p>
          <dl class="nb">${story.map((s, j) => `<div><dt>${label[j] || esc(s[0])}</dt><dd>${esc(s[1])}</dd></div>`).join("")}</dl>
          ${d.built.length ? `<div><p class="lb" style="margin-bottom:14px">What the concept includes</p><div class="inc">${d.built.map(b => `<div><h4>${esc(b[0])}</h4><p>${esc(b[1])}</p></div>`).join("")}</div></div>` : ""}
          <p class="lb">Disciplines: ${esc(d.caps.replace(/ \/ /g, ", "))}</p>
          <p class="caveat">Concept study. ${esc(d.brand)} is a fictional brand; its situation and the research described are a scenario written to explore the idea. No client, results or endorsements are implied. Interfaces are recreated with sample data.</p>
          <div class="nb-nav lb"><button data-go="${prev.id}">← ${esc(prev.brand)}</button><button data-go="${next.id}">${esc(next.brand)} →</button></div>
        </section>
      </div>`;
  };

  /* ---------- weave + leader lines ---------- */
  const weave = b => {
    const spec = $(".spec", b); if (!spec) return;
    const words = $$(".word", spec), w0 = words[0];
    w0.style.setProperty("--wfs", "100px"); w0.style.maxWidth = "none";
    const wpx = w0.getBoundingClientRect().width, avail = spec.clientWidth, hmax = narrow() ? 160 : spec.clientHeight * .62;
    w0.style.maxWidth = "";
    const fs = Math.max(28, Math.min(avail * .98 / wpx * 100, hmax));
    words.forEach(w => w.style.setProperty("--wfs", fs.toFixed(1) + "px"));
  };
  const lines = b => {
    const spec = $(".spec", b), svg = spec && $(".lines", spec); if (!svg) return;
    svg.innerHTML = ""; if (narrow()) return;
    const sr = spec.getBoundingClientRect(), hots = $$(".lead .hot", spec);
    let out = "";
    $$(".margin li", spec).forEach(li => {
      const h = hots[+li.dataset.k]; if (!h || h.hidden) return;
      const hr = h.getBoundingClientRect(), lr = li.getBoundingClientRect();
      const x1 = hr.left + hr.width / 2 - sr.left, y1 = hr.top + hr.height / 2 - sr.top;
      const x2 = lr.left - 6 - sr.left, y2 = lr.top + 11 - sr.top, mx = x2 - 22;
      out += `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}H${mx.toFixed(1)}V${y2.toFixed(1)}H${x2.toFixed(1)}"/><circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="2"/>`;
    });
    svg.innerHTML = out;
  };
  const layout = b => { W.fit(); weave(b); requestAnimationFrame(() => { W.fit(); lines(b); }); };

  /* ---------- open / close ---------- */
  let openId = null;
  const close = (id, keepHash) => {
    const li = $("#exp-" + id); if (!li) return;
    li.classList.remove("open"); $(".row", li).setAttribute("aria-expanded", "false");
    const b = $(".bench", li); b.hidden = true; b.innerHTML = "";
    if (openId === id) openId = null;
    if (!keepHash && location.hash === "#exp-" + id) history.replaceState(null, "", location.pathname + location.search);
  };
  const open = (id, scroll = true) => {
    const k = data.findIndex(d => d.id === id); if (k < 0) return;
    if (openId && openId !== id) close(openId, true);
    const li = $("#exp-" + id), b = $(".bench", li);
    b.innerHTML = benchHTML(data[k], k); b.hidden = false;
    li.classList.add("open"); $(".row", li).setAttribute("aria-expanded", "true");
    openId = id; history.replaceState(null, "", "#exp-" + id);
    wire(b, id); layout(b);
    if (document.fonts) document.fonts.ready.then(() => layout(b));
    if (scroll) li.scrollIntoView({ block: "start" });
  };
  list.addEventListener("click", e => {
    const row = e.target.closest(".row"); if (!row) return;
    const id = row.closest(".exp").id.slice(4);
    if (openId === id) close(id); else open(id);
  });

  /* ---------- plates: buttons, keys, drag ---------- */
  const wire = (b, id) => {
    const pl = $(".plates", b), plates = $$(".pl", pl), pgn = $(".pgn", b), pv = $(".pv", b), nx = $(".nx", b);
    const at = () => { const x = pl.scrollLeft; let k = 0; plates.forEach((p, i) => { if (p.offsetLeft - pl.offsetLeft <= x + 40) k = i; }); return k; };
    const to = k => pl.scrollTo({ left: plates[Math.max(0, Math.min(plates.length - 1, k))].offsetLeft - pl.offsetLeft, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    const sync = () => { const k = at(); pgn.textContent = k + 1; pv.disabled = k === 0; nx.disabled = k === plates.length - 1 || pl.scrollLeft + pl.clientWidth >= pl.scrollWidth - 4; };
    pv.addEventListener("click", () => to(at() - 1)); nx.addEventListener("click", () => to(at() + 1));
    pl.addEventListener("scroll", () => requestAnimationFrame(sync), { passive: true });
    pl.addEventListener("keydown", e => { if (e.key === "ArrowRight") { e.preventDefault(); to(at() + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); to(at() - 1); } });
    $(".cl", b).addEventListener("click", () => { close(id); $("#exp-" + id + " .row").focus(); });
    $$("[data-go]", b).forEach(x => x.addEventListener("click", () => open(x.dataset.go)));
    let sx = 0, sl = 0, down = false, moved = false;
    pl.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse" || narrow() || e.target.closest("button,a")) return; down = true; moved = false; sx = e.clientX; sl = pl.scrollLeft; });
    addEventListener("pointermove", e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) { moved = true; pl.classList.add("drag"); } if (moved) pl.scrollLeft = sl - dx; });
    addEventListener("pointerup", () => { if (!down) return; down = false; pl.classList.remove("drag"); });
    sync();
  };

  /* ---------- deep links, resize ---------- */
  const fromHash = () => { const m = location.hash.match(/^#exp-([a-z-]+)$/); if (m && data.some(d => d.id === m[1]) && openId !== m[1]) open(m[1]); };
  addEventListener("hashchange", fromHash);
  let rz = 0;
  addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { if (openId) layout($("#bench-" + openId)); }, 100); });
  fromHash();

  /* clocks + year */
  const clocks = $$("[data-clock]"), fm = {};
  const tick = () => clocks.forEach(c => { const z = c.dataset.clock; fm[z] = fm[z] || new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: z }); c.textContent = fm[z].format(new Date()); });
  tick(); setInterval(tick, 20000);
  const yr = $("#yr"); if (yr) yr.textContent = new Date().getFullYear();
})();
