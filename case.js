/* Case study, from the results down to the reflection. One layout for every project; what a project says and shows is data (KITS).
   Components are drawn with the prototype's own stylesheet inside a shadow root, so they are the product's real parts, not copies.
   script.js asks for body() when a project has a kit, and calls mount() once the page is in place. */
window.PortfolioCase = (() => {
  const KITS = {
    "great-eastern-claims": {
      css: "styles.css", font: "DM+Sans:opsz,wght@9..40,400..800", family: "DM Sans",
      main: "#003DA5", deep: "#002E7D", tint: "#EEF4FF",
      stats: [["~67%", "Faster claim reviews"], ["11", "Pages, from the control room to the final report"], ["4", "Claim types: vehicle, homeowner, building owner and manufacturer"]],
      hero: { photo: "report", pos: "50% 50%", small: "50% 50%", alt: "The final claims report on a phone, held in one hand" },
      tiles: [["Great Eastern Blue", "#003DA5"], ["White", "#FFFFFF"], ["Deep blue", "#002E7D"], ["Lines", "#E5E7EB"], ["Strong text", "#111827"]],
      /* the page, top to bottom: [title, paragraphs, kind of picture, what is in it] */
      intro: ["An AI-powered dashboard that brings claim intake, review and resolution into one place.", "It shows claims teams live volumes, status and AI results, so they know which cases to handle first."],
      shots: [{ bit: "check" }, ["toycar", "A small red model car"], { phone: "phone-index", alt: "The claims control room on a phone", pale: 1 }, ["laptop", "A claims adjuster opening a claim on a laptop"]],
      story: [
        ["The challenge", ["Suspicious claims were hard to spot in long queues across four claim types. Assessors needed AI to point at what matters, not decide for them."], "tablet", ["tab-claims", "The vehicle worklist, with a status on every claim", "The vehicle worklist, with a status on every claim"]],
        ["How I worked", ["I mapped each claim type’s journey and the evidence assessors check, then designed how AI scores and reasons appear.", "I prototyped all 11 pages for stakeholder demos, and refined the wording so flags felt helpful, not alarming."], "wide", ["imac", "The claims control room on a desktop screen, on a tidy wooden desk", "50% 0%", "46% 0%", "The claims control room, one of the 11 pages"]],
        ["One claims portal", ["Queues sorted by risk, one worklist for each claim type, and AI flags that explain themselves."], "tablets", [
          [["tab-homeowners", "Homeowners worklist"], ["tab-index", "Claims control room"], ["tab-reports", "Reports and analytics"]],
          [["tab-ai-progress", "AI assessment running"], ["tab-ai-results", "AI results with estimated costs"], ["tab-claim-detail", "Claim detail with evidence photos"], ["tab-building-owners", "Building owners worklist"]],
          [["tab-manufacturers", "Manufacturers worklist"], ["tab-final-report", "Final report"], ["tab-settings", "Settings"]]]],
        ["AI assessment", ["Damage is found part by part, with how serious it is, how sure the AI is, and what the repair should cost."], "pair", [{ photo: "head", alt: "A car headlight", pos: "42% 50%", bit: "find", cap: "What the AI found, and how sure it is" }, { phone: "phone-ai-results", alt: "AI results on a phone", cap: "Each damaged part, with its repair cost" }]],
        ["Type and colour", ["One typeface does everything. Great Eastern Blue marks the main action, and quiet greys let the claims stand out."], "tiles"],
        ["What changed", ["Explainability is a UX problem. The words around an AI score decide whether people act on it.", "<b>Claim reviews are about 67% faster.</b>"], "pair", [{ phone: "phone-claims", alt: "The vehicle worklist on a phone", pale: 1, cap: "Anomalies visible at queue level instead of buried in documents" }, { bit: "types", cap: "One consistent workflow across four claim types" }]]],
      chip: [".chip", "active"],
      /* small real parts that float over the pictures (same drawing as parts, below) */
      bits: {
        /* the AI check, start to finish: a beam reads the damage photo and marks the crack, then the findings and the total slide in */
        check: (i, p) => `<style>
          .t{position:relative;height:100%;font-size:14px}.t>div{position:absolute;inset:0;overflow:hidden}.run img,.run .tint{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
          .run .a{filter:grayscale(1) brightness(.8)}.run .tint{background:#003DA5;mix-blend-mode:screen}
          .beam{position:absolute;inset:0;border-right:2px solid #fff;background:linear-gradient(270deg,rgba(255,255,255,.42),rgba(255,255,255,0) 16%)}
          .mark{position:absolute;left:33%;top:41%;width:32%;height:28%;border-radius:6px;box-shadow:0 0 0 2px #fff}.mark b{position:absolute;left:-2px;bottom:calc(100% + 8px);padding:6px 10px;border-radius:6px;background:#fff;color:#111827;font-size:13px;font-weight:700;white-space:nowrap}
          .now{position:absolute;left:20px;right:20px;bottom:20px;height:52px;border-radius:6px;overflow:hidden;background:#fff;color:#111827;font-size:15px;font-weight:600}.now span{position:absolute;left:18px;top:0;line-height:49px;white-space:nowrap}.now i{position:absolute;left:0;bottom:0;width:100%;height:3px;background:#003DA5;transform-origin:0 0}
          .t .res{display:grid;align-content:center;gap:12px;padding:0 clamp(16px,2.6vw,40px)}.t .result-card{margin:0;padding:16px;gap:16px;box-shadow:none;flex-wrap:nowrap}.t .result-card .title{font-size:16px}.t .result-thumb{width:72px;height:72px}.t .aggregate-bar{flex-flow:row nowrap;align-items:center;margin:0;padding:16px 18px;border-radius:14px;background:#EEF4FF}
          .run{animation:run 10s infinite both}.b{animation:show 10s infinite both}.beam{animation:beam 10s infinite both}.mark{animation:mark 10s infinite both}.now i{animation:bar 10s linear infinite both}.now span{animation:s1 10s infinite both}.now span+span{animation-name:s2}.now span+span+span{animation-name:s3}
          .t .res>*{animation:up 10s calc(var(--i)*.22s) cubic-bezier(.22,1,.36,1) infinite both}
          @keyframes run{0%{opacity:0}4%,45%{opacity:1}50%,100%{opacity:0}}
          @keyframes show{0%,5%{clip-path:inset(0 100% 0 0);animation-timing-function:cubic-bezier(.45,0,.4,1)}29%,100%{clip-path:inset(0)}}
          @keyframes beam{0%,5%{transform:translateX(-100%);opacity:1;animation-timing-function:cubic-bezier(.45,0,.4,1)}29%{transform:none;opacity:1}32%,100%{transform:none;opacity:0}}
          @keyframes mark{0%,24%{opacity:0;transform:scale(1.12)}29%,100%{opacity:1;transform:none}}
          @keyframes bar{0%{transform:scaleX(0)}43%,100%{transform:none}}
          @keyframes s1{0%,13%{opacity:1;transform:none}15%,100%{opacity:0;transform:translateY(-8px)}}
          @keyframes s2{0%,15%{opacity:0;transform:translateY(8px)}17%,28%{opacity:1;transform:none}30%,100%{opacity:0;transform:translateY(-8px)}}
          @keyframes s3{0%,30%{opacity:0;transform:translateY(8px)}32%,100%{opacity:1;transform:none}}
          @keyframes up{0%,46%{opacity:0;transform:translateY(26px)}54%,92%{opacity:1;transform:none}96%,100%{opacity:0;transform:none}}
          .t .result-main{min-width:0}@media (max-width:1340px){.t{zoom:.8}}@media (max-width:1080px){.t{zoom:.58}.now,.mark b{font-size:19px}.now{height:62px}.now span{line-height:59px}}@media (max-width:600px){.t{zoom:.56}}
          @media (prefers-reduced-motion:reduce){.t *{animation:none!important}.t .run{opacity:0}}
        </style><div class="t" role="img" aria-label="The AI scans a photo of a damaged headlight and marks a microcrack, then shows two findings and a total of S$400"><div class="run"><img class="a" src="assets/case/great-eastern-claims-scan.webp" alt=""><div class="tint"></div><img class="b" src="assets/case/great-eastern-claims-scan.webp" alt=""><div class="beam"></div><div class="mark"><b>Microcrack 91%</b></div><div class="now"><span>Photo Processing</span><span>Damage Area Identification</span><span>Cost and Part Estimation</span><i></i></div></div>
          <div class="res">${[["e50b01390a_photo-1749043140503-da3546679d54", "Left Headlight - Crack Detected", "medium", "Medium", 94, "280"], ["e111c3a03c_photo-1597328290883-50c5787b7c7e", "Right Headlight - Microcrack detected", "low", "Low", 91, "120"]].map(([m, t, c, l, s, a], n) => `<div class="result-card" style="--i:${n}"><img class="result-thumb" src="${p}photos/${m}.webp" alt=""><div class="result-main"><p class="title">${t}</p><div class="result-meta"><span class="severity-pill severity-${c}">Severity: ${l}</span><span class="confidence">Confidence Score: ${s}%</span></div></div><div class="result-cost"><span class="label">Estimated Cost</span><span class="amount">S$${a}.00</span></div></div>`).join("")}<div class="aggregate-bar" style="--i:2"><p class="label">Aggregate Estimated Repair Cost</p><span class="amount">S$400.00</span></div></div></div>`,
        /* one claim of each type, the same card every time */
        types: (i, p) => `<style>.t{height:100%;display:grid;align-content:center;gap:12px}.t .claim-row{flex-wrap:nowrap;margin:0;padding:18px;gap:18px;border:0;box-shadow:none;transform:none}.t .claim-thumb{width:76px;height:76px}.t .claim-row-main{flex:1 1 0}.t .claim-id{color:#111827;font-size:17px}.t .veh-name{font-weight:500;color:#374151}.t .status-pill{width:auto;margin-left:auto}
          @media (max-width:1240px){.t{zoom:.8}}@media (max-width:1000px){.t{zoom:.6}}@media (max-width:760px){.t{zoom:.94}}@media (max-width:480px){.t{zoom:.7}}</style><div class="t" role="img" aria-label="Four claims, one of each type, in the same card layout">${[["ae6030c90a_photo-1673187139211-1e7ec3dd60ec", "Auto (Vehicles)", "Tesla Model Y", "O3491", "review", "In Review"], ["4b8b6b5bf7_photo-1598228723793-52759bba239c", "Homeowners", "Water Damage, Burst Pipe", "H1204", "pending", "Pending"], ["e5d3edb314_photo-1546627223-50c21f27a669", "Building Owners", "Structural Damage, Facade", "B0893", "resolved", "Resolved"], ["99c4d134c1_photo-1610891015188-5369212db097", "Manufacturers", "Equipment Breakdown, Conveyor", "M3021", "pending", "Pending"]].map(([m, t, d, n, c, l]) => `<div class="claim-row"><img class="claim-thumb" src="${p}photos/${m}.webp" alt=""><div class="claim-row-main"><div class="claim-id">${t}</div><div class="claim-row-veh"><span class="veh-name">${d}</span></div><div class="claim-row-meta">Claim ${n}</div></div><span class="status-pill status-${c}">${l}</span></div>`).join("")}</div>`,
        find: () => `<div class="result-card" style="display:grid;gap:14px;align-items:start;box-shadow:none"><div class="result-main"><p class="title">Left Headlight - Crack Detected</p><div class="result-meta"><span class="severity-pill severity-medium">Severity: Medium</span><span class="confidence" style="color:var(--text-mid)">Confidence Score: 94%</span></div></div><div class="result-cost" style="align-items:flex-start"><span class="label" style="color:var(--text-mid)">Estimated Cost</span><span class="amount">S$280.00</span></div></div>`
      },
      book: [[0, 12], 1, 2, 3, 4, [5, 12], [6, 12]],
      brand: ["The logo, the blue, one set of icons, and photos of the things people insure.", "assets/prototype/great-eastern/ge-logo.svg", ["photo:home", "photo:plant"]],
      system: "One set of colours, type and parts runs through all 11 pages.",
      colours: [
        ["Brand", "Blue marks the main action, and shows people where they are.", [["Great Eastern Blue", "#003DA5", "Main buttons, links and claim numbers", "blue"], ["Deep blue", "#002E7D", "Main buttons on hover", "blue-dark"], ["Light blue", "#EEF4FF", "Selected menu items and AI notes", "blue-bg"]]],
        ["Text and surfaces", "Quiet greys, so the claims stand out.", [["Strong text", "#111827", "Titles and figures", "text-strong"], ["Body text", "#4B5563", "Descriptions and labels", "text-mid"], ["Quiet text", "#6B7280", "Dates and hints", "text-muted"], ["Lines", "#E5E7EB", "Card edges and dividers", "border"], ["Page", "#F9FAFB", "Behind the cards", "bg-app"], ["Card", "#FFFFFF", "Cards, menus and fields", "white"]]],
        ["Status", "Each colour always means the same thing.", [["Amber", "#F59E0B", "Pending, or medium damage", "amber"], ["Bright blue", "#3B82F6", "In review", "blue2"], ["Green", "#10B981", "Resolved, or low damage", "green"], ["Red", "#EF4444", "High damage", ""]]]
      ],
      typeNote: "One typeface does everything. Size and weight show what to read first.",
      type: [["Claims Control Room", 28, 800, "Page title"], ["S$400.00", 28, 800, "Key figure"], ["Recent Submissions queue", 18, 700, "Card title"], ["Claim O3491", 16, 700, "Claim number"], ["Housing unit replacement suggested.", 14, 400, "Body text"], ["In Review", 12, 700, "Status label"]],
      spaceNote: "Five steps, from tight to roomy. Things that belong together sit closer.",
      space: [[8, "Icon to text"], [12, "Rows in a list"], [16, "Between small cards"], [24, "Inside a card"], [40, "Page edges"]],
      cornerNote: "Bigger things get rounder corners. Labels are fully round, so nobody mistakes them for buttons.",
      corners: [[8, "Fields"], [10, "Buttons"], [14, "Cards"], [16, "AI result cards"], [100, "Status labels"]],
      iconNote: "Solid and simple, on a 24px grid. Most sit next to a word, so nobody has to guess.",
      icons: [
        ["Homeowners", "<path fill=\"currentColor\" d=\"M12 3.2 3 10.5V20a1 1 0 0 0 1 1h5v-6h6v6h5a1 1 0 0 0 1-1v-9.5L12 3.2z\"/>"],
        ["Vehicles", "<path fill=\"currentColor\" d=\"M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11h.5A1.5 1.5 0 0 1 21 12.5V17a1 1 0 0 1-1 1h-1a2 2 0 1 1-4 0H9a2 2 0 1 1-4 0H4a1 1 0 0 1-1-1v-4.5A1.5 1.5 0 0 1 4.5 11H5zm2.1 0h9.8l-1-3H8.1l-1 3zM6.5 16a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm11 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2z\"/>"],
        ["Building owners", "<path fill=\"currentColor\" d=\"M4 21V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v6h5a1 1 0 0 1 1 1v10h-7v-4h-3v4H4zm3-14h2v2H7V7zm4 0h2v2h-2V7zm-4 4h2v2H7v-2zm4 0h2v2h-2v-2zm-4 4h2v2H7v-2zm4 0h2v2h-2v-2zm6-1h2v2h-2v-2zm0 4h2v2h-2v-2z\"/>"],
        ["Manufacturers", "<path fill=\"currentColor\" d=\"M3 21V11l5 3.2V11l5 3.2V11l6 3.75V21H3zM6 5h2v3H6V5zm5-2h2v3h-2V3zm5 3h2v3h-2V6z\"/>"],
        ["Photo", "<path fill=\"currentColor\" d=\"M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 2v9.6L9 12l3 3 4-4 3 3V7H5zm3 1a2 2 0 1 1 0 4 2 2 0 0 1 0-4z\"/>"],
        ["Date", "<path fill=\"currentColor\" d=\"M7 2v2H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2H7zM5 9h14v10H5V9zm2 3h4v4H7v-4z\"/>"],
        ["In progress", "<path fill=\"currentColor\" d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16zm-1 2v6l5 3 1-1.6-4-2.4V6h-2z\"/>"],
        ["Notice", "<path fill=\"currentColor\" d=\"M12 3 1 21h22L12 3zm0 5 6.9 11H5.1L12 8zm-1 3v4h2v-4h-2zm0 5.5v2h2v-2h-2z\"/>"],
        ["AI check", "<path fill=\"currentColor\" d=\"M4 19h16v2H4v-2zm1-3 4.5-6 3.5 4 5.5-7.5L21 10l-1.6 1.2-2.4-3.2-5.5 7.5-3.5-4L6.6 17 5 16z\"/>"],
        ["Report", "<path fill=\"currentColor\" d=\"M6 2h9l5 5v15a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm8 1.5V8h4.5L14 3.5zM8 13h8v1.5H8V13zm0 3.5h8V18H8v-1.5zM8 9.5h4V11H8V9.5z\"/>"],
        ["Download", "<path fill=\"currentColor\" d=\"M12 3v10.2l3.6-3.6L17 11l-5 5-5-5 1.4-1.4L11 13.2V3h1zM5 19h14v2H5v-2z\"/>"],
        ["Open", "<path fill=\"currentColor\" d=\"M13 5l7 7-7 7-1.4-1.4L16.2 13H4v-2h12.2l-4.6-4.6L13 5z\"/>"]],
      parts: [
        ["Buttons", "The solid blue button is the next step. Everything else is quieter.", i => `<div class="r"><s><a class="btn btn-primary">${i("AI check", "icon-sm")}Execute Anomaly Detection</a><u>Main</u></s><s><a class="btn btn-primary" style="background:var(--blue-dark)">${i("AI check", "icon-sm")}Execute Anomaly Detection</a><u>Main, on hover</u></s><s><a class="btn btn-ghost">Request Manual Review</a><u>Second choice</u></s><s><a class="btn-link">&lt; Back to Worklist</a><u>Link</u></s><s><a class="btn btn-primary" style="opacity:.6">Submit Case</a><u>Not ready yet</u></s></div>`],
        ["Status labels", "Where a claim stands, in one or two words.", () => `<div class="r"><s><span class="status-pill status-pending">Pending</span><u>Waiting for a person</u></s><s><span class="status-pill status-review">In Review</span><u>Being checked</u></s><s><span class="status-pill status-resolved">Resolved</span><u>Finished</u></s></div>`],
        ["Damage level", "How serious the AI thinks it is. Square corners set it apart from status.", () => `<div class="r"><s><span class="severity-pill severity-low">Severity: Low</span><u>Repair or polish</u></s><s><span class="severity-pill severity-medium">Severity: Medium</span><u>Replace the part</u></s><s><span class="severity-pill severity-high">Severity: High</span><u>Look at this first</u></s></div>`],
        ["Filters", "Narrow a long queue in one click. Try them.", () => `<div class="filter-chips" role="group" aria-label="Filter example">${["All Claims", "Pending Review", "AI Analyzing", "Resolved"].map((t, n) => `<button type="button" class="chip${n ? "" : " active"}" aria-pressed="${!n}">${t}</button>`).join("")}</div>`],
        ["Form field", "The label stays above the field while you type.", () => `<div class="r r-top"><s class="w"><span class="form-row"><label for="k-f1">Plate number</label><input id="k-f1" placeholder="e.g. SJH1234A"></span><u>Empty</u></s><s class="w"><span class="form-row"><label for="k-f2">Plate number</label><input id="k-f2" value="SGH492L" style="border-color:var(--blue);box-shadow:0 0 0 3px var(--blue-bg)"></span><u>Typing</u></s></div>`],
        ["Claim row", "One claim, one line: photo, car, evidence and status.", (i, p) => `<div class="claim-row"><img class="claim-thumb" src="${p}photos/ab73b4b9f0_photo-1654027197679-84c14708d5de.webp" alt="" loading="lazy"><div class="claim-row-main"><div class="claim-id">Claim O3493</div><div class="claim-row-veh"><span class="veh-name">Honda Civic</span><span class="divider"></span><span class="veh-plate">SYY229P</span></div><div class="claim-row-meta">Claimant: Dejonte K. • July 17, 2025</div></div><div class="claim-pics"><span class="count">15</span><span class="label">Damage Pics</span></div><span class="status-pill status-resolved">Resolved</span></div>`],
        ["AI finding", "What it found, how sure it is and what it costs, always together.", (i, p) => `<div class="result-card"><img class="result-thumb" src="${p}photos/e111c3a03c_photo-1597328290883-50c5787b7c7e.webp" alt="" loading="lazy"><div class="result-main"><p class="title">Right Headlight - Microcrack detected</p><div class="result-meta"><span class="severity-pill severity-low">Severity: Low</span><span class="confidence">Confidence Score: 91%</span></div><p class="desc">Buffing/polishing suggested.</p></div><div class="result-cost"><span class="label">Estimated Cost</span><span class="amount">S$120.00</span></div></div>`]
      ],
      /* the finished screen: which poster, then [part, what it does here, left, top, width, height] in % of the picture */
      whole: ["assets/posters/great-eastern-claims-4.webp", "AI Results", [
        ["Light blue tab", "Shows you are in Claims.", 41.8, 1.4, 6.6, 5.4],
        ["Page title", "The largest text, so it is read first.", 18.6, 16.4, 27, 5],
        ["Damage level", "Amber means medium.", 29, 32.3, 8.2, 3],
        ["Key figure", "Bold and blue, always on the right.", 87.2, 31.6, 9.3, 5.6],
        ["AI note", "Light blue groups the AI’s total.", 18.9, 61.8, 78.6, 9],
        ["Main button", "The next step, bottom right.", 76.8, 74, 20.4, 6.4]
      ]],
      host: "--blue:#003DA5;--blue-dark:#002E7D;--blue-bg:#EEF4FF;--text-strong:#111827;--text-mid:#4B5563;--text-muted:#6B7280;--border:#E5E7EB;--bg-app:#F9FAFB;--white:#fff;--amber:#F59E0B;--blue2:#3B82F6;--green:#10B981;--amber-bg:#FEF3C7;--blue2-bg:#DBEAFE;--green-bg:#D1FAE5;--row-head-bg:#F9FAFB;--radius-lg:14px;--radius-xl:16px;--shadow-card:0 6px 9px rgba(0,0,0,.04);--shadow-btn:0 8px 9px rgba(0,61,165,.2);font-family:'DM Sans',system-ui,sans-serif;color:#111827;line-height:1.3"
    },
    ...window.CASE_KITS /* the other projects: case-kits.js */
  };

  /* the red silk wave from the MUFG site (assets/prototype/mufg/script.js, "Silk wave"), same drawing. Runs only while it is on screen */
  const wave = cv => {
    const ctx = cv.getContext("2d"), N = 70; let W, H, raf = 0, on = false;
    const draw = t => {
      ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1; ctx.clearRect(0, 0, W, H); ctx.globalCompositeOperation = "lighter";
      const step = Math.max(6, W / 160), amp = H * .1, g = ctx.createLinearGradient(0, 0, W, 0);
      [[0, "rgba(150,0,0,0)"], [.3, "rgba(230,0,0,.8)"], [.62, "rgba(255,40,35,1)"], [.85, "rgba(255,170,150,1)"], [1, "rgba(255,236,230,1)"]].forEach(s => g.addColorStop(...s));
      ctx.strokeStyle = ctx.fillStyle = g; ctx.lineWidth = 1.4;
      const y = (x, s, k) => { const u = x / W, open = .35 + .65 * Math.pow(Math.sin(u * 3.2 + t * .3 + 1.7) * .5 + .5, 1.5); return H * .68 + Math.sin(u * 2.3 + t * .22) * amp + Math.sin(u * 5.1 + t * .37 + 1.3) * amp * .35 - u * H * .16 + s * H * .4 * open + Math.sin(u * 4.2 + k * .11 + t * .5) * H * .018 * (.5 + Math.abs(s)); };
      const line = (s, k) => { for (let x = -step; x <= W + step; x += step) ctx.lineTo(x, y(x, s, k)); };
      ctx.globalAlpha = .38; ctx.beginPath(); line(-.42, 0); for (let x = W + step; x >= -step; x -= step) ctx.lineTo(x, y(x, .42, N)); ctx.fill();
      for (let k = 0; k < N; k++) { const s = k / (N - 1) - .5; ctx.globalAlpha = .3 * (1 - Math.abs(s) * 1.1); ctx.beginPath(); line(s, k); ctx.stroke(); }
    };
    const loop = now => { raf = 0; if (!on || !cv.isConnected) return; draw(now / 1000); raf = requestAnimationFrame(loop); };
    new ResizeObserver(() => { const d = Math.min(devicePixelRatio || 1, 1.5); W = cv.clientWidth; H = cv.clientHeight; if (!W) return; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); draw(raf ? performance.now() / 1000 : 2.5); }).observe(cv);
    if (!matchMedia("(prefers-reduced-motion:reduce)").matches) new IntersectionObserver(([x]) => { on = x.isIntersecting; if (on && !raf) raf = requestAnimationFrame(loop); }).observe(cv.closest(".s-wave"));
  };

  const lum = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
  const pic = (e, n, alt = "") => `<img src="${n.includes("/") ? n : `assets/case/${e.slug}-${n}.webp`}" alt="${alt}" loading="lazy" decoding="async" draggable="false">`;
  const at = e => KITS[e.slug].base || e.proto.base;
  const photo = (e, n) => pic(e, n.replace("bg:", ""));
  const bit = (e, n) => `<span class="k-live" data-part="${n}" data-base="${at(e)}" data-slug="${e.slug}"></span>`;
  const phone = (e, n, alt) => `<span class="k-ph">${pic(e, n, alt)}</span>`;
  /* fills the empty slot after an odd number of desktop screens */
  const mobiles = (e, shots) => `<figure class="scr rv"><div class="k-gm">${shots.map(([n, alt]) => phone(e, n, alt)).join("")}</div><figcaption>On a phone</figcaption></figure>`;
  const laptop = (e, o) => `<span class="k-lap"><span>${pic(e, o.shot, o.alt)}</span><i></i></span>`;
  /* the big picture under each part of a story page */
  const cut = (e, o) => `<figure class="rv"><div class="s-sq${o.pale ? " pale" : ""}">${o.phone ? phone(e, o.phone, o.alt) : o.photo ? pic(e, o.photo, o.alt).replace("<img", `<img style="object-position:${o.pos}"`) : ""}${o.bit ? bit(e, o.bit) : ""}</div>${o.cap ? `<figcaption>${o.cap}</figcaption>` : ""}</figure>`;
  const under = cap => `<div class="s-cap rv">${cap}</div>`; /* one line under a big picture, saying what it shows */
  /* the contents list reads the same on every project; the headings stay each project's own */
  const CONTENTS = { tablets: "The screens", pair: "Up close" }, inList = (t, kind) => t === "What changed" ? t : CONTENTS[kind] || t;
  const MEDIA = {
    tablet: (e, [n, alt, cap]) => `<div class="s-tab rv">${pic(e, n, alt)}</div>${under(cap)}`,
    tablets: (e, rows) => `<div class="s-rows rv">${rows.map(r => `<div>${r.map(([n, alt]) => `<span class="s-tab">${pic(e, n, alt)}</span>`).join("")}</div>`).join("")}</div>`,
    wide: (e, [n, alt, pos, small, cap]) => `<div class="s-wide k-pic">${pic(e, n, alt).replace("<img", `<img style="--pos:${pos};--small:${small}"`)}</div>${under(cap)}`,
    /* MUFG's own silk wave, drawn live */
    wave: (e, line) => `<div class="s-wide s-wave k-pic"><div><canvas aria-hidden="true"></canvas><p>${line}</p></div></div>`,
    pair: (e, l) => `<div class="s-pair">${l.map(o => cut(e, o)).join("")}</div>`,
    tiles: e => { const k = KITS[e.slug]; return `<div class="k-tiles s-wide k-pic">${k.tiles.map(([n, h], i) => `<div style="background:${h};color:${lum(h) > .2 ? (i % 2 && lum(h) > .5 && lum(h) + .05 > 4.5 * (lum(k.main) + .05) ? k.main : "#111827") : "#fff"}"><b aria-hidden="true">${["Aa", "Cc", "Ee", "Rr", "Hh"][i]}</b><span>${n}<em>${h.slice(1)}</em></span></div>`).join("")}</div>`; }
  };
  /* a whole page: what it is, four pictures, then one title, one short text and one big picture at a time */
  const story = e => {
    const k = KITS[e.slug];
    return `<div class="kase v2" style="--kb:${k.main};--kt:${k.tint};--kp:${k.pale || "#DCE7FB"};--kf:${k.stack || `'${k.family}'`}">
    <section class="k-intro"><div class="rv">${k.intro.map(p => `<p>${p}</p>`).join("")}</div><dl class="rv">${[["Role", e.role], ["Delivered", e.deliverables], ["Status", e.status], ...(WON[e.slug] ? [] : [["Experience", window.WORK_LINES[e.slug]]])].map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join("")}</dl></section>
    <div class="s-shots">${k.shots.map(o => `<div class="rv${o.pale ? " pale" : ""}${o.scene ? " s-scene" : ""}"${o.scene ? ' aria-hidden="true"' : ""}>${o.scene ? "" : o.bit ? bit(e, o.bit) : o.phone ? phone(e, o.phone, o.alt) : pic(e, ...o)}</div>`).join("")}</div>
    ${k.story.map(([t, ps, kind, o], i) => `<section class="s-part" data-toc="${inList(t, kind)}"><h2 class="k-h rv">${t}</h2>${ps.map(p => `<p class="rv">${p}</p>`).join("")}${MEDIA[kind](e, o)}</section>${i === 1 ? CaseFlow.html(e.slug) : ""}`).join("")}</div>`;
  };
  const win = (e, n, alt, over = "") => `<span class="k-win"><i aria-hidden="true"></i><span class="k-shot">${pic(e, n, alt)}${over}</span></span>`;
  /* the ways to show a feature; a project picks its own mix, so no two on a page look alike */
  const SCENES = {
    laptop: (e, w, o) => `<div class="k-s1">${w}<div class="k-scene${o.photo ? "" : " flat"} rv">${o.photo ? photo(e, o.photo) : ""}${laptop(e, o)}</div></div>`,
    mosaic: (e, w, o) => `<div class="k-s2">${w}<div class="k-mos"><div class="k-t rv">${photo(e, o.photo)}${o.bit ? bit(e, o.bit) : ""}</div><div class="k-t pale rv">${o.pale ? bit(e, o.pale) : pic(e, o.shot, o.shotAlt)}</div><div class="k-t tall rv"${o.tall ? ` style="background:${o.tall}"` : ""}>${phone(e, o.phone, o.alt)}</div></div></div>`,
    photo: (e, w, o) => `<div class="k-s3${o.scan ? "" : " clear"}${o.bit ? "" : " bare"}${o.inset ? " inset" : ""}${o.stack ? " stack" : ""}${o.fit ? " fit" : ""}">${o.video ? `<video muted loop playsinline preload="none" poster="assets/case/${e.slug}-${o.photo}.webp" data-src="${o.video}" aria-hidden="true"></video>` : photo(e, o.photo).replace('alt=""', `alt="${o.alt || ""}"`).replace("<img", `<img style="object-position:${o.pos || ""};--small:${o.small || "50% 50%"}"`)}${o.scan ? '<span class="k-scan" aria-hidden="true"></span>' : ""}<div class="k-over">${w}${o.bit ? `<div class="k-find${o.wide ? " wide" : ""} rv">${bit(e, o.bit)}</div>` : ""}</div></div>`,
    phones: (e, w, o) => `<div class="k-s4">${w}<div class="k-fan rv">${o.shots.map(([n, alt]) => phone(e, n, alt)).join("")}</div></div>`,
    window: (e, w, o) => `<div class="k-s5"${o.bg ? ` style="background:${o.bg}"` : ""}>${w}<div class="rv">${win(e, o.shot, o.alt)}</div></div>`,
    cards: (e, w, o) => `<div class="k-s6"><div class="k-hold">${w}<div class="k-row rv" tabindex="0" role="region" aria-label="Examples, scroll sideways" style="--w:${o.w}px"><div class="k-track">${o.bits.map(n => bit(e, n)).join("")}</div></div></div></div>`,
    float: (e, w, o) => `<div class="k-s7">${w}<div class="k-air">${o.bits.map(n => `<div class="rv">${bit(e, n)}</div>`).join("")}</div></div>`,
    deck: (e, w, o) => `<div class="k-s8">${w}<div class="k-deck rv">${o.imgs.map((n, i) => `<span style="--i:${i - (o.imgs.length - 1) / 2}">${pic(e, n)}</span>`).join("")}</div></div>`,
    /* a row of buttons that swaps the picture */
    tabs: (e, w, o) => `<div class="k-tabs rv">${pic(e, o.shots[0][0], `${o.shots[0][1]} scene`)}<div role="group" aria-label="Choose a scene">${o.shots.map(([n, t], i) => `<button type="button" aria-pressed="${!i}" data-shot="assets/case/${e.slug}-${n}.webp">${t}</button>`).join("")}</div></div>`,
    /* drag, or use the arrow keys, to turn it */
    spin: (e, w, o) => `<div class="k-s1">${w}<div class="k-spin rv" data-n="${o.n}">${pic(e, "turn-00", o.alt)}<input type="range" min="0" max="${o.n - 1}" value="0" aria-label="Turn the car" aria-valuetext="0 degrees"><span aria-hidden="true">Drag to turn</span></div></div>`,
    film: (e, w, o) => `<div class="k-s1">${w}<video class="k-film rv" controls muted loop playsinline preload="none" poster="${o.poster}" data-src="${o.src}" aria-label="${e.title}, the reel"></video></div>`,
    theme: (e, w, o) => `<div class="k-s1">${w}<div class="k-theme rv">${pic(e, o.light, `${e.title} in light mode`)}<span>${pic(e, o.dark, "The same page in dark mode")}</span><input type="range" min="0" max="100" value="50" aria-label="Compare light and dark mode"></div></div>`
  };
  /* brand board tiles, by prefix */
  const tile = (e, s) => { const [t, v] = s.split(/:(.*)/); return `<span class="k-ptile ${t}">${{ photo: () => pic(e, v), bg: () => pic(e, v), cards: () => v.split(",").map(n => pic(e, `assets/work/moment-${n}.webp`)).join(""), icons: () => v.split(",").map(n => pic(e, `${at(e)}assets/icon-${n}.webp`)).join(""), serif: () => v, swoosh: () => "" }[t]()}</span>`; };
  const glyph = (x, c = "") => `<svg ${x[2] || 'viewBox="0 0 24 24"'} class="${c}" aria-hidden="true">${x[1]}</svg>`;

  /* the full system as a brand book: menu on the left, one grid, every page built the same way. k.book lists the parts in order: an index is half a row, [index, columns out of 12, zoom] is anything else */
  const book = (e, k, base, head, weight) => {
    const name = f => (!f || f.startsWith("-apple") ? k.family : f).split(",")[0].replace(/['"]/g, "").trim(), faces = [...new Map(k.type.map(t => [name(t[4]), t[4] || k.family])).values()]; /* one per typeface */
    const page = (id, title, note, html) => `<section class="b-sec" data-sec="${id}">${head(title, note)}${html}</section>`;
    const swatch = ([n, hex, job]) => `<li><button type="button" data-copy="${hex}" class="${lum(hex) > .19 ? "lt" : ""}${lum(hex) > .7 ? " edge" : ""}" style="background:${hex}" aria-label="${n}, ${hex}. ${job}. Copy the code"><b>${n}</b>${job === `${n} label` ? "" : `<span>${job}</span>`}<code>${hex}</code></button></li>`;
    const tiles = l => `<ul class="b-tiles" style="--n:${l.length > 5 ? (l.length % 4 ? l.length % 5 ? 3 : 5 : 4) : l.length}">${l.join("")}</ul>`; /* full rows only */
    const pages = [["Brand"], ["Colour"], ["Type"], ["Icons"], ["Space"], ["Components"]];
    return `<dialog class="k-full book" aria-label="${e.title}, the full design system">
      <div class="b-side"><img src="${k.brand[1]}" alt="${k.logoAlt || e.client} logo"><div role="group" aria-label="Pages">${pages.map(([t], i) => `<button type="button" data-go="${t}" aria-current="${!i}">${t}</button>`).join("")}</div></div>
      <button type="button" class="k-x" aria-label="Close">${glyph([0, '<path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'])}</button>
      <div class="b-main" tabindex="0" role="region" aria-label="Design system">
        <section class="b-cover" data-sec="Brand"><div><p>${k.brand[0]}</p></div>${tile(e, k.brand[2][0])}</section>
        ${page("Colour", "Colour", `${k.colours[0][1]} Pick a colour to copy its code.`, k.colours.map(([t, note, l], i) => `${i ? `<div class="b-sub"><h4>${t}</h4><p>${note}</p></div>` : ""}<ul class="b-cols${i ? "" : " lead"}" style="--n:${Math.max(l.length, 2)}">${l.map(swatch).join("")}</ul>`).join(""))}
        ${page("Type", "Type", k.typeNote, `<ul class="b-faces" style="--n:${faces.length}">${faces.map(f => `<li style="font-family:${f}"><span>Aa</span><b>${name(f)}</b><small>${k.type.filter(t => name(t[4]) === name(f)).map(t => t[3]).join(", ")}</small>${faces.length > 1 ? "" : "<em>ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789</em>"}</li>`).join("")}</ul>
          <ul class="b-scale">${k.type.map(([t, z, w, u, f]) => `<li><small><b>${u}</b>${+z.toFixed(1)}px ${weight(w)}</small><span style="font-size:min(${z}px,9vw);font-weight:${w}${f ? `;font-family:${f}` : ""}">${t}</span></li>`).join("")}</ul>`)}
        ${page("Icons", "Icons", k.iconNote, tiles(k.icons.map(x => `<li><i>${glyph(x)}</i><b>${x[0]}</b></li>`)))}
        ${page("Space", "Space and corners", `${k.spaceNote} ${k.cornerNote}`, tiles(k.space.map(([n, u]) => `<li><i class="gap" style="gap:${n}px"><s></s><s></s></i><b>${u}</b><code>${n}px</code></li>`)) + tiles(k.corners.map(([n, u]) => `<li><i class="cor"><s style="border-top-left-radius:${Math.min(n, 88)}px"></s></i><b>${u}</b><code>${n >= 100 ? "Fully round" : n + "px"}</code></li>`)))}
        ${page("Components", "Components", "The real parts, taken from the finished product.", `<div class="b-parts">${k.book.map(b => [].concat(b)).map(([i, c = 6, z = 1]) => [i, c, z, ...k.parts[i]]).map(([i, c, z, t, d]) => `<figure class="k-pt" style="--c:${c};--z:${z}"><div class="k-live" data-part="${i}" data-base="${base}" data-slug="${e.slug}"></div><figcaption><b>${t}</b><span>${d}</span></figcaption></figure>`).join("")}</div>`)}
      </div><p class="k-said" role="status"></p></dialog>`;
  };

  /* a measured result, matching the CV; only projects that have one. The others say what the experience is like, in the facts lower down */
  const WON = {
    "oracle-ai-email": "100+ emails made, 1–2 days saved on each",
    "great-eastern-claims": "About 67% faster claim reviews",
    "grab-employee-portal": "About 73% less time finding things",
    "oracle-customer-moments": "Used by about 66% of the sales team",
    "oracle-autonomous-db": "About 30% faster time to first insight",
    "changi-oracle-cloud": "Helped move the deal to its next stage",
    "tata-motors-ai": "Helped move the deal to its next stage",
  };
  /* the opening of a page: title, one line, a full-width picture. "next" is the same opening, waiting at the end of the page before it */
  const opening = (e, next) => {
    const k = KITS[e.slug], h = k.hero, t = next ? "h2" : "h1";
    return `<${next ? `a href="work/${e.slug}/" data-case="${e.slug}"` : `section data-toc="Overview"`} class="k-hero${next ? " k-next" : ""}"><div class="k-hw">${next ? '<p class="k-nl">Next case study</p>' : `<a class="k-back" href="work/" data-sec="work"><span class="lf" aria-hidden="true">→</span>All work</a>`}<${t} class="k-ht">${e.title}${next ? ' <i class="ar" aria-hidden="true">→</i>' : ""}</${t}>${next ? "" : `<div class="k-hs"><div class="k-hl">${WON[e.slug] ? `<p class="k-won">${WON[e.slug]}</p>` : ""}<p>${e.summary}</p></div><div>${e.live ? `<a class="btn big${/robertazucena\.com/.test(e.live) ? "" : " live-site"}" href="${e.live}"${/robertazucena\.com/.test(e.live) ? ` data-view="${e.title}"` : ""} target="_blank" rel="noopener">${/robertazucena\.com/.test(e.live) ? "View live prototype" : "View live site"}</a>` : ""}</div></div>`}</div><div class="k-pic"><img src="assets/case/${e.slug}-${h.photo}.webp" alt="${next ? "" : h.alt}" style="--pos:${h.pos};--small:${h.small}" decoding="async" draggable="false"${next ? ' loading="lazy"' : ""}></div></${next ? "a" : "section"}>`;
  };
  /* clicked on the picture, the title may be off screen: glide to it first, so its drafting is seen */
  const reach = from => new Promise(go => {
    const label = from.querySelector(".k-nl").getBoundingClientRect(), title = from.querySelector(".k-ht").getBoundingClientRect();
    if (label.top >= 70 && title.bottom <= innerHeight - 50) return go();
    const to = Math.max(0, Math.min(scrollY + from.getBoundingClientRect().top - innerHeight * .25, document.documentElement.scrollHeight - innerHeight)), t0 = performance.now();
    scrollTo({ top: to, behavior: "smooth" });
    (function wait() { if (Math.abs(scrollY - to) < 2) return setTimeout(go, 80); if (performance.now() - t0 > 1200) { scrollTo({ top: to, behavior: "instant" }); return go(); } requestAnimationFrame(wait); })();
  });
  /* the next opening, right where it stands: its title is drafted again, then title and picture slide up and become the page */
  const fly = async (from, e, done) => {
    const hold = ev => ev.preventDefault(), held = ["wheel", "touchmove"]; held.forEach(t => addEventListener(t, hold, { passive: false })); /* the page behind stays put, or the two would part */
    await reach(from);
    const wait = 760, nav = document.getElementById("nav"), ease = { duration: 760, delay: wait, easing: "cubic-bezier(.65,0,.15,1)", fill: "both" }, q = (r, s) => r.querySelector(s), top = x => x.getBoundingClientRect().top;
    const box = document.createElement("div"); box.className = "k-fly"; box.inert = true; box.innerHTML = opening(e); document.body.append(box);
    const start = top(from), shift = s => top(q(from, s)) - start - top(q(box, s)), moves = [".k-ht", ".k-pic"].map(s => [s, shift(s)]);
    /* the label and the arrow are only on the old page: the arrow goes at once, the label as the slide starts */
    [[".ar", 0], [".k-nl", wait]].forEach(([s, delay]) => { const was = q(from, s), r = was.getBoundingClientRect(), c = was.cloneNode(true); c.style.cssText = `position:absolute;margin:0;transform:none;font:${getComputedStyle(was).font};left:${r.left}px;top:${r.top - start}px`; q(box, ".k-hero").append(c); c.animate({ opacity: [1, 0] }, { duration: 220, delay, fill: "both" }); });
    [".k-hs", ".k-back"].forEach(x => q(box, x).animate({ opacity: [0, 1] }, { duration: 420, delay: wait + 620, fill: "both" }));
    const bar = nav.animate({ opacity: [1, 0] }, { duration: 180, delay: wait, fill: "forwards" });
    moves.forEach(([s, y]) => q(box, s).animate({ transform: [`translateY(${y}px)`, "none"] }, ease));
    box.animate({ transform: [`translateY(${start}px)`, "none"] }, ease);
    Loader.trace(q(box, ".k-ht"), wait - 40);
    setTimeout(() => {
      held.forEach(t => removeEventListener(t, hold));
      done(); bar.cancel(); nav.classList.remove("is-hidden"); nav.animate({ opacity: [0, 1] }, 420);
      const img = document.querySelector("#case .k-hero img");
      img?.parentElement.classList.add("in", "still"); /* already open: it slid in */
      Promise.race([img ? img.decode().catch(() => {}) : 0, new Promise(r => setTimeout(r, 900))]).then(() => box.animate({ opacity: [1, 0] }, 260).finished.then(() => box.remove()));
    }, wait + 1060);
  };
  const body = (e, gallery) => {
    const k = KITS[e.slug]; if (k.story) return story(e);
    const base = at(e), [wn, wt, pins] = k.whole;
    const told = new Set(); /* features shown so far; "more" adds to the scene before it, "at" names the feature to show */
    /* the first result wears the first brand colour that stands out on the dark band; Greed keeps red for the car */
    const lift = x => (lum(x) + .05) / (lum(k.deep) + .05), lead = k.lead || k.colours[0][2].map(c => c[1]).find(x => lift(x) > 2.2 && lum(x) < .8) || "#FFFFFF"; /* white, with the words in the brand colour */
    /* every part of the system opens with the same title row the solution uses */
    const head = (t, p) => `<div class="k-words rv"><h3>${t}</h3><p>${p}</p></div>`;
    const weight = w => w >= 800 ? "extra bold" : w >= 700 ? "bold" : w >= 600 ? "semibold" : w >= 500 ? "medium" : w >= 400 ? "regular" : "light";
    return `<div class="kase${k.night ? " night" : ""}" style="--kb:${k.main};--kd:${k.deep};--kt:${k.tint};--kf:${k.stack || `'${k.family}'`}">
    <section class="k-stats" data-toc="Results" aria-label="Results">${k.stats.map(([v, d]) => `<div class="rv"><b>${v}</b><p>${d}</p></div>`).join("")}</section>

    <section class="k-band k-ch" data-toc="Challenge"><div class="k-in">
      <h2 class="rv">The challenge</h2>
      <p class="k-xl rv">${e.challenge}</p>
      <div class="k-in2 rv"><h3>What I learned</h3><p>${e.insight}</p></div>
      <div class="k-peek rv">${win(e, k.peek[0], `${e.title}, ${k.peek[1]} page`)}</div>
    </div></section>

    <section class="k-sec" data-toc="Approach">
      <h2 class="k-h rv">How I worked</h2>
      <ol class="k-steps">${e.approach.map(([t, d]) => `<li class="rv"><h3>${t}</h3><p>${d}</p></li>`).join("")}</ol>
    </section>

    <section class="k-sec k-sol" data-toc="Solution">
      <div class="k-top"><h2 class="k-h rv">${e.solution}</h2><p class="rv">${e.overview}</p></div>
      ${k.scenes.map(([s, o]) => { const n = o.at ?? told.size, f = o.more ? ["", ""] : e.features[n]; if (!o.more) told.add(n); return SCENES[s](e, `<div class="k-words rv"><h3>${f[0]}</h3><p>${f[1]}</p></div>`, o); }).join("")}
      ${e.features.length > told.size ? `<div class="k-rest rv">${e.features.filter((_, i) => !told.has(i)).map(([t, d]) => `<div><h3>${t}</h3><p>${d}</p></div>`).join("")}</div>` : ""}
    </section>

    <section class="k-band k-ds" data-toc="Design system"><div class="k-in">
      <div class="k-top"><h2 class="k-h rv">The design system</h2><p class="rv">${k.system} Pick any piece of this real screen to see it up close, then open the full design system below it for every colour, font, icon and part.</p></div>
        <div class="k-lens rv">
          <div class="k-cam"><span>${pic(e, wn, `${e.title}, ${wt} page`)}${pins.map(([, , x, y, w, h], i) => `<i class="k-pin" data-i="${i}" data-box="${[x, y, w, h]}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%" aria-hidden="true"></i>`).join("")}</span></div>
          <div class="k-dock"><div class="k-cap" aria-live="polite"><b>${wt}</b><span>The whole screen</span></div>
            <div class="k-cuts" role="group" aria-label="Pieces of the screen">${pins.map(([t, d], i) => `<button type="button" data-i="${i}" data-say="${d}" aria-pressed="false" aria-label="${t}"><span>${pic(e, wn)}</span></button>`).join("")}</div></div></div>
      <button type="button" class="k-open rv" aria-haspopup="dialog"><span><b>See the full design system</b><em>Colours, type, icons, spacing and the real parts</em></span><span class="k-hint" aria-hidden="true">${k.icons.slice(0, 5).map(x => glyph(x)).join("")}</span><i aria-hidden="true">${glyph([0, '<path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'])}</i></button>
      ${book(e, k, base, head, weight)}
    </div></section>

    <section class="k-sec gal-ch" data-toc="Screens"><h2 class="k-h rv">Every page</h2>${k.mobiles ? gallery.replace(/<\/figure>(?![\s\S]*<\/figure>)/, `</figure>${mobiles(e, k.mobiles)}`) : gallery}</section>

    <section class="k-band k-end" data-toc="Outcome"><div class="k-in">
      <h2 class="rv">What changed</h2>
      <ul class="rv">${e.outcomes.map((o, i) => `<li${i ? "" : ` style="background:${lead};color:${lead === "#FFFFFF" ? k.main : lum(lead) > .19 ? "#0F1113" : "#fff"}"`}>${o}</li>`).join("")}</ul>
      <div class="k-carry rv"><div><h2>What I’d carry forward</h2><p class="k-xl">${e.reflection}</p></div>${tile(e, k.brand[2][1])}</div>
    </div></section></div>`;
  };

  const mount = root => {
    root.querySelectorAll(".k-live").forEach(el => {
      const k = KITS[el.dataset.slug], base = el.dataset.base, icon = (n, c = "") => glyph(k.icons.find(x => x[0] === n) || [0, ""], c), n = el.dataset.part;
      const draw = n in k.bits ? k.bits[n] : k.parts[+n][2], live = typeof draw === "function" || k.parts[+n]?.[3];
      el.toggleAttribute("inert", !live);
      el.attachShadow({ mode: "open" }).innerHTML = `${k.css.split(" ").map(c => `<link rel="stylesheet" href="${base}${c}">`).join("")}<style>
        :host{${k.host};display:block}
        .stagger-item,.is-in,.reveal,[data-hero]{opacity:1!important;transform:none!important;animation:none!important;transition:none!important}
        .r{display:flex;flex-wrap:wrap;gap:24px 28px;align-items:flex-end}.r.r-top{align-items:flex-start}.r s{display:grid;grid-template-columns:minmax(0,1fr);max-width:100%;gap:12px;justify-items:start;text-decoration:none;min-width:0}.r s.w{flex:1 1 200px;justify-items:stretch}.r s[style],.r s.full{justify-items:stretch}.r s.full{width:100%}.r s>span{min-width:0;max-width:100%}.r .row{display:flex;flex-wrap:wrap;gap:8px}
        .r s.dark{align-self:stretch;padding:24px;border-radius:14px;background:#14110F}.r s.dark u{color:#fff}
        .r u{font:400 13px/1.3 "Geist",sans-serif;color:#4B5563;text-decoration:none}.r a{cursor:default}.form-row{margin:0}
        @media (max-width:600px){.result-card{flex-wrap:wrap}.result-cost{align-items:flex-start}}${k.fix || ""}${el.closest(".k-pt") ? ".r *{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}" /* Safari draws nothing for a blurred part inside columns */ : ""}${el.closest(".book") ? ":host{zoom:var(--z)}.r{justify-content:safe center}.r s{justify-items:center}" : ""}</style>${typeof draw === "function" ? draw(icon, base) : draw.replace(/src="(?!https?:|data:)/g, `src="${base}`).replace(/url\((&quot;|'|")?(?!https?:|data:|#|&quot;|'|")/g, (m, q = "") => `url(${q}${new URL(base, document.baseURI)}`)}`;
      /* Safari ignores autoplay on a film added by script, so play it whenever it is on screen */
      el.shadowRoot.querySelectorAll("video").forEach(v => { v.muted = true; if (!matchMedia("(prefers-reduced-motion:reduce)").matches) new IntersectionObserver(([x]) => { if (x.isIntersecting) v.play().catch(() => {}); else v.pause(); }).observe(v); });
      if (live && k.chip) el.shadowRoot.addEventListener("click", ev => { const c = ev.target.closest(k.chip[0]); if (c) c.parentElement.querySelectorAll(k.chip[0]).forEach(x => { if (k.chip[1]) x.classList.toggle(k.chip[1], x === c); x.setAttribute(x.role === "tab" ? "aria-selected" : "aria-pressed", String(x === c)); }); });
      el.shadowRoot.querySelectorAll("button[aria-selected]").forEach(x => { x.setAttribute("role", "tab"); x.parentElement.setAttribute("role", "tablist"); });
    });
    const k = root.querySelector(".kase") && KITS[root.querySelector(".k-live").dataset.slug];
    if (k?.font && !document.getElementById("kf-" + k.family)) document.head.insertAdjacentHTML("beforeend", `<link id="kf-${k.family}" rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${k.font}&display=swap">`);
    if (root.querySelector(".fl") && !document.getElementById("kf-hand")) document.head.insertAdjacentHTML("beforeend", '<link id="kf-hand" rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Shantell+Sans:wght@400;600&display=swap">'); /* the handwriting on the flow */
    k?.faces?.forEach(([n, u, w]) => { const f = new FontFace(n, `url(${new URL(root.querySelector(".k-live").dataset.base + u, document.baseURI)})`, { weight: w }); document.fonts.add(f); f.load().catch(() => {}); });
    document.documentElement.classList.remove("k-dark");
    const bands = ".k-ch,.k-end,.k-s3,.s-wide", dark = new IntersectionObserver(es => es.forEach(x => { x.target.dark = x.isIntersecting; document.documentElement.classList.toggle("k-dark", [...root.querySelectorAll(bands)].some(b => b.dark)); }), { rootMargin: "-50% 0px" });
    root.querySelectorAll(bands).forEach(b => dark.observe(b));
    /* a full-width picture opens from its top edge once it is on screen and loaded */
    root.querySelectorAll(".k-pic,.k-s3").forEach(b => {
      const m = b.querySelector("img");
      new IntersectionObserver(([x], o) => { if (x.isIntersecting) { o.disconnect(); if (m) m.loading = "eager"; } }, { rootMargin: "900px 0px" }).observe(b);
      new IntersectionObserver(([x], o) => { if (!x.isIntersecting) return; o.disconnect(); Promise.race([m ? m.decode().catch(() => {}) : 0, new Promise(r => setTimeout(r, 1500))]).then(() => b.classList.add("in")); }, { threshold: .12 }).observe(b);
    });
    root.querySelectorAll(".s-wave canvas").forEach(wave);
    root.querySelectorAll(".s-scene").forEach(x => window.adScene(x));
    /* the rows of screens slide past each other as the page scrolls */
    root.querySelectorAll(".s-rows").forEach(b => {
      new IntersectionObserver(([x], o) => { if (x.isIntersecting) { o.disconnect(); b.querySelectorAll("img").forEach(m => m.loading = "eager"); } }, { rootMargin: "900px 0px" }).observe(b);
      if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
      const move = () => { if (!root.contains(b)) return removeEventListener("scroll", move); const r = b.getBoundingClientRect(), p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - innerHeight / 2) / ((r.height + innerHeight) / 2))); [...b.children].forEach((d, i) => d.style.transform = `translate3d(${p * (i % 2 ? -12 : 12)}vw,0,0)`); };
      addEventListener("scroll", move, { passive: true }); move();
    });
    root.querySelectorAll(".k-theme input").forEach(i => i.addEventListener("input", () => i.parentElement.style.setProperty("--x", i.value + "%")));
    if (!matchMedia("(prefers-reduced-motion:reduce)").matches) root.querySelectorAll(".k-s3 video,.k-film").forEach(v => new IntersectionObserver(([x]) => { if (x.isIntersecting) { v.src ||= v.dataset.src; v.play().catch(() => {}); } else v.pause(); }).observe(v));
    root.querySelectorAll(".k-tabs").forEach(t => t.addEventListener("click", ev => { const c = ev.target.closest("button"); if (!c) return; const m = t.querySelector("img"); m.src = c.dataset.shot; m.alt = c.textContent + " scene"; t.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x === c))); }));
    root.querySelectorAll(".k-spin").forEach(s => {
      const m = s.querySelector("img"), r = s.querySelector("input"), n = +s.dataset.n, src = i => m.getAttribute("src").replace(/\d\d(?=\.webp)/, String(i).padStart(2, "0")), kept = [];
      new IntersectionObserver(([x], o) => { if (!x.isIntersecting) return; o.disconnect(); for (let i = 0; i < n; i++) (kept[i] = new Image()).src = src(i); }, { rootMargin: "300px" }).observe(s);
      r.addEventListener("input", () => { m.src = src(r.value); r.setAttribute("aria-valuetext", `${Math.round(r.value * 360 / n)} degrees`); s.classList.add("used"); });
    });
    /* a row of cards wider than the page: the section holds still and scrolling moves the row, then the page carries on */
    root.querySelectorAll(".k-s6").forEach(sec => {
      if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
      const hold = sec.firstElementChild, row = hold.querySelector(".k-row"), track = row.firstElementChild; let far = 0, top = 0;
      const move = () => { if (!root.contains(sec)) return removeEventListener("scroll", move); if (far) track.style.transform = `translate3d(${-Math.min(far, Math.max(0, top - sec.getBoundingClientRect().top))}px,0,0)`; };
      const size = () => {
        far = Math.max(0, track.scrollWidth - row.clientWidth + parseFloat(getComputedStyle(row).paddingLeft) * 2); if (far < 24) far = 0;
        sec.classList.toggle("pin", !!far); row.tabIndex = far ? -1 : 0;
        const h = hold.offsetHeight; top = h < innerHeight ? Math.min(96, (innerHeight - h) / 2) : innerHeight - h; hold.style.top = top + "px"; sec.style.height = far ? h + far + "px" : ""; track.style.transform = ""; move();
      };
      new IntersectionObserver(([x], o) => { if (!x.isIntersecting) return; o.disconnect(); track.querySelectorAll(".k-live").forEach(l => l.shadowRoot.querySelectorAll("img").forEach(m => m.loading = "eager")); }, { rootMargin: "900px 0px" }).observe(sec);
      new ResizeObserver(size).observe(track); addEventListener("resize", () => root.contains(sec) && size()); addEventListener("scroll", move, { passive: true });
    });
    const full = root.querySelector(".k-full");
    if (full) {
      const main = full.querySelector(".b-main"), secs = [...main.querySelectorAll("[data-sec]")];
      main.addEventListener("scroll", () => {
        const end = main.scrollTop + main.clientHeight > main.scrollHeight - 4, on = end ? secs.at(-1) : secs.findLast(x => x.offsetTop - main.scrollTop < main.clientHeight * .4) || secs[0];
        full.querySelectorAll("[data-go]").forEach(b => { const is = b.dataset.go === on.dataset.sec; if (is && b.ariaCurrent !== "true") b.parentElement.scrollTo({ left: b.offsetLeft - 16, behavior: "smooth" }); b.setAttribute("aria-current", String(is)); });
      }, { passive: true });
      /* the card grows into the book and folds back into the card */
      const card = root.querySelector(".k-open"), calm = matchMedia("(prefers-reduced-motion:reduce)"); let move;
      const slot = () => { const c = card.getBoundingClientRect(), f = full.getBoundingClientRect(); return `inset(${c.top - f.top}px ${f.right - c.right}px ${f.bottom - c.bottom}px ${c.left - f.left}px round 6px)`; };
      const open = () => {
        full.showModal(); main.scrollTop = 0; if (calm.matches) return;
        full.animate({ opacity: [0, 1] }, 140);
        move = full.animate({ clipPath: [slot(), `inset(0px 0px 0px 0px round ${getComputedStyle(full).borderRadius})`] }, { duration: 680, easing: "cubic-bezier(.32,.72,0,1)" });
      };
      const shut = () => {
        if (full.classList.contains("shut")) return; if (calm.matches) return full.close();
        const now = getComputedStyle(full).clipPath, from = now === "none" ? `inset(0px 0px 0px 0px round ${getComputedStyle(full).borderRadius})` : now; /* closing halfway through opening starts from there */
        move?.cancel(); full.classList.add("shut");
        /* the view thins out over the real card as it lands, so nothing blinks when it goes */
        const fade = full.animate({ opacity: [1, 0] }, { duration: 200, delay: 260, easing: "ease-in-out", fill: "forwards" });
        move = full.animate({ clipPath: [from, slot()] }, { duration: 460, easing: "cubic-bezier(.32,.72,0,1)", fill: "forwards" }); move.onfinish = () => { full.close(); fade.cancel(); };
      };
      full.addEventListener("cancel", ev => { ev.preventDefault(); shut(); });
      full.addEventListener("close", () => { move?.cancel(); full.classList.remove("shut"); });
      card.addEventListener("click", open);
      full.addEventListener("click", ev => {
        if (ev.target === full || ev.target.closest(".k-x")) return shut();
        const go = ev.target.closest("[data-go]"); if (go) return full.querySelector(`[data-sec="${go.dataset.go}"]`).scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
      });
    }
    /* the camera: pick a part and the real screen moves to it; pick it again to step back */
    const lens = root.querySelector(".k-lens");
    if (lens) {
      const cap = lens.querySelector(".k-cap"), whole = cap.innerHTML, cam = lens.querySelector(".k-cam"), film = cam.firstElementChild, img = film.querySelector("img"), pins = [...film.querySelectorAll(".k-pin")];
      const go = i => {
        const [x, y, w, h] = i < 0 ? [0, 0, 100, 100] : pins[i].dataset.box.split(",").map(Number), sharp = Math.max(1.7, (img.naturalWidth || 1800) * 1.1 / cam.clientWidth);
        const z = i < 0 ? 1 : Math.max(1, Math.min(sharp, 3.2, 84 / w, 74 * Math.min(1, cam.clientHeight / (film.offsetHeight || 1)) / h)), q = Math.min(1, cam.clientHeight / (film.offsetHeight || 1)), at = (c, q = 1) => Math.min(0, Math.max(100 * q - 100 * z, 50 * q - c * z)); /* q: how much of the picture's height the frame shows */
        film.style.transform = `translate(${at(x + w / 2)}%,${i < 0 ? 0 : at(y + h / 2, q)}%) scale(${z})`; film.style.setProperty("--z", z);
        pins.forEach((p, n) => p.classList.toggle("on", n === i));
        const cuts = [...lens.querySelectorAll("button")]; cuts.forEach((b, n) => b.setAttribute("aria-pressed", String(n === i)));
        if (i < 0) cap.innerHTML = whole; else { cap.firstElementChild.textContent = cuts[i].ariaLabel || cuts[i].getAttribute("aria-label"); cap.lastElementChild.textContent = cuts[i].dataset.say; }
        cap.classList.remove("in"); void cap.offsetWidth; cap.classList.add("in");
      };
      /* each trigger is the piece itself, cut out of the same picture */
      const cut = () => lens.querySelectorAll(".k-cuts button").forEach((b, i) => {
        let [x, y, w, h] = pins[i].dataset.box.split(",").map(Number); const m = b.querySelector("img"), W = b.clientWidth, H = b.clientHeight, r = img.naturalHeight / img.naturalWidth || .625;
        w = Math.min(w, 36); const z = Math.min(W * 92 / w, H * 82 / (h * r)), iw = Math.min(W * 7, Math.max(W, z)), ih = iw * r, put = (c, full, size) => Math.min(0, Math.max(size - full, size / 2 - c / 100 * full));
        m.style.cssText = `width:${iw}px;transform:translate(${put(x + w / 2, iw, W)}px,${put(y + h / 2, ih, H)}px)`;
      });
      new ResizeObserver(cut).observe(lens); img.addEventListener("load", cut);
      lens.addEventListener("click", ev => { const b = ev.target.closest("[data-i]"); if (b) go(b.getAttribute("aria-pressed") === "true" ? -1 : +b.dataset.i); });
      new IntersectionObserver(([x], o) => { if (x.isIntersecting) { o.disconnect(); setTimeout(() => pins.some(p => p.classList.contains("on")) || go(2), 700); } }, { threshold: .6 }).observe(cam);
    }
  };

  const copy = async (t, near) => {
    try { await navigator.clipboard.writeText(t); return true; } catch {}
    const a = document.createElement("textarea"); a.value = t; a.style.cssText = "position:fixed;opacity:0"; near.append(a); a.select(); /* inside the open popup, the page behind it cannot take focus */
    const ok = document.execCommand("copy"); a.remove(); return ok;
  };
  document.addEventListener("click", async ev => {
    const b = ev.target.closest("[data-copy]"); if (!b) return;
    const ok = await copy(b.dataset.copy, b.parentElement), code = b.querySelector("code"); b.focus({ preventScroll: true });
    code.textContent = ok ? "Copied" : b.dataset.copy; b.closest(".book").querySelector(".k-said").textContent = ok ? `${b.dataset.copy} copied` : "";
    clearTimeout(b.t); b.t = setTimeout(() => { code.textContent = b.dataset.copy; }, 1600);
  });
  /* the prototype opens over the project page, in a slim bar of our own. Back steps through the prototype's pages, then closes; Close goes straight back to the project */
  const icon = (size, d) => `<svg class="ic" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const view = (name, live, from) => {
    const src = live.replace(/^https:\/\/robertazucena\.com\//, ""), box = document.createElement("dialog"), page = document.documentElement;
    box.className = "pv"; box.dataset.at = location.href; box.setAttribute("aria-label", name + ", live prototype");
    box.innerHTML = `<div class="pv-bar"><p>${name}</p><div class="pv-size" role="group" aria-label="Screen size"><button type="button" aria-pressed="true">Desktop</button><button type="button" aria-pressed="false">iPad</button><button type="button" aria-pressed="false">Mobile</button></div>
      <div class="pv-do"><button type="button" class="pv-again" aria-label="Start again" title="Start again">${icon(22, "M20 12a8 8 0 1 1-2.6-5.9L20 8.5M20 4v4.5h-4.5")}</button><button type="button" class="pv-x" aria-label="Close" autofocus>${icon(16, "M5 5l14 14M19 5L5 19")}<span>Close</span></button></div></div><div class="pv-stage"><p role="status">Opening the prototype…</p></div>`;
    const stage = box.querySelector(".pv-stage"), sizes = [...box.querySelectorAll(".pv-size button")];
    new ResizeObserver(() => stage.style.setProperty("--fit", Math.min(1, (stage.clientHeight - 136) / 768, (stage.clientWidth - 80) / 1024))).observe(stage); /* the whole iPad stays in view */
    let frame, step = 0, tip = 0, len, gone = false; /* step: how many moves into the prototype we are; tip: the furthest one */
    const load = () => {
      frame?.remove(); step = 0; box.classList.remove("on"); frame = document.createElement("iframe"); frame.title = name + " prototype"; frame.src = src; const f = frame; let first = true;
      const ready = () => { box.classList.add("on");
        try { const w = f.contentWindow; if (w.pvOn) return; w.pvOn = true; /* once for every page of the prototype. Opened as a file, the browser keeps us out: only the plain Close is left */
          const h = w.history, push = h.pushState.bind(h), swap = h.replaceState.bind(h);
          /* a page with no number is new: a real step if history grew, or if we had gone back; otherwise the prototype only swapped its address */
          const mark = () => { if (h.state?.pv == null) { if (!first && (h.length !== len || step < tip)) tip = ++step; swap({ ...h.state, pv: step }, ""); } step = h.state.pv; len = h.length; first = false; };
          h.pushState = (st, ...a) => { push({ ...st, pv: tip = ++step }, ...a); len = h.length; }; h.replaceState = (st, ...a) => swap({ ...st, pv: step }, ...a);
          mark(); w.addEventListener("hashchange", mark); w.addEventListener("popstate", mark);
          w.addEventListener("beforeunload", e => { if (gone) e.stopImmediatePropagation(); }, true); /* no "Leave site?" question on Close */
          let own = false; const open = () => [...w.document.querySelectorAll("[role=dialog],dialog[open]")].some(d => d.getClientRects().length);
          w.addEventListener("keydown", e => { if (e.key === "Escape") own = open(); }, true); /* Esc closes the prototype's own panel first */
          w.addEventListener("keydown", e => { if (e.key === "Escape" && !own) close(); });
        } catch {} };
      /* show a page as soon as it can be read, not when its last picture is in */
      const look = () => { if (gone || f !== frame) return; try { const d = f.contentDocument; if (d.URL !== "about:blank" && d.readyState !== "loading" && !f.contentWindow.pvOn) ready(); } catch {} setTimeout(look, 120); };
      f.addEventListener("load", ready); stage.append(f); look();
    };
    /* one browser-run slide each way. The heavy parts wait for it: the prototype loads after the slide up, history tidies itself after the slide down */
    const slide = (keys, ms, easing) => box.animate({ transform: keys }, { duration: matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : ms, easing, fill: "both" }).finished.catch(() => {});
    const shut = back => { if (gone) return; gone = true; removeEventListener("popstate", left);
      try { const w = frame.contentWindow; w.requestAnimationFrame = () => 0; w.document.getAnimations().forEach(a => a.pause()); } catch {} /* the prototype holds still, so the slide has the computer to itself */
      slide(["none", "translateY(100%)"], 480, "cubic-bezier(.6,0,.2,1)").then(() => { box.close(); page.classList.remove("pv-open"); if (back) history.go(-step - 1); setTimeout(() => box.remove(), 300);
        from.focus({ preventScroll: true, focusVisible: false }); /* Safari does not go back to the button by itself */ }); };
    const left = () => shut(false), close = () => shut(true);
    history.pushState({ pv: 1 }, ""); addEventListener("popstate", left);
    box.addEventListener("cancel", e => { e.preventDefault(); close(); });
    box.addEventListener("close", close); /* a browser may close it by itself on a second Esc */
    box.querySelector(".pv-x").addEventListener("click", close);
    box.querySelector(".pv-again").addEventListener("click", () => { if (step) history.go(-step); setTimeout(() => gone || load(), step ? 120 : 0); });
    sizes.forEach((b, i) => b.addEventListener("click", () => { sizes.forEach(x => x.setAttribute("aria-pressed", x === b)); stage.className = "pv-stage" + ["", " ipad", " phone"][i]; }));
    document.body.append(box); box.showModal(); slide(["translateY(100%)", "none"], 520, "cubic-bezier(.32,.72,0,1)").then(() => { if (gone) return; page.classList.add("pv-open"); load(); });
  };
  document.addEventListener("click", ev => {
    const a = ev.target.closest("a[data-view]"); if (!a || ev.metaKey || ev.ctrlKey || ev.shiftKey || !window.HTMLDialogElement) return;
    ev.preventDefault(); view(a.dataset.view, a.href, a);
  });
  return { has: e => !!KITS[e.slug], collage: e => !!KITS[e.slug]?.story, hero: e => !!KITS[e.slug]?.hero, opening, fly, body, mount }; /* collage: the new page in full, without the big viewer */
})();
