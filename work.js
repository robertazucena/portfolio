/* Work section. Every project gets its own small moving scene instead of a screenshot (the idea comes from mnrch-studio.com, cards.js).
   Markup, filters and placement here; looks and movement in work.css. Movement is CSS, paused until a scene is on screen (.run),
   and the resting styles are the finished picture, so reduced motion simply shows that. script.js calls PortfolioWork once. */
window.PortfolioWork = ({ M }) => {
  const $ = s => document.querySelector(s), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pic = (f, c = "", now) => `<img src="assets/work/${f}.webp" alt=""${now ? "" : ' loading="lazy"'} decoding="async" draggable="false"${c ? ` class="${c}"` : ""}>`;
  const each = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");

  /* AI Email Generator: a brief is typed, and the email builds itself block by block */
  const email = `<span class="em-brief"><small>Your brief</small><b><u>A warm thank-you</u><u>to our Q3 customers</u></b><i>Write it</i></span>
    <span class="em-mail"><span class="em-b" style="--i:0">${pic("email-win", "", 1)}</span><b class="em-b" style="--i:1">We couldn’t have done it without you.</b><span class="em-b em-t" style="--i:2"><i></i><i></i><i></i></span><em class="em-b" style="--i:3">Read the full story →</em></span>`;

  /* Great Eastern: the case study's own check on a real photo. A beam reads it, the broken light is outlined, three steps run, and the cost arrives */
  const claims = `${pic("photo-great-eastern-claims", "x-photo")}<span class="gc-beam"></span><svg class="x-photo gc-mark" viewBox="100 0 1400 1400" aria-hidden="true"><path d="M554 743 603 726 911 711 1039 923 985 958 714 940 603 866Z"/><path d="M554 743 603 726 911 711 1039 923 985 958 714 940 603 866Z"/></svg><b class="gc-tag">94% sure</b>
    <span class="gc-now">${["Open the photo", "Find the damage", "Estimate the cost"].map((t, i) => `<span style="--i:${i}">${t}</span>`).join("")}<b>Corner light broken<em>S$280</em></b><i></i></span>`;

  /* ON Engineers: the plot from their home page over a live substation. Two sweeps along the 50 Hz wave; the pulses of a fault gather on its slopes */
  const roll = (n => () => (n = n * 16807 % 2147483647) / 2147483647)(7), bell = () => (roll() + roll() + roll() - 1.5) / 1.5;
  const pulses = n => each(n, i => { const up = i % 2, x = (up ? .17 : .67) + bell() * .08, a = .1 + Math.abs(bell()) * .26; return `<circle cx="${(x * 1000).toFixed(0)}" cy="${(330 + (up ? -a : a) * 625).toFixed(0)}" r="4"/>`; });
  const listen = `${pic("photo-on-engineers", "x-photo")}<svg class="on-plot" viewBox="0 0 1000 625"><path d="M0 330H1000M250 90V570M500 90V570M750 90V570"/><path class="w" d="M0 330L20 304L40 279L60 255L80 231L100 210L120 190L140 172L160 157L180 145L200 135L220 129L240 125L260 125L280 129L300 135L320 145L340 157L360 172L380 190L400 210L420 231L440 255L460 279L480 304L500 330L520 356L540 381L560 405L580 429L600 450L620 470L640 488L660 503L680 515L700 525L720 531L740 535L760 535L780 531L800 525L820 515L840 503L860 488L880 470L900 450L920 429L940 405L960 381L980 356L1000 330"/><g>${pulses(46)}</g><g class="b">${pulses(80)}</g></svg><i class="on-cur"></i>
    <span class="on-say"><b>Listening.</b><b>Fault found.<br>Power still on.</b></span>`;

  /* Changi: Halyard's laptop (monarch-live, .lg-mb) with the real console on it. White covers slide off so the charts draw themselves,
     and the cursor opens ROI, then the Optimizer. The screens are the case study's own posters. */
  const cgPic = n => `<img src="assets/posters/changi-oracle-cloud-${n}.webp" alt="" loading="lazy" decoding="async" draggable="false">`;
  const changi = `<span class="lg-mb"><span class="lg-scr"><span class="cg-view">
      ${cgPic(0)}<i class="cg-cov"></i>${each(5, i => `<i class="cg-bar" style="--i:${i}"></i>`)}
      <span class="cg-s roi">${cgPic(2)}<i class="cg-cov"></i></span><span class="cg-s opt">${cgPic(4)}</span>
      <svg class="cg-cur" viewBox="0 0 24 24"><path d="M5 3l14 8.2-6.2 1.3L9.5 18.5z"/></svg></span></span><i class="lg-mb-base"></i></span>`;

  /* Tata Motors: one plain question, and the right model steps out of the library */
  const clubvivre = `<video class="cv-film" src="assets/work/clubvivre.mp4" poster="assets/work/clubvivre.webp" muted loop playsinline preload="none"></video><span class="cv-t"><b>Club<em>vivre</em></b><span>A chef at your table,<br>a menu you’ll remember.</span></span>`;

  const tata = `<span class="ge-win"><span class="ge-pane"><i></i><span class="tt-v"><img src="assets/posters/tata-motors-ai-0.webp" alt="" loading="lazy" decoding="async" draggable="false"><img src="assets/posters/tata-motors-ai-1.webp" alt="" loading="lazy" decoding="async" draggable="false"></span></span></span>
    <span class="tt-card"><small>Production</small><b>Battery Degradation Predictor</b><span><i></i></span><em>94.7% validation accuracy</em></span>`;

  /* Autonomous Database: the four icons of its own site (prototype/oracle-ad, se() in script.js), each one reshaping into the next.
     Every stroke is a closed run of K points, so a ring can flatten into a line. SMIL, because Safari cannot animate d in CSS. */
  const K = 36, ring = (x, y, r) => each(K, i => `${i ? "L" : "M"}${(x + r * Math.sin(i / K * 2 * Math.PI)).toFixed(1)} ${(y - r * Math.cos(i / K * 2 * Math.PI)).toFixed(1)}`) + "Z";
  const poly = (...p) => each(K, i => { const at = i / K * p.length, n = at | 0, [x, y] = p[n], [u, v] = p[(n + 1) % p.length]; return `${i ? "L" : "M"}${(x + (u - x) * (at - n)).toFixed(1)} ${(y + (v - y) * (at - n)).toFixed(1)}`; }) + "Z";
  const R = "#e84a2e", C = "#3fd8e8", G = "#c14fe0", V2 = "#7c7cf5", T = "#5ce69e";
  const legL = poly([170, 30], [110, 230]), legR = poly([170, 30], [230, 230]);
  const morph = (attr, [a, b, c, d]) => `<animate attributeName="${attr}" dur="12s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.17;.25;.42;.5;.67;.75;.92;1" keySplines="${Array(8).fill(".6 0 .15 1").join(";")}" values="${[a, a, b, b, c, c, d, d, a].join(";")}"/>`;
  const STROKES = [
    [[ring(170, 150, 26), poly([170, 40], [250, 90], [250, 190], [170, 240], [90, 190], [90, 90]), ring(120, 110, 46), poly([150, 150], [150, 215])], [R, C, G, V2]],
    [[legL, poly([170, 0], [170, 300]), ring(210, 130, 34), poly([255, 40], [255, 150])], [R, C, C, V2]],
    [[legR, poly([10, 140], [330, 140]), ring(140, 210, 30), poly([255, 150], [150, 150])], [R, C, G, T]],
    [[legL, poly([60, 60], [280, 220]), ring(215, 215, 20), poly([150, 215], [70, 215])], [R, C, C, T]],
    [[legR, poly([280, 60], [60, 220]), poly([160, 94], [166, 94], [166, 114], [160, 114]), poly([70, 215], [70, 255])], [R, C, G, V2]],
    [[legR, poly([170, 0], [170, 300]), poly([150, 160], [170, 160], [170, 166], [150, 166]), poly([255, 40], [255, 150])], [R, C, C, V2]]
  ];
  const DOTS = [[170, 30, 6, 255, 40, 3.5, T], [110, 230, 7, 70, 255, 4, V2], [230, 230, 7, 255, 150, 5, V2], [170, 150, 10, 150, 150, 4, T], [90, 120, 3.5, 70, 215, 4, T], [255, 90, 3.5, 292, 230, 3, T], [245, 200, 4, 150, 215, 5, V2], [170, 150, 10, 118, 258, 3, T]];
  const adb = `<canvas class="ad-neuro"></canvas><svg class="ad-net" viewBox="-30 -30 400 400"><defs><radialGradient id="adg"><stop stop-color="${R}" stop-opacity=".55">${morph("stop-color", [R, C, G, T])}</stop><stop offset="1" stop-color="${R}" stop-opacity="0">${morph("stop-color", [R, C, G, T])}</stop></radialGradient></defs><circle cx="170" cy="145" r="165" fill="url(#adg)"/>
    ${STROKES.map(([d, c]) => `<path d="${d[0]}" stroke="${c[0]}">${morph("d", d)}${morph("stroke", c)}</path>`).join("")}
    ${DOTS.map(([x, y, r, X, Y, S, c]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${R}">${morph("cx", [x, 170, 165, X])}${morph("cy", [y, 140, 160, Y])}${morph("r", [r, 7, 3, S])}${morph("fill", [R, C, "#ffffff", c])}</circle>`).join("")}
    ${["Self-Patching", "Ever Vigilant", "No Human Error", "Machine Learning"].map((t, i) => { const s = i / 4, [k, v] = i ? [[0, s - .04, s, s + .17, s + .2, 1], "0;0;1;1;0;0"] : [[0, .17, .2, .96, 1], "1;1;0;0;1"]; return `<text x="170" y="345" opacity="${i ? 0 : 1}">${t}<animate attributeName="opacity" dur="12s" repeatCount="indefinite" keyTimes="${k.map(n => +n.toFixed(2)).join(";")}" values="${v}"/></text>`; }).join("")}</svg>`;

  /* its background light: the site's own "neuro" shader, in the colour of the icon on show. Drawn only while the card is on screen. */
  const FRAG = `precision highp float; varying vec2 vUv; uniform float u_time, u_ratio; uniform vec2 u_pointer; uniform vec3 u_color;
  vec2 rotate(vec2 uv, float th){
    return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
  }
  float neuro(vec2 uv, float t, float p){
    vec2 sine_acc = vec2(0.);
    vec2 res = vec2(0.);
    float scale = 8.;
    for(int j=0;j<15;j++){
      uv = rotate(uv, 1.0);
      sine_acc = rotate(sine_acc, 1.0);
      vec2 layer = uv * scale + float(j) + sine_acc - t;
      sine_acc += sin(layer) + 2.4 * p;
      res += (0.5 + 0.5*cos(layer)) / scale;
      scale *= 1.2;
    }
    return res.x + res.y;
  }
  void main(){
    vec2 uv = 0.5 * vUv; uv.x *= u_ratio;
    vec2 pointer = vUv - u_pointer; pointer.x *= u_ratio;
    float p = clamp(length(pointer), 0.0, 1.0); p = 0.5 * pow(1.0 - p, 2.0);
    float noise = neuro(uv, 0.0009 * u_time, p);
    noise = 1.2 * pow(noise, 3.0); noise += pow(noise, 10.0); noise = max(0.0, noise - 0.5);
    noise *= (1.0 - length(vUv - 0.5));
    gl_FragColor = vec4(u_color * noise, noise * 0.95);
  }`;
  const LIGHT = [[.91, .29, .18], [.25, .85, .91], [.76, .31, .88], [.36, .9, .62]];
  let endNeuro = () => {};
  const neuro = x => {
    endNeuro(); endNeuro = () => {};
    const cv = x && x.querySelector(".ad-neuro"), svg = x && x.querySelector(".ad-net"), gl = cv && cv.getContext("webgl"); if (!gl) return;
    const pr = gl.createProgram();
    [[gl.VERTEX_SHADER, "attribute vec2 a; varying vec2 vUv; void main(){ vUv = .5 * (a + 1.); gl_Position = vec4(a, 0., 1.); }"], [gl.FRAGMENT_SHADER, FRAG]].forEach(([t, src]) => { const sh = gl.createShader(t); gl.shaderSource(sh, src); gl.compileShader(sh); gl.attachShader(pr, sh); });
    gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return; gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const at0 = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(at0); gl.vertexAttribPointer(at0, 2, gl.FLOAT, false, 0, 0);
    const u = n => gl.getUniformLocation(pr, "u_" + n), U = { t: u("time"), r: u("ratio"), p: u("pointer"), c: u("color") };
    let id = 0, on = false, px = .5, py = .5;
    const draw = () => {
      const s = Math.min(devicePixelRatio || 1, 1.5), w = Math.round(cv.clientWidth * s), h = Math.round(cv.clientHeight * s);
      if (w && (cv.width !== w || cv.height !== h)) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
      const at = svg.getCurrentTime() % 12 / 3, n = at | 0, k = Math.max(0, Math.min(1, (at - n - .68) / .32)), e = k * k * (3 - 2 * k), a = LIGHT[n], b = LIGHT[(n + 1) % 4];
      px += (.5 + x.style.getPropertyValue("--mx") * .5 - px) * .05; py += (.5 - x.style.getPropertyValue("--my") * .5 - py) * .05;
      gl.uniform1f(U.t, 9000 + svg.getCurrentTime() * 1000); gl.uniform1f(U.r, w / h || 1); gl.uniform2f(U.p, px, py); gl.uniform3f(U.c, ...a.map((v, i) => v + (b[i] - v) * e));
      gl.drawArrays(gl.TRIANGLES, 0, 3); if (on) id = requestAnimationFrame(draw);
    };
    x.neuro = go => { if (go === on) return; on = go; cancelAnimationFrame(id); if (go) id = requestAnimationFrame(draw); };
    endNeuro = () => { on = false; cancelAnimationFrame(id); gl.getExtension("WEBGL_lose_context")?.loseContext(); };
    draw();
  };

  /* Customer Moments: the ending of Monarch's design system intro (monarch-live system.css, .wall and .wings). The eCards roll by
     on a tilted wall, the wall folds to a line, and the app's own mark comes out of it. */
  // per column: rows that never come into view, then its cards. 0 to 7 are the app's own eCards, 8 to 27 were drawn for this wall; none repeats
  const WALL = [[0], [3, 20, 16, 8, 27], [1, 21, 10, 5, 6, 2, 19], [2, 26, 0, 7, 1, 17, 24], [2, 13, 3, 4, 22, 14], [3, 11, 15, 9, 25], [2, 12, 23, 18]];
  const moments = `<span class="cm-fold"><span class="cm-wall">${WALL.map(([skip, ...c]) => `<span>${"<i></i>".repeat(skip)}${c.map(n => pic("moment-" + n)).join("")}</span>`).join("")}</span></span>
    <span class="cm-logo"><svg viewBox="0 0 87 87" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 0H86.612V86.612H0V0Z" fill="#C74634"></path><path d="M35.478 56.816C31.9231 56.7734 28.5282 55.3313 26.0295 52.8024C23.5307 50.2735 22.1294 46.8616 22.1294 43.3065C22.1294 39.7513 23.5307 36.3394 26.0295 33.8105C28.5282 31.2816 31.9231 29.8395 35.478 29.7969H51.0096C54.5645 29.8395 57.9594 31.2816 60.4581 33.8105C62.9569 36.3394 64.3582 39.7513 64.3582 43.3065C64.3582 46.8616 62.9569 50.2735 60.4581 52.8024C57.9594 55.3313 54.5645 56.7734 51.0096 56.816H35.478ZM50.7553 52.0187C53.0656 52.0187 55.2814 51.1009 56.9151 49.4672C58.5488 47.8336 59.4666 45.6178 59.4666 43.3074C59.4666 40.9971 58.5488 38.7813 56.9151 37.1476C55.2814 35.5139 53.0656 34.5961 50.7553 34.5961H35.8566C33.5462 34.5961 31.3305 35.5139 29.6968 37.1476C28.0631 38.7813 27.1453 40.9971 27.1453 43.3074C27.1453 45.6178 28.0631 47.8336 29.6968 49.4672C31.3305 51.1009 33.5462 52.0187 35.8566 52.0187H50.7553Z" fill="white"></path></svg><b>Customer Moments</b></span>`;

  /* Grab: scattered tools fall into one place */
  const grab = `<img class="gr-logo" src="assets/logos/grab.png" alt="" loading="lazy"><span class="gr-tiles">${[["My activity", -42, 30, -24], ["Timesheets", 6, -34, 18], ["Payslips", 44, 20, 30], ["Connections", -34, 26, 22], ["Leave", 10, 34, -28], ["Skill Center", 40, -36, -16]].map(([t, x, y, r], i) => `<span style="--i:${i};--x:${x}cqw;--y:${y}cqw;--r:${r}deg">${pic("grab-" + i)}<b>${t}</b></span>`).join("")}</span>${pic("grab-skyline", "gr-sky")}`;

  /* MUFG: the red ribbon runs through the seven offices, each with the time there right now */
  const CITY = [["Mumbai", "Asia/Kolkata"], ["Jakarta", "Asia/Jakarta"], ["Singapore", "Asia/Singapore"], ["Taipei", "Asia/Taipei"], ["Seoul", "Asia/Seoul"], ["Tokyo", "Asia/Tokyo"], ["Sydney", "Australia/Sydney"]];
  const now = z => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: z }).format();
  const mufg = `<svg class="mu-rib" viewBox="0 0 1600 500" preserveAspectRatio="none"><defs><linearGradient id="mug"><stop stop-color="#ff3b30"/><stop offset=".5" stop-color="#ff8a7a"/><stop offset="1" stop-color="#ff3b30"/></linearGradient></defs>${each(3, i => `<path style="--i:${i}" d="M0 ${230 + i * 26}C200 ${90 + i * 40} 300 ${90 + i * 40} 400 ${230 + i * 14}S600 ${390 - i * 20} 800 ${230 + i * 26}S1100 ${90 + i * 40} 1200 ${230 + i * 14}S1400 ${390 - i * 20} 1600 ${230 + i * 26}V${300 + i * 20}C1400 ${430 - i * 10} 1300 ${420 - i * 10} 1200 ${280 + i * 14}S1000 ${130 + i * 40} 800 ${300 + i * 20}S500 ${420 - i * 10} 400 ${280 + i * 14}S200 ${130 + i * 40} 0 ${300 + i * 20}Z"/>`)}</svg>
    <b class="mu-h">One bank,<br>seven clocks.</b><span class="mu-c">${CITY.map(([c, z], i) => `<span style="--i:${i}"><i></i><b data-z="${z}">${now(z)}</b>${c}</span>`).join("")}</span>`;

  /* Kahera: tap, tap, tap, and the change is already worked out */
  const courtly = `<span class="ct-in"><svg class="ct-court" viewBox="0 0 500 500"><g><path pathLength="1" d="M20 20H480V480H20Z"/><path pathLength="1" d="M176 20V195H324V20"/><path pathLength="1" d="M195 195A55 55 0 0 0 305 195"/><path pathLength="1" d="M47.6 20V157A218 218 0 0 0 452.4 157V20"/><path pathLength="1" d="M190 480A60 60 0 0 1 310 480"/><path pathLength="1" d="M222 58H278"/></g><circle class="ct-ring" cx="250" cy="76" r="17"/><path class="ct-path" pathLength="1" d="M96 392Q120 130 250 76"/></svg>
    <span class="ct-ball"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="19"/><path d="M1 20H39M20 1V39M6.500 6.500Q18 20 6.500 33.500M33.500 6.500Q22 20 33.500 33.500"/></svg></span></span>
    <span class="ct-slot"><b>7:00 PM</b><em><u>Open</u><u>Booked</u></em></span>`;

  const steady = `${["morning", "lunch", "dinner", "midnight"].map((t, i) => `<span class="sd-sky" style="--i:${i}">${pic("st-" + t)}</span>`).join("")}<span class="sd-arc"><i></i></span>
    <span class="sd-say">${["Good morning, Sarah.", "Time for a proper meal.", "The day slows down.", "Rested, mostly."].map((t, i) => `<b style="--i:${i}">${t}</b>`).join("")}</span>`;

  /* Greed: the car turns all the time, at one speed (the case study's film, 60 pictures a second) */
  const greed = `<video class="film" src="assets/case/greed-turn.mp4" poster="assets/case/greed-turn.webp" muted loop playsinline preload="none" tabindex="-1"></video>`;

  /* Aurora: the window shade goes up on the day, and later on the night */
  const aurora = `<span class="au-win"><span class="au-v">${pic("aurora-day")}${pic("aurora-night", "n")}</span><i class="au-shade"></i></span><span class="au-say"><b>Singapore</b><i></i><b>Tokyo</b></span>`;

  const charity = `${each(3, i => `<span class="oc-p" style="--i:${i}">${pic("charity-" + i)}</span>`)}<span class="oc-l"><i></i>Charity</span>
    <span class="oc-t"><b>Give time.<br>Change lives.</b><span>${["Food from the Heart", "Kopi with seniors", "Coastal clean-up"].map((t, i) => `<u style="--i:${i}">${t}</u>`).join("")}</span></span>`;

  const club = `${["pool", "lanterns", "court", "laps"].map((f, i) => `<span class="ac-pic" style="--i:${i}">${pic("ac-" + f)}</span>`).join("")}<b class="ac-year">1948</b>${pic("ac-logo", "ac-logo")}`;
  const howely = `<svg viewBox="0 0 48 48"><path class="hw-p a" d="M10 10h6.5v28H10z"/><path class="hw-p b" d="M31.5 10H38v28h-6.5z"/><rect class="hw-box" x="18.5" y="18.5" width="11" height="11" rx="1.5"/></svg>`;

  /* Vocanic: a customer gets a real answer (lines from the site's own sample chat); the two dots of the brand's Ö are somebody typing */
  const vocanic = `${pic("vocanic-think")}<span class="vo-c"><span class="vo-b">wait really?</span><span class="vo-b us"><u><i></i><i></i></u><em>Really. And it’s on the house.</em></span><span class="vo-b">ok wow</span></span>`;

  const PIN = [["Work", "M4 8h16v11H4zM9 8V5h6v3M4 13h16"], ["Parents", "M4 11l8-7 8 7M6 9.500V20h12V9.500M10 20v-5h4v5"], ["School", "M2 9l10-5 10 5-10 5zM6 11v5c0 1.500 3 3 6 3s6-1.500 6-3v-5"]];
  const nowhere = `<span class="nw-pins">${PIN.map(([t, d], i) => `<span class="p${i}"><i><svg viewBox="0 0 24 24"><path d="${d}"/></svg></i>${t}</span>`).join("")}</span><span class="nw-rank"><b>1</b><b>2</b><b>3</b></span>
    ${[["tiong", "Tiong Bahru", [98, 94, 73]], ["kallang", "Kallang", [96, 98, 82]], ["toa", "Toa Payoh", [93, 96, 85]]].map(([f, n, s]) => `<span class="nw-home ${f}">${pic("nw-" + f)}<b>${n}</b><em>Fit ${s.map((v, i) => `<u class="f${i}">${v}</u>`).join("")}</em></span>`).join("")}`;

  const helio = `<span class="he-sky"></span><span class="he-sky k"></span><span class="he-sky n"></span><span class="he-orb"><i></i><u></u></span><span class="he-isl"><span>${pic("he-island")}${pic("he-island", "dark")}${pic("he-lit", "lit")}</span></span>`;

  /* Real interfaces, in one of three frames. Screens: the case studies' posters, and phone screens in assets/work.
     lap: Halyard's laptop; the cursor (x, y in % of the screen) clicks through from the first page to the second.
     win: Sentron Ops' window running off the card; one piece of the page (x, y, w, h on its 1200 x 750) lifts out to dx, dy (% of the window's width).
     phones: two phones; the front one swipes on to a third screen. */
  const shot = f => `<img src="assets/posters/${f}.webp" alt="" loading="lazy" decoding="async" draggable="false">`;
  const lap = (a, b, x, y) => `<span class="lg-mb"><span class="lg-scr"><span class="ui-view" style="--x:${x}cqw;--y:${(y * .625).toFixed(1)}cqw">${shot(a)}<span class="ui-b">${shot(b)}</span>
      <svg class="ui-cur" viewBox="0 0 24 24"><path d="M5 3l14 8.2-6.2 1.3L9.5 18.5z"/></svg></span></span><i class="lg-mb-base"></i></span>`;
  const win = (f, [x, y, w, h], dx, dy) => `<span class="ui-win"><span class="ui-pane"><i></i>${shot(f)}</span><span class="ui-lift" style="--x:${x};--y:${y};--w:${w};--h:${h};--dx:${dx}cqw;--dy:${dy}cqw">${shot(f)}</span></span>`;
  const phones = f => `<span class="ph-b">${pic(`ph-${f}-1`)}</span><span class="ph-a"><span>${pic(`ph-${f}-0`)}${pic(`ph-${f}-2`)}</span></span>`;

  /* A photo from the case study, where it says more than a drawn frame would: it settles into place as it comes in */
  const photo = slug => pic(`photo-${slug}`, "x-photo");

  /* slug: [shape, scene, one line, result]. A result is a number Robert has confirmed (it must match his CV), or a fact already on the case study. */
  const SHOW = {
    "oracle-ai-email": ["wide", photo("oracle-ai-email"), "Say what the email is for, and an on-brand one builds itself.", "100+ emails made, 1–2 days saved on each"],
    "great-eastern-claims": ["square", claims, "AI marks the damage in each photo. People decide.", "~67% faster claim reviews"],
    "oracle-customer-moments": ["square", moments, "Personal cards that help teams stay close to their customers.", "~66% of the sales team uses it"],
    "changi-oracle-cloud": ["wide", photo("changi-oracle-cloud"), "Cloud cost and capacity that follow the airport’s passengers.", "Helped move the deal to its next stage"],
    "grab-employee-portal": ["square", grab, "Scattered tools, news and tasks, brought to one front door.", "~73% less time finding things"],
    "oracle-autonomous-db": ["wide", photo("oracle-autonomous-db"), "A database that repairs itself, shown instead of explained.", "~30% faster time to first insight"],
    "tata-motors-ai": ["wide", photo("tata-motors-ai"), "Ask in plain language, and get the right AI model back.", "Helped move the deal to its next stage"],
    "mufg-asia-pacific": ["wide", mufg, "Corporate banking across Asia Pacific, all in one place.", "A better banking experience, calm and simple on every screen"],
    sulyap: ["wide", photo("sulyap"), "Philippine news in short briefs, each linked to its source.", "Catch up on every region from one place"],
    kahera: ["tall", phones("kahera"), "Sell, give change and restock, in Tagalog or English.", "See how the store is doing today, with nothing to add up"],
    courtly: ["square", courtly, "From “I want to play” to a booked court in a few taps.", "Pick a date and a court, pay, and go play"],
    steady: ["wide", steady, "Your health in one calm view that follows the time of day.", "Ask the AI companion a question from any page"],
    "on-engineers": ["wide", listen, "Fault detection for live power equipment, made clear.", "Follow a fault from the first signal to the evidence"],
    greed: ["wide", greed, "An electric hypercar you can turn, light and question.", "Pick your finish, then build your own viewing pass"],
    "aurora-airlines": ["tall", aurora, "A long-haul airline designed around the night.", "Search, book and board, by day or by night"],
    howely: ["square", howely, "One parcel carries you from port to porch.", "Tick the services you need, and they follow you to the booking form"],
    "american-club": ["wide", club, "A members’ club since 1948, with its life on the first screen.", "Plan a dinner, a swim or a day out with the kids"],
    clubvivre: ["square", clubvivre, "Book a private chef, and the menu comes with them.", "Fine dining, brought home to your own table"],
    vocanic: ["square", vocanic, "A social agency built on one idea: people answer when brands listen.", "Word of mouth marketing"],
    aztec: ["tall", photo("aztec"), "Digital finance that explains every fee before you tap.", "Look up money jargon and get plain English back"],
    nowhere: ["wide", photo("nowhere"), "Homes ranked by your week, not by their price.", "Pin work, school and family, and see which home fits"],
    "oracle-charity": ["tall", charity, "Find a cause, and see the year colleagues gave.", "Sign up for a volunteering morning in two taps"],
    "helion-energy": ["wide", helio, "One day of sunlight, from the roof to the peso saved.", "Enter your monthly bill, and see the solar system it needs"]
  };
  window.WORK_LINES = Object.fromEntries(Object.entries(SHOW).map(([slug, show]) => [slug, show[3]])); /* the project pages say the same line (case.js) */
  /* one loose collage on 12 columns. A block is five or six cards: first column, columns, row (steps of --u, work.css), drift against the scroll.
     The home page shows the first block; the Work page carries on, mirrored every other time. AT is the row each block starts on; a card with
     a row below 1 climbs into the space the block above leaves free on its side. */
  const FIRST = [[1, 7, 1, .1], [9, 4, 6, -.13], [2, 4, 24, .16], [7, 6, 30, -.08], [1, 5, 49, .06], [9, 4, 54, .05]],
    BLOCK = [[1, 7, 1, .1], [9, 4, 3, -.13], [2, 4, 24, .16], [7, 6, 33, -.08], [1, 5, 51, .06], [9, 4, 57, .05]],
    TIGHT = [[1, 7, 1, .1], [9, 4, -5, -.1], [1, 5, 24, .16], [7, 6, 28, -.08], [1, 5, 48, .06], [8, 5, 50, .05]],
    END = [[1, 7, 1, .1], [9, 4, -6, -.1], [1, 4, 25, .1], [5, 4, 29, .04], [9, 4, 22, -.1]], PLAN = [FIRST, TIGHT, BLOCK, END], AT = [0, 75, 141, 221];
  const ROWS = [
    ["oracle-ai-email", "great-eastern-claims", "oracle-customer-moments", "oracle-autonomous-db", "mufg-asia-pacific", "grab-employee-portal"],
    ["changi-oracle-cloud", "courtly", "tata-motors-ai", "on-engineers", "sulyap", "steady"],
    ["greed", "kahera", "howely", "american-club", "nowhere", "aurora-airlines"],
    ["helion-energy", "oracle-charity", "clubvivre", "vocanic", "aztec"]
  ];
  const CARDS = ROWS.flatMap((row, b) => row.map((slug, i) => { const [c, s, y, z] = PLAN[b][i]; return [slug, b % 2 ? 14 - c - s : c, s, y + AT[b], z, b > 0]; }));

  /* the case studies follow the same order */
  const order = CARDS.map(c => c[0]);
  M.sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
  const by = Object.fromEntries(M.map(e => [e.slug, e]));

  /* the Autonomous Database case study shows this scene too (case.js) */
  window.adScene = x => {
    x.innerHTML = adb; neuro(x); x.querySelector(".ad-net").pauseAnimations(); if (still) return;
    new IntersectionObserver(([e]) => play(x, e.isIntersecting)).observe(x); if (hovers) pointer(x);
  };

  const card = ([slug, c, s, y, z, wk]) => {
    const e = by[slug], [shape, scene, line, result] = SHOW[slug];
    return `<article class="work x-card x-${shape}${wk ? " wk" : ""} rv" style="--c:${c};--s:${s};--y:${y}"><a class="work-link" href="work/${slug}/" data-case="${slug}" data-z="${z}">
      <span class="x x-${slug}" aria-hidden="true">${scene}</span>
      <h3 class="x-name">${e.title}<span class="w-view" aria-hidden="true">Open <i>→</i></span></h3><span class="x-res">${result}</span><span class="x-line">${line}</span><span class="x-tags">${(/^Concept/.test(e.status) || e.client === "Concept project") && !/Concept/.test(e.sector) ? "Concept · " : ""}${e.sector}</span></a></article>`;
  };

  const work = $("#work"), grid = $("#workGrid"), wide = matchMedia("(min-width:1101px)");
  const hovers = matchMedia("(hover:hover)").matches;
  const play = (x, on) => {
    x.classList.toggle("run", on); if (on && x.matches(".x-oracle-autonomous-db") && !x.neuro) neuro(x); const v = x.querySelector(".ad-net");
    if (v) { on ? v.unpauseAnimations() : v.pauseAnimations(); x.neuro?.(on); }
    const film = x.querySelector("video"); if (film) { film.muted = true; if (on) film.play().catch(() => {}); else film.pause(); }
  };
  const io = still ? null : new IntersectionObserver(es => es.forEach(e => {
    play(e.target, e.isIntersecting && e.intersectionRatio > .2);
  }), { threshold: [0, .25, .5] });
  /* scroll drift: each card runs a little ahead of the page or behind it */
  let drift = [], raf = 0;
  const step = () => {
    raf = 0; let go = false; if (!wide.matches) { drift.forEach(d => d.el.style.translate = ""); return; }
    const to = drift.map(d => { const r = d.el.parentElement.getBoundingClientRect(); return r.height ? Math.max(-90, Math.min(90, (r.top + r.height / 2 - innerHeight / 2) * d.z)) : 0; });
    drift.forEach((d, i) => { d.at ??= to[i]; const k = to[i] - d.at; d.at += Math.abs(k) < .1 ? k : k * .15; go ||= Math.abs(k) >= .1; d.el.style.translate = `0 ${d.at.toFixed(2)}px`; });
    if (go) ask();
  };
  const ask = () => { if (!raf && !still) raf = requestAnimationFrame(step); };
  addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask);

  const pointer = x => {
    x.addEventListener("pointermove", e => {
      const r = x.getBoundingClientRect(), px = (e.clientX - r.left) / r.width;
      x.style.setProperty("--mx", (px * 2 - 1).toFixed(3)); x.style.setProperty("--my", ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3));
    });
    x.addEventListener("pointerleave", () => { x.style.setProperty("--mx", 0); x.style.setProperty("--my", 0); });
  };

  grid.innerHTML = CARDS.map(card).join("");
  work.querySelector(".ad-net")?.pauseAnimations();
  if (io) work.querySelectorAll(".x").forEach(x => io.observe(x));
  if (hovers) work.querySelectorAll(".x").forEach(pointer);
  drift = [...grid.querySelectorAll(".work-link")].map(el => ({ el, z: +el.dataset.z })); ask();
  setInterval(() => work.querySelectorAll("[data-z*='/']").forEach(b => { b.textContent = now(b.dataset.z); }), 3e4);
  $("#workCount").textContent = M.length + " projects";
};
