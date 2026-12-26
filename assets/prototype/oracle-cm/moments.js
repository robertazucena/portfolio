/* Customer Moments: immersive layer shared by every page.
   Hero deck, page entrance, toast, small dialog, dashboard count-ups and chart draw-in. All motion respects reduced motion. */
(function () {
  var REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var EASE = "cubic-bezier(.23,1,.32,1)";

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function icon(name) { return (typeof ICONS !== "undefined" && ICONS[name]) || ""; }

  function fillIcons(root) {
    $$("[data-icon]", root).forEach(function (el) {
      var n = el.getAttribute("data-icon");
      el.innerHTML = n === "arrowRight" ? icon("arrowLeft") : icon(n);
      if (n === "arrowRight") el.classList.add("is-flip");
      el.removeAttribute("data-icon");
    });
  }

  var toastEl;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "mx-toast";
      toastEl.setAttribute("role", "status");
      document.body.appendChild(toastEl);
    }
    toastEl.innerHTML = '<span class="mx-toast-ic">' + icon("check") + "</span>" + esc(msg);
    toastEl.classList.add("is-on");
    clearTimeout(toast.t);
    toast.t = setTimeout(function () { toastEl.classList.remove("is-on"); }, 2400);
  }

  /* ---------- Hero deck: a moment that personalizes itself ---------- */
  function deck() {
    var root = $("#mx-deck");
    if (!root) return;
    var nameEl = $(".mx-name", root), chipName = $(".mx-chip-name", root), front = $(".mx-front img", root);
    var open = $(".mx-chip-open", root), tilt = $(".mx-tilt", root), hello = nameEl.previousSibling;
    var PEOPLE = [["Happy birthday, ", "Priya", "Priya Anand", 9], ["Thank you, ", "Kenji", "Kenji Watanabe", 8], ["Happy New Year, ", "Amara", "Amara Okafor", 12]];
    var visible = true, timers = [];

    if (REDUCED) { open.classList.add("is-on"); return; }

    function later(fn, ms) { timers.push(setTimeout(function () { visible && !document.hidden ? fn() : later(fn, 400); }, ms)); }
    function type(word, done) {
      var i = 0;
      (function step() { nameEl.textContent = word.slice(0, i); if (i++ < word.length) later(step, 85); else done(); })();
    }
    function erase(done) {
      (function step() { var t = nameEl.textContent; if (!t) return done(); nameEl.textContent = t.slice(0, -1); later(step, 45); })();
    }
    var backs = $$(".mx-back1 img, .mx-back2 img", root);
    function cycle(n) {
      var p = PEOPLE[n % 3];
      /* the three cards trade places, so each person gets their own */
      [front].concat(backs).forEach(function (im, i) { im.src = "../../work/moment-" + PEOPLE[(n + i) % 3][3] + ".webp"; });
      if (n) front.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, easing: EASE });
      hello.textContent = p[0]; chipName.textContent = p[2];
      root.classList.add("is-typing");
      type(p[1], function () {
        root.classList.remove("is-typing");
        later(function () { open.classList.add("is-on"); }, 900);
        later(function () {
          open.classList.remove("is-on");
          later(function () { root.classList.add("is-typing"); erase(function () { later(function () { cycle(n + 1); }, 250); }); }, 450);
        }, 4400);
      });
    }
    nameEl.textContent = "";
    var start = function () { later(function () { cycle(0); }, 500); };
    (window.MXWhenReady || function (cb) { cb(); })(start);

    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(root);

    if (FINE) {
      var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
      var hero = root.closest(".mx-hero");
      hero.addEventListener("pointermove", function (e) {
        var r = hero.getBoundingClientRect();
        tx = (e.clientX - r.left) / r.width - 0.5; ty = (e.clientY - r.top) / r.height - 0.5;
        if (!raf) raf = requestAnimationFrame(loop);
      });
      hero.addEventListener("pointerleave", function () { tx = ty = 0; if (!raf) raf = requestAnimationFrame(loop); });
      function loop() {
        cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
        tilt.style.transform = "rotateY(" + (cx * 10).toFixed(2) + "deg) rotateX(" + (-cy * 7).toFixed(2) + "deg)";
        raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001 ? requestAnimationFrame(loop) : 0;
      }
    }
  }

  /* ---------- A one-field question, in the browser's own dialog ---------- */
  function ask(o, done) {
    var d = document.createElement("dialog");
    d.className = "mx-dialog";
    d.setAttribute("aria-labelledby", "mx-ask-h");
    d.innerHTML = '<form method="dialog"><h2 id="mx-ask-h">' + esc(o.title) + '</h2><div class="form-group"><label for="mx-ask">' + esc(o.label) + '</label>' +
      '<input class="field-input" id="mx-ask" type="' + o.type + '" required placeholder="' + esc(o.placeholder) + '" /></div>' +
      '<div class="form-actions"><button class="btn-primary" value="ok">' + esc(o.button) + '</button><button class="btn-secondary" value="cancel" formnovalidate>Cancel</button></div></form>';
    document.body.appendChild(d);
    d.addEventListener("close", function () { if (d.returnValue === "ok") done($("input", d).value.trim()); d.remove(); });
    d.showModal();
  }

  /* ---------- Dashboards: numbers count up, charts draw in ---------- */
  function countUps() {
    if (REDUCED) return;
    var els = $$(".kpi-value, .dc-num");
    if (!els.length) return;
    els.forEach(function (el) {
      var raw = el.textContent.trim(), m = raw.match(/^([^\d-]*)(-?[\d,]*\.?\d+)(.*)$/);
      if (!m || REDUCED) return;
      var end = parseFloat(m[2].replace(/,/g, "")), dec = (m[2].split(".")[1] || "").length, comma = m[2].indexOf(",") > -1;
      var t0 = null, dur = 1100;
      el.style.fontVariantNumeric = "tabular-nums";
      function fmt(v) { var s = v.toFixed(dec); return comma ? Number(s).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec }) : s; }
      function frame(t) {
        if (t0 === null) t0 = t;
        var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
        el.textContent = m[1] + fmt(end * e) + m[3];
        if (k < 1) requestAnimationFrame(frame); else el.textContent = raw;
      }
      el.textContent = m[1] + fmt(0) + m[3];
      requestAnimationFrame(frame);
    });
  }
  function charts() {
    if (REDUCED) return;
    $$("svg polyline").forEach(function (pl) {
      if (!pl.getTotalLength) return;
      var len = pl.getTotalLength();
      pl.style.strokeDasharray = len; pl.style.strokeDashoffset = len;
      pl.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 1300, easing: EASE, delay: 150, fill: "forwards" });
      var dots = $$("circle", pl.ownerSVGElement);
      dots.forEach(function (d, i) { d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 300 + i * 160, fill: "backwards" }); });
    });
    $$(".donut").forEach(function (d) { d.classList.add("mx-sweep"); });
  }

  /* ---------- Every page: the card preloader over the content, then the content fades in ---------- */
  var LOADER_TEXT = {
    index: "Gathering your moments", moment: "Preparing your card", dashboard: "Loading your dashboard",
    "team-activity": "Loading team activity", reports: "Loading reports", settings: "Loading settings", help: "Loading help"
  };
  var HOLD = 1000;

  function preloader() {
    var q = [], ready = true;
    window.MXWhenReady = function (cb) { ready ? cb() : q.push(cb); };
    var main = $(".main");
    if (!main || REDUCED) return;
    ready = false;


    var page = (location.pathname.split("/").pop() || "index.html").replace(".html", "") || "index";
    var el = document.createElement("div");
    var r = main.getBoundingClientRect();
    el.className = "mx-loader";
    el.style.left = Math.max(0, r.left) + "px";
    el.style.top = Math.max(0, r.top) + "px";
    el.setAttribute("role", "status");
    el.setAttribute("aria-label", LOADER_TEXT[page] || "Loading");
    el.innerHTML = '<div class="mx-loader-deck" aria-hidden="true">' +
      '<span style="background-image:url(../../work/moment-8.webp)"></span>' +
      '<span style="background-image:url(../../work/moment-12.webp)"></span>' +
      '<span style="background-image:url(../../work/moment-9.webp)"></span></div>' +
      '<p class="mx-loader-t" aria-hidden="true">' + (LOADER_TEXT[page] || "Loading") + "</p>";
    document.body.appendChild(el);

    var t0 = Date.now();
    function hide() {
      if (el.classList.contains("is-out")) return;
      el.classList.add("is-out");
      document.documentElement.classList.remove("mx-wait");
      main.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 550, delay: 200, easing: "ease-in-out", fill: "backwards" });
      ready = true; q.splice(0).forEach(function (cb) { cb(); });
      setTimeout(function () { el.remove(); }, 500);
    }
    function onLoad() { setTimeout(hide, Math.max(0, HOLD - (Date.now() - t0))); }
    document.readyState === "complete" ? onLoad() : window.addEventListener("load", onLoad);
    setTimeout(hide, 3000);
  }

  window.MX = { toast: toast, ask: ask, reduced: REDUCED, ease: EASE };
  preloader();

  function init() {
    fillIcons(document);
    deck();
    window.MXWhenReady(function () { countUps(); charts(); });
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
})();
