/* Opens the right claim on every page and carries your decisions into the report. Claims live in claims.js. */
(function () {
  "use strict";
  var KEY = "ge-demo", mem = { added: [], done: {}, closed: {}, asked: {}, seen: {}, set: {} };
  try { Object.assign(mem, JSON.parse(sessionStorage.getItem(KEY))); } catch (e) {}
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) {} }

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(t) { var d = document.createElement("div"); d.textContent = t; return d.innerHTML.replace(/"/g, "&quot;"); }
  function money(n) { return "S$" + n.toLocaleString("en-SG", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function day(iso) { var p = iso.split("-"); return +p[2] + " " + "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")[p[1] - 1] + " " + p[0]; }
  function icon(n) { return n === "tick" ? '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : ""; }
  var calm = matchMedia("(prefers-reduced-motion:reduce)").matches;


  var ALL = mem.added.concat(window.GE_CLAIMS), LABEL = { pending: "Pending", review: "In review", resolved: "Resolved" };
  function said(c) {
    if (c.status !== "closed") return mem.done[c.id] || {};
    return c.finds.reduce(function (d, f) { d[f.id] = { ok: f.sure >= 85 }; return d; }, {});
  }
  function seen(c) { return !!c.finds && (!!mem.seen[c.id] || status(c) !== "pending" || left(c).length < c.finds.length); }
  function tally(c) { var y = kept(c).length, n = c.finds.length - left(c).length - y; return y + " accepted" + (n ? ", " + n + " rejected" : ""); }
  function left(c) { return (c.finds || []).filter(function (f) { return !said(c)[f.id]; }); }
  function kept(c) { return (c.finds || []).filter(function (f) { return said(c)[f.id] && said(c)[f.id].ok; }); }
  function cost(c, f) { var d = said(c)[f.id]; return d && d.cost != null ? d.cost : f.cost; }
  function sum(c, list) { return list.reduce(function (t, f) { return t + cost(c, f); }, 0); }
  function sure(f) { return f.sure >= Number(mem.set.threshold || 85); }
  function status(c) { return c.status === "closed" || mem.closed[c.id] != null ? "resolved" : c.status === "review" ? "review" : "pending"; }
  function url(page, c) { return page + ".html?c=" + c.id; }
  function go(href) { window.geNavigate ? window.geNavigate(href, 320) : (location.href = href); }
  function current() {
    var id = new URLSearchParams(location.search).get("c") || "O3492";
    return ALL.filter(function (c) { return c.id === id; })[0] || ALL.filter(function (c) { return c.id === "O3492"; })[0];
  }
  function crumbs(c) {
    document.title = c.what + ", Great Eastern";
    var files = { vehicles: "claims", homeowners: "homeowners", "building-owners": "building-owners", manufacturers: "manufacturers" };
    $$("[data-to]").forEach(function (a) { a.href = a.dataset.to === "list" ? files[c.type] + ".html" : url(a.dataset.to, c); });
    $$("[data-t]").forEach(function (e) { e.textContent = { what: c.what, ref: c.ref, who: c.who, policy: c.policy, date: day(c.date), note: c.note, id: c.id, view: c.view || "" }[e.dataset.t]; });
    $$(".cat-item").forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === files[c.type] + ".html"); });
  }
  function box(f) {
    var p = f.pts.split(" ").map(function (s) { return s.split(",").map(Number); });
    var xs = p.map(function (q) { return q[0]; }), ys = p.map(function (q) { return q[1]; });
    return { l: Math.min.apply(0, xs), t: Math.min.apply(0, ys), r: Math.max.apply(0, xs), b: Math.max.apply(0, ys), d: "M" + f.pts.replace(/ /g, "L") + "Z" };
  }
  function photo(c, finds, pins) {
    var el = $(".photo");
    if (!c.photo) { el.innerHTML = '<div class="no-photo">' + "<p>No photos yet</p></div>"; return el; }
    var svg = "", btn = "";
    finds.forEach(function (f) {
      var b = box(f), n = c.finds.indexOf(f) + 1;
      svg += '<g class="mark' + (sure(f) ? "" : " unsure") + (said(c)[f.id] && !said(c)[f.id].ok ? " is-no" : "") + '" data-f="' + f.id + '"><path class="edge edge-b" d="' + b.d + '"/><path class="edge" d="' + b.d + '"/></g>';
      var q = f.pts.split(" ").map(function (s) { return s.split(",").map(Number); }).filter(function (m, i, all) { return m[0] > 800 || m[1] < 1080 || all.every(function (k) { return k[0] <= 800 && k[1] >= 1080; }); }).sort(function (m, n) { return m[0] + m[1] - n[0] - n[1]; })[0]; // the corner nearest the top left, so the number touches its outline and clears the photo label
      var at = 'style="left:' + Math.max(5, q[0] / 16) + "%;top:" + Math.max(5, q[1] / 14) + '%"';
      btn += pins ? '<button type="button" class="pin" data-f="' + f.id + '" ' + at + ' aria-label="' + n + ", show " + f.name.toLowerCase() + '">' + n + "</button>" : '<span class="pin" ' + at + ' aria-hidden="true">' + n + "</span>";
    });
    el.innerHTML = '<div class="photo-in"><img src="photos/' + c.photo + '.webp" alt="' + esc(c.alt) + '"><svg viewBox="0 0 1600 1400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path class="shade" d=""/>' + svg + "</svg>" + btn + '</div><div class="photo-bar"><span>' + (c.view || "The insured property") + '</span><button type="button" class="btn quiet" id="whole" hidden>Show whole photo</button></div>';
    return el;
  }


  // The claim from start to finish. Finished steps open the page where they happened.
  function journey(c) {
    var end = status(c) === "resolved", saw = seen(c), all = saw && !left(c).length, total = money(sum(c, kept(c))), some = kept(c).length;
    var list = [
      ["Claim received", day(c.date), true],
      ["AI photo check", saw ? (c.finds.length === 1 ? "1 thing" : c.finds.length + " things") + " marked" : c.finds ? "Ready to run" : "Waiting for a photo", saw, "ai-results"],
      ["Your decisions", all ? tally(c) : saw ? c.finds.length - left(c).length + " of " + c.finds.length + " checked" : "After the photo check", all, "ai-results"],
      ["Report", end ? "Submitted" : all ? "Ready to submit" : "After your decisions", end, "final-report"],
      ["Payment", !end ? "After the report" : !some ? "Nothing to pay" : total + (c.paid ? ", " + day(c.paid) : ""), end]
    ], now = list.findIndex(function (s) { return !s[2]; });
    $(".journey").innerHTML = list.map(function (s, i) {
      return '<li class="' + (s[2] ? "is-done" : i === now ? "is-now" : "") + '"' + (i === now ? ' aria-current="step"' : "") + ">" + icon("tick") + "<b>" + (s[2] && s[3] ? '<a href="' + url(s[3], c) + '">' + s[0] + "</a>" : s[0]) + "</b>" + s[1] + "</li>";
    }).join("");
  }

  function detail() {
    var c = current(), s = status(c), next = $("#next-step"), note = $("#photo-note");
    crumbs(c); photo(c, seen(c) ? c.finds : []); journey(c);
    $("#status").className = "status-pill status-" + s; $("#status").textContent = LABEL[s];
    if (s === "resolved") { next.textContent = "See the report"; next.href = url("final-report", c); }
    else if (c.finds) {
      var done = seen(c) && !left(c).length;
      next.textContent = done ? "Finish the report" : seen(c) ? "See the damage found" : "Run the AI check";
      next.href = url(done ? "final-report" : seen(c) ? "ai-results" : "ai-progress", c);
    } else {
      var draw = function () { var on = !!mem.asked[c.id]; next.textContent = on ? "Cancel the photo request" : "Ask for damage photos"; next.classList.toggle("quiet", on); note.textContent = on ? "You asked " + c.who + " for photos of the damage." : ""; };
      next.href = "#photo-note"; next.setAttribute("role", "button");
      next.addEventListener("click", function (e) { e.preventDefault(); if (mem.asked[c.id]) delete mem.asked[c.id]; else mem.asked[c.id] = 1; save(); draw(); });
      draw();
    }
  }

  function progress() {
      var c = current(); crumbs(c);
      if (!c.finds) return location.replace(url("claim-detail", c));
      if (status(c) === "resolved") return location.replace(url("ai-results", c));
      var el = photo(c, c.finds), steps = $$(".steps li"), still = location.hash === "#still", unit = still || calm ? 300 : 1300;
      el.classList.add("scan");
      function at(n) { steps.forEach(function (s, i) { s.className = i < n ? "is-done" : i === n ? "is-now" : ""; }); }
      at(1);
      setTimeout(function () { el.classList.add("found"); el.classList.remove("scan"); at(2); }, unit * 2);
      setTimeout(function () {
        at(3); mem.seen[c.id] = 1; save();
        $("#say").textContent = "Done. The AI marked " + (c.finds.length === 1 ? "1 thing" : c.finds.length + " things") + " for you to check.";
        $("h1").textContent = "The photo is checked";
        $("#go").hidden = false;
        if (!still) setTimeout(function () { go(url("ai-results", c)); }, 1600);
      }, unit * 3);
    }

  function results() {
    var c = current(); crumbs(c);
    if (!c.finds) return location.replace(url("claim-detail", c));
    var locked = status(c) === "resolved";
    if (!locked) { mem.seen[c.id] = 1; save(); }
    var F = c.finds, el = photo(c, F, true), layer = $(".photo-in"), list = $(".finds"), whole = $("#whole"), next = $("#next"), sel = null, editing = null;
    var get = function (id) { return F.filter(function (f) { return f.id === id; })[0]; }, card = function (id) { return $('.find[data-f="' + id + '"]'); };
    list.innerHTML = F.map(function (f, i) {
      return '<li class="find" data-f="' + f.id + '"><div class="find-top"><span class="find-n" aria-hidden="true">' + (i + 1) + '</span><h2><button type="button">' + f.name + '</button></h2><span class="find-cost"></span></div><p>' + f.why + '</p><p class="sure' + (sure(f) ? "" : " low") + '">' + (sure(f) ? "AI is " + f.sure + "% sure" : "AI is not sure: " + f.sure + "%") + '</p><div class="find-do"></div></li>';
    }).join("");

    function pick(id) {
      sel = id;
      var f = id && get(id), b = f && box(f), z = b ? Math.min(1.9, 1600 / (b.r - b.l) * 0.85, 1400 / (b.b - b.t) * 0.85) : 1;
      z = Math.max(1, z);
      var move = function (mid) { return Math.max(1 - z, Math.min(0, 0.5 - mid * z)) * 100; };
      layer.style.transform = b ? "translate(" + move((b.l + b.r) / 3200) + "%," + move((b.t + b.b) / 2800) + "%) scale(" + z + ")" : "";
      layer.style.setProperty("--inv", 1 / z);
      if (b) $(".shade").setAttribute("d", "M0,0H1600V1400H0Z" + b.d);
      el.classList.toggle("on", !!f);
      $$("[data-f]").forEach(function (e) { e.classList.toggle("is-on", e.dataset.f === id); });
      F.forEach(function (x) { $("h2 button", card(x.id)).setAttribute("aria-pressed", x.id === id); });
      whole.hidden = !f;
    }
    function draw() {
      F.forEach(function (f) {
        var li = card(f.id), d = said(c)[f.id], no = !!d && !d.ok;
        li.classList.toggle("is-no", no);
        $('.mark[data-f="' + f.id + '"]').classList.toggle("is-no", no);
        $(".find-cost", li).textContent = money(cost(c, f));
        $(".find-do", li).innerHTML = editing === f.id
          ? '<label>New cost S$ <input inputmode="decimal" value="' + cost(c, f).toFixed(2) + '" aria-describedby="err"></label><button type="button" class="btn" data-do="save">Save</button><button type="button" class="btn quiet" data-do="cancel">Cancel</button><p class="err" id="err" role="alert"></p>'
          : d ? '<span class="said' + (d.ok ? " ok" : "") + '">' + (d.ok ? icon("tick") + (d.cost != null ? "Accepted. AI said " + money(f.cost) : "Accepted") : "Rejected, not in the total") + '</span>' + (locked ? "" : '<button type="button" class="btn quiet" data-do="undo">Undo</button>')
          : '<button type="button" class="btn" data-do="ok">Accept</button><button type="button" class="btn quiet" data-do="edit">Change cost</button><button type="button" class="btn quiet" data-do="no">Reject</button>';
      });
      var n = left(c).length;
      $("#sum").textContent = money(sum(c, kept(c)));
      $("#say").textContent = locked ? tally(c) : n ? F.length - n + " of " + F.length + " checked" : "Everything is checked";
      next.textContent = locked ? "See the report" : !n ? "Create the report" : n === F.length ? "Start checking" : "Check the next one";
    }
    function focusIn(id, s) { var e = $(s, card(id)); if (e) e.focus({ preventScroll: true }); return e; }
    function act(id, what) {
      var d = mem.done[c.id] = said(c);
      if (what === "save") {
        var raw = $("input", card(id)).value.replace(/[,\s]/g, ""), n = Number(raw);
        if (!/^\d+(\.\d{1,2})?$/.test(raw) || n <= 0 || n > 99999) { $("#err").textContent = "Enter an amount from 0.01 to 99,999."; return focusIn(id, "input"); }
        d[id] = n === get(id).cost ? { ok: true } : { ok: true, cost: n };
      }
      if (what === "ok") d[id] = { ok: true };
      if (what === "no") d[id] = { ok: false };
      if (what === "undo") delete d[id];
      editing = what === "edit" ? id : null;
      save(); draw(); pick(id);
      var e = focusIn(id, what === "edit" ? "input" : ".find-do .btn");
      if (what === "edit") e.select();
    }
    list.addEventListener("click", function (e) {
      var li = e.target.closest(".find"), b = e.target.closest("[data-do]");
      if (b) act(li.dataset.f, b.dataset.do);
      else if (e.target.closest("h2 button")) pick(sel === li.dataset.f ? null : li.dataset.f);
    });
    list.addEventListener("keydown", function (e) {
      if (e.target.tagName !== "INPUT") return;
      // preventDefault: focus moves to Undo on save, and the same key press would click it
      if (e.key === "Enter") { e.preventDefault(); act(e.target.closest(".find").dataset.f, "save"); }
      if (e.key === "Escape") act(e.target.closest(".find").dataset.f, "cancel");
    });
    layer.addEventListener("click", function (e) { var b = e.target.closest(".pin"); if (b) pick(sel === b.dataset.f ? null : b.dataset.f); });
    whole.addEventListener("click", function () { pick(null); });
    next.addEventListener("click", function () {
      var f = left(c)[0];
      if (!f) return void (go(url("final-report", c)));
      editing = null; draw(); pick(f.id); focusIn(f.id, ".find-do .btn");
      (getComputedStyle(el).position === "sticky" ? card(f.id) : el).scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
    });
    if (locked) $("#sum").previousElementSibling.textContent = "Paid";
    draw(); pick(null);
  }

  function report() {
    var c = current(); crumbs(c);
    if (!c.finds) return location.replace(url("claim-detail", c));
    var open = left(c).length > 0, closed = status(c) === "resolved", list = open ? c.finds.filter(sure) : kept(c), out = c.finds.filter(function (f) { return list.indexOf(f) < 0; });
    var total = money(sum(c, list)), submit = $("#submit-case-btn"), ask = $("#manual-review-btn");
    $(".findings-table tbody").innerHTML = list.map(function (f) {
      return '<tr><td class="item">' + f.name + '</td><td class="detail">' + f.fix + '</td><td class="sev">' + (f.cost >= 1000 ? "High" : f.cost >= 200 ? "Medium" : "Low") + '</td><td class="cost">' + money(cost(c, f)) + "</td></tr>";
    }).join("") || '<tr><td class="item" colspan="4">No damage was accepted for this claim.</td></tr>';
    $(".estimate .amount").textContent = total;
    $(".estimate .label").textContent = open ? "AI estimate" : closed ? "Paid" : "Approved total";
    $("#summary").textContent = c.note + (out.length ? (open ? " Still to check: " : " Left out: ") + out.map(function (f) { return f.name.charAt(0).toLowerCase() + f.name.slice(1); }).join(", ") + "." : "");
    $("#signed").hidden = open; $("#not-signed").hidden = !open;
    ask.hidden = open || closed;
    if (open || closed) { submit.id = ""; submit.firstChild.data = open ? "Check the damage" : "Back to claims"; if (open) submit.href = url("ai-results", c); }
    else submit.addEventListener("click", function () { mem.closed[c.id] = sum(c, list); save(); });
  }

  // Lists: show claims you added or finished in this visit.
  function lists() {
    $$("[data-claim]").forEach(function (row) {
      if (mem.closed[row.dataset.claim] == null) return;
      row.dataset.status = "resolved";
      var p = $(".status-pill", row); p.className = "status-pill status-resolved"; p.textContent = LABEL.resolved;
    });
    window.geAddClaim = function (id, what, plate, who, policy, note) {
      var now = new Date(), two = function (x) { return (x < 10 ? "0" : "") + x; };
      mem.added.unshift({ id: id, type: "vehicles", what: what, ref: plate, who: who, policy: policy || "Not added yet", note: note || "No notes yet.", date: now.getFullYear() + "-" + two(now.getMonth() + 1) + "-" + two(now.getDate()), status: "waiting" });
      save();
    };
    var box = document.body.dataset.list === "vehicles" ? $(".worklist-list") : null, body = $("#recent");
    mem.added.slice().reverse().forEach(function (c) {
      if (box) box.insertAdjacentHTML("afterbegin", '<a class="claim-row" href="' + url("claim-detail", c) + '" data-status="pending" data-id="' + c.date.replace(/-/g, "") + c.id.slice(3) + '"><span class="claim-thumb"></span><div class="claim-row-main"><div class="claim-id">' + esc(c.what) + '</div><div class="claim-row-veh"><span class="veh-plate">' + esc(c.ref) + '</span></div><div class="claim-row-meta">' + esc(c.who) + ", " + day(c.date) + '</div></div><span class="status-pill status-pending">Pending</span></a>');
      if (body) window.geShowClaim(c.id, c.what, c.ref, c.who);
    });
  }

  function csv(type) {
    var list = ALL.filter(function (c) { return type === "all" || c.type === type; });
      // a leading = + - @ would run as a formula in a spreadsheet
      var cell = function (x) { x = String(x); return '"' + (/^[=+\-@]/.test(x) ? "'" : "") + x.replace(/"/g, '""') + '"'; };
      var text = [["Claim", "What", "Reference", "Claimant", "Received", "Status"]].concat(list.map(function (c) { return [c.id, c.what, c.ref, c.who, c.date, LABEL[status(c)]]; })).map(function (r) { return r.map(cell).join(","); }).join("\r\n");
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\ufeff" + text], { type: "text/csv" })); a.download = "claims-" + type + ".csv"; a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    window.geToast(list.length + " claims saved to your downloads.", "success");
  }

  function settings() {
    $$("[data-set]").forEach(function (e) {
      var k = e.dataset.set, tick = e.type === "checkbox";
      if (mem.set[k] != null) e[tick ? "checked" : "value"] = mem.set[k];
      if (tick || e.tagName === "SELECT") e.addEventListener("change", function () { mem.set[k] = tick ? e.checked : e.value; save(); });
    });
    $("#profile-form").addEventListener("submit", function () { $$("[data-set]", this).forEach(function (i) { mem.set[i.dataset.set] = i.value.trim(); }); save(); who(); });
    $("#change-photo-btn").addEventListener("click", function () { $("#photo-file").click(); });
    $("#photo-file").addEventListener("change", function (e) { var f = e.target.files[0]; if (f && !f.type.indexOf("image/")) { var u = URL.createObjectURL(f); $$(".avatar, .profile-row img").forEach(function (i) { i.src = u; }); } });
    $("#sign-out-btn").addEventListener("click", function () { try { sessionStorage.removeItem(KEY); } catch (e) {} go("index.html"); });
  }
  function who() {
    if (mem.set.name) $$(".user-info .name, .pname").forEach(function (e) { e.textContent = mem.set.name; });
    if (mem.set.role) $$(".user-info .role, .prole").forEach(function (e) { e.textContent = mem.set.role; });
  }

  who();
  $$("[data-csv]").forEach(function (b) { b.addEventListener("click", function () { csv(b.dataset.csv); }); });
  if ($(".journey")) detail();
  if ($(".finds")) results();
  if ($("#summary")) report();
  if ($("#go")) progress();
  if ($("[data-claim]")) lists();
  if ($("#profile-form")) settings();
  var tab = $(".has-types .cat-item.active"); if (tab) $(".sidebar").scrollLeft = tab.offsetLeft - 16;
})();
