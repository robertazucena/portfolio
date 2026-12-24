/* "Brief to working product": one project (Changi × Oracle Cloud) followed through the four steps.
   The same four totals travel from a spreadsheet, to one answer, to a control visitors can use, to the finished screen.
   Prices and maths are the project's own (assets/prototype/changi/script.js: CATALOG, costLines, MULT). */
(() => {
  const list = document.querySelector("#process .steps");
  if (!list) return;
  const still = matchMedia("(prefers-reduced-motion:reduce)").matches, phone = matchMedia("(max-width:760px),(max-height:500px)");
  const CLOUDS = [["Oracle", "#8a3aa0"], ["AWS", "#eb6834"], ["Azure", "#2a78d6"], ["Google Cloud", "#1baf7a"]];
  const PRICES = [["VM instance, AMD", "8 vCPU, 32 GB RAM", "1", 274, 575, 521, 559], ["VM instance, Intel", "8 vCPU, 32 GB RAM", "1", 159, 620, 580, 610], ["GPU node, NVIDIA A100", "8 × A100 80 GB", "1", 23888, 80741, 78830, 81219], ["GPU node, NVIDIA H100", "8 × H100 80 GB", "1", 59520, 148800, 154752, 151180], ["Kubernetes virtual node", "Per node", "1", 181, 1062, 1167, 1053], ["Block storage", "Balanced performance", "1 TB", 43, 120, 115, 130], ["Object storage", "Standard tier", "1 TB", 25, 55, 61, 58], ["Internet egress", "Data transferred out", "10 TB", 994, 5417, 5167, 4888], ["Private line", "10 Gbps dedicated", "1", 949, 3101, 3240, 3080], ["MySQL HeatWave", "Managed, 2 replicas", "1", 1313, 3875, 4020, 3940]];
  // the monthly stack: Oracle's price, then what AWS, Azure and Google charge for each Oracle dollar
  const SERVER = 274, STACK = [["AMD EPYC VMs", "8 vCPU, 32 GB RAM", "10", 2740, 2.1, 1.9, 2.04], ["Block storage", "Balanced", "5 TB", 215, 2.79, 2.67, 3.02], ["Object storage", "Standard", "20 TB", 500, 2.2, 2.44, 2.32], ["Backups", "Daily", "5 TB", 64, 2.4, 2.3, 2.5], ["Egress", "Data out", "10 TB", 994, 5.45, 5.2, 4.92], ["FastConnect", "10 Gbps", "1", 949, 3.27, 3.41, 3.25], ["MySQL HeatWave", "2 replicas", "1", 1313, 2.95, 3.06, 3], ["Database storage", "Standard", "1 TB", 260, 2.6, 2.7, 2.65]];
  const NOTES = ["Illustration, using the project’s own price list", "One cost model, shared by every page", "A working control: add or remove servers", "The finished prototype, on the return on investment page"];
  const HOLD = [2600, 3400, 7000], MAX = 20, usd = n => "$" + Math.round(n).toLocaleString("en-US");
  const total = n => CLOUDS.map((_, c) => STACK.reduce((t, r, i) => t + (i ? r[3] : n * SERVER) * (c ? r[3 + c] : 1), 0));
  const TOP = Math.max(...total(MAX));

  const row = (n, cells, cls = "") => `<div class="pr-r ${cls}"><i>${n}</i>${cells.map(c => `<span>${c}</span>`).join("")}</div>`;
  const sheet = () => { let n = 1; const head = t => row(n++, [t, "Spec", "Qty", "Oracle", "AWS", "Azure", "Google"], "h");
    return row("", ["A", "B", "C", "D", "E", "F", "G"], "abc") + head("Unit price, a month") + PRICES.map(r => row(n++, [...r.slice(0, 3), ...r.slice(3).map(usd)])).join("")
      + head("Our stack, a month") + STACK.map(r => row(n++, [...r.slice(0, 3), usd(r[3]), ...r.slice(4).map(m => usd(r[3] * m))])).join("")
      + row(n, ["Total a month", "", "", ...total(10).map(t => `<b data-to="0">${usd(t)}</b>`)], "sum"); };

  function stage(step) {
    const el = document.createElement("div"); let servers = 10, now = step;
    el.className = "pr-stage";
    el.innerHTML = `<div class="pr-l pr-sheet" aria-hidden="true">${sheet()}</div>
      <div class="pr-l pr-one" aria-hidden="true"><p>What does the same stack cost on each cloud?</p><div>${CLOUDS.map(([n, c]) => `<div style="--c:${c}"><span>${n}</span><b data-to="1">$00,000</b></div>`).join("")}</div></div>
      <div class="pr-l pr-live"><div class="pr-card"><div class="pr-top"><p>Base servers<small>Same stack, cost a month</small></p><div class="pr-set"><button type="button" aria-label="Remove a server">−</button><output>10</output><button type="button" aria-label="Add a server">+</button></div></div>
        ${CLOUDS.map(([n, c]) => `<div class="pr-bar" style="--c:${c}" aria-hidden="true"><span>${n}</span><em></em><b data-to="2">$00,000</b></div>`).join("")}
        <p class="pr-try">Try it: add a server</p><p class="pr-sr" role="status"></p></div></div>
      <div class="pr-l pr-done"><img src="assets/case/changi-oracle-cloud-desk.webp" alt="The return on investment page on a desktop computer, with the Cloud Optimizer on a tablet beside it" loading="lazy" decoding="async"></div>
      <div class="pr-nums" aria-hidden="true">${CLOUDS.map(() => "<b></b>").join("")}</div>`;
    const nums = [...el.querySelectorAll(".pr-nums b")], bars = el.querySelectorAll(".pr-bar em"), [less, more] = el.querySelectorAll(".pr-set button");
    const values = () => { const t = total(servers);
      nums.forEach((b, i) => { b.textContent = usd(t[i]); });
      el.querySelectorAll('[data-to="1"],[data-to="2"]').forEach((b, i) => { b.textContent = usd(t[i % 4]); });
      bars.forEach((b, i) => { b.style.transform = `scaleX(${t[i] / TOP})`; });
      el.querySelector("output").textContent = servers; less.disabled = servers === 1; more.disabled = servers === MAX; return t; };
    // each travelling number sits exactly over its (hidden) twin in the current layer
    const place = () => { const box = el.getBoundingClientRect(), at = el.querySelectorAll(`[data-to="${Math.min(now, 2)}"]`);
      if (!box.width) return;
      nums.forEach((b, i) => { const r = at[i].getBoundingClientRect(), k = parseFloat(getComputedStyle(at[i]).fontSize) / 40; b.style.transform = `translate(${r.left - box.left}px,${r.top - box.top}px) scale(${k})`; }); };
    const show = s => { now = s; if (s !== 2 && servers !== 10) servers = 10; el.dataset.step = s; values(); place(); };
    const change = d => { servers = Math.min(MAX, Math.max(1, servers + d)); el.classList.add("used"); const t = values(); place();
      el.querySelector(".pr-sr").textContent = `${servers} servers. ` + CLOUDS.map(([n], i) => `${n} ${usd(t[i])}`).join(", "); };
    less.addEventListener("click", () => change(-1)); more.addEventListener("click", () => change(1));
    new ResizeObserver(() => { el.classList.add("snap"); place(); el.offsetWidth; el.classList.remove("snap"); }).observe(el);
    document.fonts && document.fonts.ready.then(place);
    show(step);
    return { el, show };
  }

  const items = [...list.children], heads = items.map(li => li.querySelector("h3")), names = heads.map(h => h.textContent);
  const fig = document.createElement("figure"); fig.className = "pr-fig rv";
  let timer = 0, seen = null;
  const build = () => {
    clearTimeout(timer); seen && seen.disconnect(); fig.remove(); list.querySelectorAll(".pr-stage").forEach(e => e.remove());
    items.forEach((li, i) => { li.classList.remove("on", "run"); heads[i].textContent = names[i]; });
    list.classList.toggle("pr-steps", !phone.matches);
    if (phone.matches) { items.forEach((li, i) => li.prepend(stage(i).el)); return; }
    const st = stage(still ? 2 : 0), cap = document.createElement("figcaption"), note = document.createElement("span");
    cap.append(note); cap.insertAdjacentHTML("beforeend", '<a href="work/changi-oracle-cloud/" data-case="changi-oracle-cloud">Changi × Oracle Cloud <span aria-hidden="true">→</span></a>');
    fig.replaceChildren(st.el, cap); list.before(fig);
    const go = (s, auto) => { clearTimeout(timer); st.show(s); note.textContent = NOTES[s];
      items.forEach((li, i) => { li.classList.toggle("on", i === s); li.classList.remove("run"); heads[i].firstChild.setAttribute("aria-pressed", i === s); });
      if (auto && s < 3) { items[s].offsetWidth; items[s].style.setProperty("--hold", HOLD[s] + "ms"); items[s].classList.add("run"); timer = setTimeout(() => go(s + 1, true), HOLD[s]); } };
    const stop = () => { clearTimeout(timer); items.forEach(li => li.classList.remove("run")); };
    heads.forEach((h, i) => { const b = document.createElement("button"); b.type = "button"; b.textContent = names[i]; b.addEventListener("click", () => go(i)); h.replaceChildren(b); });
    go(still ? 2 : 0);
    // using the control, or just resting on it, stops the show there
    const live = st.el.querySelector(".pr-card"); ["pointerenter", "focusin", "click"].forEach(e => live.addEventListener(e, stop));
    if (!still) { seen = new IntersectionObserver(([x]) => { if (x.isIntersecting) { seen.disconnect(); go(0, true); } }, { threshold: .6 }); seen.observe(st.el); }
  };
  build(); phone.addEventListener("change", build);
})();
