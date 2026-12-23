/* Work section. Every project gets its own small moving scene instead of a screenshot (the idea comes from mnrch-studio.com, cards.js).
   Markup, filters and placement here; looks and movement in work.css. Movement is CSS, paused until a scene is on screen (.run),
   and the resting styles are the finished picture, so reduced motion simply shows that. script.js calls PortfolioWork once. */
window.PortfolioWork = ({ M, V, reveal }) => {
  const $ = s => document.querySelector(s), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pic = (f, c = "", now) => `<img src="assets/work/${f}.webp" alt=""${now ? "" : ' loading="lazy"'} decoding="async" draggable="false"${c ? ` class="${c}"` : ""}>`;
  const each = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");

  /* AI Email Generator: a brief is typed, and the email builds itself block by block */
  const email = `<span class="em-brief"><small>Your brief</small><b><u>A warm thank-you</u><u>to our Q3 customers</u></b><i>Write it</i></span>
    <span class="em-mail"><span class="em-b" style="--i:0">${pic("email-win", "", 1)}</span><b class="em-b" style="--i:1">We couldn’t have done it without you.</b><span class="em-b em-t" style="--i:2"><i></i><i></i><i></i></span><em class="em-b" style="--i:3">Read the full story →</em></span>`;

  /* Great Eastern: the scan crosses the photo and prices the damage; with a mouse, the scan is yours */
  const claims = `<span class="ge-in">${pic("claim")}<span class="ge-x">${pic("claim")}</span><i class="ge-line"></i></span>
    <span class="ge-hit a"><b>Headlight crack</b>S$280</span><span class="ge-hit b"><b>Bumper scratch</b>S$120</span>
    <span class="ge-sum"><span>Estimated repair</span><b>S$400</b></span>`;

  /* Changi: passengers above, compute nodes below, rising and falling together */
  const LOAD = [62, 50, 36, 24, 15, 10, 12, 22, 40, 60, 78, 88, 84, 78, 73, 76, 72, 75, 80, 88, 96, 94, 88, 90, 86];
  const cx = i => 40 + i * 30, cy = v => 215 - v * 1.7;
  const line = LOAD.map((v, i) => i ? `S${cx(i) - 12} ${cy(v)} ${cx(i)} ${cy(v)}` : `M${cx(i)} ${cy(v)}`).join("");
  const changi = `<span class="cg-h"><b>Passengers in,</b><b>compute up.</b></span><span class="cg-lines"><svg viewBox="0 0 800 260" preserveAspectRatio="none"><defs><linearGradient id="cgf" x2="0" y2="1"><stop stop-color="#8f7bff" stop-opacity=".5"/><stop offset="1" stop-color="#8f7bff" stop-opacity="0"/></linearGradient></defs><path fill="url(#cgf)" d="${line}V260H40Z"/><path class="l" d="${line}"/></svg></span>
    <span class="cg-bars">${LOAD.map((v, i) => `<i style="--i:${i};--v:${v}"></i>`).join("")}</span>`;

  /* Tata Motors: one plain question, and the right model steps out of the library */
  const tata = `<span class="tt-grid">${each(24, i => `<i${i === 9 ? ' class="on"' : ""} style="--i:${i % 7}"></i>`)}</span>
    <span class="tt-ask"><u>Which battery models</u><u>are ready for production?</u></span>
    <span class="tt-card"><small>In production</small><b>Battery Degradation Predictor</b><span><i></i></span><em>94.7% accuracy</em></span>`;

  /* Autonomous Database: a link breaks, the system finds it and heals it, and nothing goes offline */
  const N = 9, pt = (i, r) => { const a = (i / N * 360 - 90) * Math.PI / 180; return [200 + r * Math.cos(a), 200 + r * Math.sin(a)].map(n => n.toFixed(1)); };
  const adb = `<svg class="ad-net" viewBox="0 0 400 400"><circle class="ad-o" cx="200" cy="200" r="172"/><g class="ad-spin">${each(N, i => { const [x, y] = pt(i, 128), [a, b] = pt((i + 1) % N, 128); return `<path d="M200 200L${x} ${y}"/><path${i === 1 ? ' class="bad"' : ""} d="M${x} ${y}L${a} ${b}"/>`; })}${each(N, i => { const [x, y] = pt(i, 128); return `<circle${i === 1 || i === 2 ? ' class="hot"' : ""} cx="${x}" cy="${y}" r="9"/>`; })}</g><circle class="ad-core" cx="200" cy="200" r="30"/><circle class="ad-wave" cx="200" cy="200" r="30"/></svg>
    <span class="ad-say"><b>Threat found</b><b>Patched. Still online.</b></span>`;

  /* Customer Moments: a deck of cards, sent one by one */
  const moments = `<span class="cm-deck">${each(4, i => `<span style="--i:${i}">${pic("moment-" + i)}</span>`)}</span><span class="cm-toast"><i>✓</i>Opened by Priya</span>`;

  /* Grab: scattered tools fall into one place */
  const grab = `<img class="gr-logo" src="assets/logos/grab.png" alt="" loading="lazy"><span class="gr-tiles">${[["My activity", -42, 30, -24], ["Timesheets", 6, -34, 18], ["Payslips", 44, 20, 30], ["Connections", -34, 26, 22], ["Leave", 10, 34, -28], ["Skill Center", 40, -36, -16]].map(([t, x, y, r], i) => `<span style="--i:${i};--x:${x}cqw;--y:${y}cqw;--r:${r}deg">${pic("grab-" + i)}<b>${t}</b></span>`).join("")}</span>${pic("grab-skyline", "gr-sky")}`;

  /* MUFG: the red ribbon runs through the seven offices, each with the time there right now */
  const CITY = [["Mumbai", "Asia/Kolkata"], ["Jakarta", "Asia/Jakarta"], ["Singapore", "Asia/Singapore"], ["Taipei", "Asia/Taipei"], ["Seoul", "Asia/Seoul"], ["Tokyo", "Asia/Tokyo"], ["Sydney", "Australia/Sydney"]];
  const now = z => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: z }).format();
  const mufg = `<svg class="mu-rib" viewBox="0 0 1600 500" preserveAspectRatio="none"><defs><linearGradient id="mug"><stop stop-color="#ff3b30"/><stop offset=".5" stop-color="#ff8a7a"/><stop offset="1" stop-color="#ff3b30"/></linearGradient></defs>${each(3, i => `<path style="--i:${i}" d="M0 ${230 + i * 26}C200 ${90 + i * 40} 300 ${90 + i * 40} 400 ${230 + i * 14}S600 ${390 - i * 20} 800 ${230 + i * 26}S1100 ${90 + i * 40} 1200 ${230 + i * 14}S1400 ${390 - i * 20} 1600 ${230 + i * 26}V${300 + i * 20}C1400 ${430 - i * 10} 1300 ${420 - i * 10} 1200 ${280 + i * 14}S1000 ${130 + i * 40} 800 ${300 + i * 20}S500 ${420 - i * 10} 400 ${280 + i * 14}S200 ${130 + i * 40} 0 ${300 + i * 20}Z"/>`)}</svg>
    <b class="mu-h">One bank,<br>seven clocks.</b><span class="mu-c">${CITY.map(([c, z], i) => `<span style="--i:${i}"><i></i><b data-z="${z}">${now(z)}</b>${c}</span>`).join("")}</span>`;

  /* Sulyap: many outlets, one short brief (headlines and outlet count as they ran on the site) */
  const HEAD = ["UP beats FEU 89-85 in Game 1", "PHLPost suspends mail bound for the United States", "San Beda beats JRU 82-75", "Bicameral committee begins 2027 budget", "Identity document now valid for 10 years"];
  const sulyap = `<span class="su-rows">${each(5, i => `<span style="--i:${i}">${[0, 1].map(() => [0, 1, 2].map(n => `<b>${HEAD[(i * 2 + n) % 5]}</b>`).join("")).join("")}</span>`)}</span>
    <span class="su-card"><small>Sports <em>8 outlets, one brief</em></small><b>UP beats FEU 89‑85 in Game 1 of the UAAP Finals</b><span class="su-dots">${each(8, i => `<i style="--i:${i}"></i>`)}</span></span>`;

  /* Kahera: tap, tap, tap, and the change is already worked out */
  const kahera = `<span class="ka-top">${[["Pancit", "₱18", "#f08a24"], ["Mami", "₱15", "#1f8a4c"], ["Cola", "₱20", "#7c1d1d"]].map(([n, p, c], i) => `<span style="--i:${i};--c:${c}"><i>${n}</i><b>${p}</b></span>`).join("")}</span>
    <span class="ka-slot"></span><span class="ka-mask"><span class="ka-rec"><small>Tindahan ni Aling Nena</small>${[["Pancit canton", "18.00"], ["Beef mami", "15.00"], ["Cola", "20.00"]].map(([a, b]) => `<span>${a}<b>${b}</b></span>`).join("")}<span class="t">Total<b>₱53.00</b></span><span>Bayad<b>100.00</b></span><span class="s">Sukli<b>₱47.00</b></span></span></span>`;

  const courtly = `<span class="ct-in"><svg class="ct-court" viewBox="0 0 500 500"><g><path pathLength="1" d="M20 20H480V480H20Z"/><path pathLength="1" d="M176 20V195H324V20"/><path pathLength="1" d="M195 195A55 55 0 0 0 305 195"/><path pathLength="1" d="M47.6 20V157A218 218 0 0 0 452.4 157V20"/><path pathLength="1" d="M190 480A60 60 0 0 1 310 480"/><path pathLength="1" d="M222 58H278"/></g><circle class="ct-ring" cx="250" cy="76" r="17"/><path class="ct-path" pathLength="1" d="M96 392Q120 130 250 76"/></svg>
    <span class="ct-ball"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="19"/><path d="M1 20H39M20 1V39M6.500 6.500Q18 20 6.500 33.500M33.500 6.500Q22 20 33.500 33.500"/></svg></span></span>
    <span class="ct-slot"><b>7:00 PM</b><em><u>Open</u><u>Booked</u></em></span>`;

  const steady = `${["morning", "lunch", "dinner", "midnight"].map((t, i) => `<span class="sd-sky" style="--i:${i}">${pic("st-" + t)}</span>`).join("")}<span class="sd-arc"><i></i></span>
    <span class="sd-say">${["Good morning, Sarah.", "Time for a proper meal.", "The day slows down.", "Rested, mostly."].map((t, i) => `<b style="--i:${i}">${t}</b>`).join("")}</span>`;

  /* ON Engineers: listening to a live cable; the discharges show up where the wave peaks */
  const wave = Array.from({ length: 81 }, (_, i) => `${i ? "L" : "M"}${i * 10} ${(125 - 78 * Math.sin(i / 80 * Math.PI * 2)).toFixed(1)}`).join("");
  const dots = each(90, i => { const r = k => { const s = Math.sin(i * k + k) * 43758.5; return s - Math.floor(s); }, up = i % 2, x = (up ? 200 : 600) + (r(12.9) + r(7.3) - 1) * 130, y = (up ? 47 : 203) + (r(3.7) + r(5.1) - 1) * 44; return `<circle style="--d:${(x / 800).toFixed(3)}" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(2.5 + r(9.1) * 4).toFixed(1)}"/>`; });
  const oneng = `<svg class="on-w" viewBox="0 0 800 250"><path class="ax" d="M0 125H800"/><path class="wv" d="${wave}"/>${dots}</svg><i class="on-sweep"></i><span class="on-h"><b>Hear the fault</b><b>before it fails.</b></span><span class="on-n">No shutdown required</span>`;

  /* Greed: the car turns by itself; with a mouse, you turn it */
  const greed = `<b class="gd-w">GREED</b><span class="gd-car"><i>${pic("greed-turn")}</i></span><span class="gd-t">Turn it</span>`;

  /* Aurora: the window shade goes up on the day, and later on the night */
  const aurora = `<span class="au-win"><span class="au-v">${pic("aurora-day")}${pic("aurora-night", "n")}</span><i class="au-shade"></i></span><span class="au-say"><b>Singapore</b><i></i><b>Tokyo</b></span>`;

  const charity = `${each(3, i => `<span class="oc-bg" style="--i:${i}"></span>`)}<span class="oc-h">Give time.<br>Change lives.</span>${each(3, i => `<span class="oc-p" style="--i:${i}">${pic("vol-" + i)}</span>`)}<span class="oc-n"><b>20</b>paid hours a year,<br>for each colleague</span>`;

  const club = `${["pool", "lanterns", "court", "laps"].map((f, i) => `<span class="ac-pic" style="--i:${i}">${pic("ac-" + f)}</span>`).join("")}<b class="ac-year">1948</b>${pic("ac-logo", "ac-logo")}`;
  const howely = `<svg viewBox="0 0 48 48"><path class="hw-p a" d="M10 10h6.5v28H10z"/><path class="hw-p b" d="M31.5 10H38v28h-6.5z"/><rect class="hw-box" x="18.5" y="18.5" width="11" height="11" rx="1.5"/></svg>`;

  /* Clubvivre: the chef's dishes come to the table */
  const clubvivre = ["Osso buco", "Black pepper crab", "Beef stroganoff"].map((n, i) => `<span class="cv-d" style="--i:${i}">${pic("dish-" + i)}</span><b class="cv-n" style="--i:${i}">${n}</b>`).join("");

  /* Vocanic: the two dots of its Ö are somebody typing */
  const vocanic = `${pic("vocanic-pair")}<span class="vo-o">O<i></i><i></i></span><span class="vo-b a">Brands talk.</span><span class="vo-b b">People answer.</span>`;

  const PIN = [["Work", "M4 8h16v11H4zM9 8V5h6v3M4 13h16"], ["Parents", "M4 11l8-7 8 7M6 9.500V20h12V9.500M10 20v-5h4v5"], ["School", "M2 9l10-5 10 5-10 5zM6 11v5c0 1.500 3 3 6 3s6-1.500 6-3v-5"]];
  const nowhere = `<span class="nw-pins">${PIN.map(([t, d], i) => `<span class="p${i}"><i><svg viewBox="0 0 24 24"><path d="${d}"/></svg></i>${t}</span>`).join("")}</span><span class="nw-rank"><b>1</b><b>2</b><b>3</b></span>
    ${[["tiong", "Tiong Bahru", [98, 94, 73]], ["kallang", "Kallang", [96, 98, 82]], ["toa", "Toa Payoh", [93, 96, 85]]].map(([f, n, s]) => `<span class="nw-home ${f}">${pic("nw-" + f)}<b>${n}</b><em>Fit ${s.map((v, i) => `<u class="f${i}">${v}</u>`).join("")}</em></span>`).join("")}`;

  /* Aztec: the jargon is struck out and said again in plain words */
  const aztec = `<i class="az-orb"></i>${[["Network fee", "What it costs to send."], ["Volatility", "How much the price moves."], ["Wallet", "Where your money lives."]].map(([a, b], i) => `<span class="az-t" style="--i:${i}"><s>${a}</s><b>${b}</b></span>`).join("")}<span class="az-f"><b>$0</b>surprises</span>`;

  const helio = `<span class="he-sky"></span><span class="he-sky k"></span><span class="he-sky n"></span><span class="he-orb"><i></i><u></u></span><span class="he-isl"><span>${pic("he-island")}${pic("he-island", "dark")}${pic("he-lit", "lit")}</span></span>`;

  /* slug: [shape, scene, one line, result]. A result is a number Robert has confirmed, or one already on the case study. */
  const SHOW = {
    "oracle-ai-email": ["wide", email, "Say what the email is for, and an on-brand one builds itself.", "100+ emails made, 1–2 days saved on each"],
    "great-eastern-claims": ["tall", claims, "AI reads the damage photos, so people can decide faster.", "~67% faster claim reviews"],
    "oracle-customer-moments": ["square", moments, "Personal cards that help teams stay close to their customers.", "~66% of the sales team uses it"],
    "changi-oracle-cloud": ["wide", changi, "Cloud cost and capacity that follow the airport’s passengers.", "Helped move the deal to its next stage"],
    "grab-employee-portal": ["square", grab, "Scattered tools, news and tasks, brought to one front door.", "~73% less time finding things"],
    "oracle-autonomous-db": ["square", adb, "A database that repairs itself, shown instead of explained.", "30% faster time to first insight"],
    "tata-motors-ai": ["tall", tata, "Ask in plain language, and get the right AI model back.", "Helped move the deal to its next stage"],
    "mufg-asia-pacific": ["wide", mufg, "One clear front door for a bank across Asia Pacific."],
    sulyap: ["wide", sulyap, "Philippine news in short briefs, each linked to its source."],
    kahera: ["tall", kahera, "Sell, give change and restock, in Tagalog or English."],
    courtly: ["square", courtly, "From “I want to play” to a booked court in a few taps."],
    steady: ["wide", steady, "Your health in one calm view that follows the time of day."],
    "on-engineers": ["wide", oneng, "Fault detection for live power equipment, made clear."],
    greed: ["wide", greed, "An electric hypercar you can turn, light and question."],
    "aurora-airlines": ["tall", aurora, "A long-haul airline designed around the night."],
    howely: ["square", howely, "One parcel carries you from port to porch."],
    "american-club": ["wide", club, "A members’ club since 1948, with its life on the first screen."],
    clubvivre: ["square", clubvivre, "Book a private chef, and the menu comes with them."],
    vocanic: ["square", vocanic, "A social agency built on one idea: people answer when brands listen."],
    aztec: ["tall", aztec, "Digital finance that explains every fee before you tap."],
    nowhere: ["wide", nowhere, "Homes ranked by your week, not by their price."],
    "oracle-charity": ["tall", charity, "Find a cause and sign up to volunteer in two taps."],
    "helion-energy": ["wide", helio, "One day of sunlight, from the roof to the peso saved."]
  };
  /* a loose collage on 12 columns: first column, columns, row (steps of --u, work.css), drift against the scroll; last value = rows used */
  const PLACE = [
    [["oracle-ai-email", 1, 7, 1, .03], ["great-eastern-claims", 9, 4, 6, -.06], ["oracle-customer-moments", 2, 4, 24, .06], ["changi-oracle-cloud", 7, 6, 31, -.03], ["grab-employee-portal", 1, 4, 46, .03], ["oracle-autonomous-db", 6, 3, 52, -.06], ["tata-motors-ai", 10, 3, 52, .04], ["mufg-asia-pacific", 2, 6, 71, -.03], 91],
    [["sulyap", 1, 7, 1, .03], ["kahera", 9, 4, 6, -.06], ["courtly", 2, 4, 24, .06], ["steady", 7, 6, 31, -.03], ["on-engineers", 1, 5, 46, .04], 65],
    [["greed", 1, 7, 1, .03], ["aurora-airlines", 9, 4, 6, -.06], ["howely", 2, 4, 24, .06], ["american-club", 7, 6, 31, -.03], ["clubvivre", 1, 4, 46, .03], ["vocanic", 6, 3, 52, -.06], ["aztec", 10, 3, 52, .04], ["nowhere", 1, 6, 71, -.03], ["oracle-charity", 9, 4, 78, .05], ["helion-energy", 2, 6, 92, -.03], 112]
  ];
  const TABS = [["Oracle work", [0]], ["Products & clients", [1]], ["Concepts", [2]], ["All", [0, 1, 2]]];
  const cards = k => { let y = 0; return TABS[k][1].flatMap(g => { const c = PLACE[g].slice(0, -1).map(([s, ...p]) => [s, p[0], p[1], p[2] + y, p[3]]); y += PLACE[g].at(-1); return c; }); };

  /* the case studies follow the same order as the section */
  const order = cards(3).map(c => c[0]);
  M.sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
  const by = Object.fromEntries(M.map(e => [e.slug, e]));

  const card = ([slug, c, s, y, z]) => {
    const e = by[slug], [shape, scene, line, result] = SHOW[slug];
    return `<article class="work x-card x-${shape} rv" style="--c:${c};--s:${s};--y:${y}"><a class="work-link" href="#${slug}" data-case="${slug}" data-z="${z}">
      <span class="x x-${slug}" aria-hidden="true">${scene}</span>
      <h3 class="x-name">${e.title}<span class="w-view" aria-hidden="true">Open <i>↗</i></span></h3><span class="x-line">${line}</span>${result ? `<span class="x-res">${result}</span>` : ""}<span class="x-tags">${e.sector}</span></a></article>`;
  };

  const grid = $("#workGrid"), more = $(".more"), wide = matchMedia("(min-width:1101px)");
  const io = still ? null : new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("run", e.isIntersecting && e.intersectionRatio > .2)), { threshold: [0, .25, .5] });

  /* scroll drift: each card runs a little ahead of the page or behind it */
  let drift = [], raf = 0;
  const step = () => {
    raf = 0; let go = false; if (!wide.matches) { drift.forEach(d => d.el.style.translate = ""); return; }
    const to = drift.map(d => { const r = d.el.parentElement.getBoundingClientRect(); return r.height ? Math.max(-28, Math.min(28, (r.top + r.height / 2 - innerHeight / 2) * d.z)) : 0; });
    drift.forEach((d, i) => { d.at ??= to[i]; const k = to[i] - d.at; d.at += Math.abs(k) < .1 ? k : k * .12; go ||= Math.abs(k) >= .1; d.el.style.translate = `0 ${d.at.toFixed(2)}px`; });
    if (go) ask();
  };
  const ask = () => { if (!raf && !still) raf = requestAnimationFrame(step); };
  addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask);

  const pointer = x => {
    const turn = x.classList.contains("x-greed") && !still && x.querySelector(".gd-car img");
    x.addEventListener("pointermove", e => {
      const r = x.getBoundingClientRect(), px = (e.clientX - r.left) / r.width;
      x.style.setProperty("--mx", (px * 2 - 1).toFixed(3)); x.style.setProperty("--my", ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3));
      const a = turn && turn.getAnimations()[0]; if (a) { a.pause(); a.currentTime = Math.max(0, Math.min(.999, px)) * 9600; }
    });
    x.addEventListener("pointerleave", () => { x.style.setProperty("--mx", 0); x.style.setProperty("--my", 0); const a = turn && turn.getAnimations()[0]; if (a) a.play(); });
  };

  const show = k => {
    const list = cards(k), rest = M.filter(e => !list.some(c => c[0] === e.slug));
    grid.innerHTML = list.map(card).join("");
    more.hidden = !rest.length; $("#moreCount").textContent = rest.length + " projects";
    $("#moreGrid").innerHTML = rest.map((e, i) => `<a class="mrow rv" href="#${e.slug}" data-case="${e.slug}" data-k="${i}"><span class="t">${e.title}</span><span class="d">${e.sector}</span><span class="s">${e.status || ""}</span><span class="go" aria-hidden="true">→</span></a>`).join("");
    const track = $("#mfTrack"); if (track) track.innerHTML = rest.map(e => `<div class="mf-item">${V(e)}</div>`).join("");
    if (io) { io.disconnect(); grid.querySelectorAll(".x").forEach(x => io.observe(x)); }
    if (matchMedia("(hover:hover)").matches) grid.querySelectorAll(".x").forEach(pointer);
    drift = [...grid.querySelectorAll(".work-link")].map(el => ({ el, z: +el.dataset.z })); ask();
  };

  const tabs = $("#workTabs");
  tabs.innerHTML = TABS.map(([t], k) => `<button type="button" aria-pressed="${!k}" data-k="${k}">${t} <span class="num">${cards(k).length}</span></button>`).join("");
  let timer;
  tabs.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b || b.getAttribute("aria-pressed") === "true") return;
    tabs.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    clearTimeout(timer); grid.classList.add("swap");
    timer = setTimeout(() => { show(+b.dataset.k); reveal(); grid.classList.remove("swap"); }, still ? 0 : 140);
  });
  setInterval(() => grid.querySelectorAll("[data-z*='/']").forEach(b => { b.textContent = now(b.dataset.z); }), 3e4);
  $("#workCount").textContent = M.length + " projects";
  show(0);
};
