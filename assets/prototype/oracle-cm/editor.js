/* Editor: the open card updates as you type; AI rewrites; drafts and sent cards are kept in this browser. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var moment = getMomentById(new URLSearchParams(location.search).get("id")) || MOMENTS[0];
  var draft = store.get("drafts", {})[moment.id] || {};
  var name = $("in-name"), mail = $("in-email"), msg = $("in-message"), sig = $("in-signature"), art = $("card-art"), img = $("art-img");
  /* "Rewrite with AI" in this prototype picks from written lines; no real model is called */
  var REWRITE = {
    holiday: ["{n}, it has been a real joy working with you and your team. Enjoy the celebrations, take a proper rest, and thank you for everything.", "On behalf of the Oracle team, we wish you and your colleagues a happy celebration, and thank you for your continued partnership."],
    thanks: ["{n}, we couldn't have done this without you. Thank you for the late calls, the honest feedback and the good humour along the way.", "On behalf of the Oracle team, thank you for your trust and your partnership. We look forward to our continued success together."],
    people: ["{n}, this one is just for you. Everyone here is thinking of you today, and we feel lucky to work with you.", "On behalf of the Oracle team, please accept our warmest wishes. It is a privilege to work with you."],
    team: ["{n}, we're so excited to do this with you. Whatever you need along the way, we're right here beside you.", "On behalf of the Oracle team, we look forward to working with you and to supporting your goals in the year ahead."]
  };
  /* drawn fresh on every send, so it always flies in from the start */
  var ROUTE = "M6 78C34 92 66 78 62 50C59 28 34 32 38 54C43 82 98 74 128 28";
  var PLANE = '<svg class="mx-plane" viewBox="0 0 150 90"><defs><mask id="mx-route" maskUnits="userSpaceOnUse" x="0" y="0" width="150" height="100"><path class="draw" pathLength="1" d="' + ROUTE + '"/></mask></defs>' +
    '<path class="trail" mask="url(#mx-route)" d="' + ROUTE + '"/><g class="hover"><g class="fly"><path fill="#6fa987" d="M17 0L-13-12L-7 0Z"/><path fill="#387753" d="M17 0L-7 0L-13 12Z"/><path fill="#2c5f42" d="M-7 0L-8 8L0 4Z"/></g></g></svg>';
  function first() { return name.value.trim().split(/\s+/)[0]; }
  function fill(t) { return first() ? t.replace("{n}", first()) : t.replace(/^\{n\}, (.)/, function (_, c) { return c.toUpperCase(); }).replace(/,? \{n\}/, ""); }
  function preview() {
    /* greeting light, their name bold */
    var parts = moment.heading.split("{n}"), b = document.createElement("b");
    b.textContent = first() + parts[1];
    $("ov-title").replaceChildren.apply($("ov-title"), first() ? [parts[0], b] : [fill(moment.heading)]);
    $("ov-msg").textContent = msg.value; $("ov-sig").textContent = sig.value;
  }

  document.title = moment.title + ", Customer Moments";
  $("moment-title").textContent = moment.title;
  $("moment-badge").textContent = moment.video ? "Video" : "E-card";
  img.src = moment.img; img.alt = moment.title + " card artwork";
  name.value = draft.name ?? "Priya Anand"; mail.value = draft.mail ?? "priya.anand@meridianhealth.com";
  msg.value = draft.msg ?? moment.message; sig.value = draft.sig ?? PROFILE.signature;
  [name, msg, sig].forEach(function (i) { i.addEventListener("input", preview); });
  preview();

  if (moment.video) {
    var play = $("art-play"), run;
    play.hidden = false; play.innerHTML = ICONS.playCircle; play.setAttribute("aria-label", "Play the video");
    play.addEventListener("click", function () {
      play.hidden = true;
      /* shortcut: a slow move over the still, swap for a <video> when there is real footage */
      run = img.animate(MX.reduced ? [{ opacity: 1 }, { opacity: 1 }] : [{ transform: "none" }, { transform: "scale(1.22) translateY(3%)", offset: .8 }, { transform: "none" }], { duration: MX.reduced ? 1500 : 6000, easing: "ease-in-out" });
      run.onfinish = function () { play.hidden = false; };
    });
  }

  var typing = 0, tones = Array.prototype.slice.call(document.querySelectorAll(".ai-action"));
  function write(text) {
    clearTimeout(typing);
    var row = document.querySelector(".ai-row");
    row.classList.add("is-writing");
    var i = MX.reduced ? text.length : 0;
    (function step() {
      msg.value = text.slice(0, i); preview();
      if (i < text.length) { i += 2; typing = setTimeout(step, 16); } else row.classList.remove("is-writing");
    })();
  }
  msg.addEventListener("keydown", function () { clearTimeout(typing); document.querySelector(".ai-row").classList.remove("is-writing"); });
  tones.forEach(function (b) {
    b.addEventListener("click", function () {
      var t = b.dataset.tone;
      write(t === "short" ? moment.message.match(/^.*?[.!?](?= |$)/)[0] : fill(REWRITE[moment.cat][t === "warm" ? 0 : 1]));
    });
  });

  function error(input, text) {
    var g = input.closest(".form-group"), e = g.querySelector(".mx-err");
    if (e) e.remove();
    input.removeAttribute("aria-invalid"); input.removeAttribute("aria-describedby");
    if (!text) return true;
    e = document.createElement("p"); e.className = "mx-err"; e.id = input.id + "-err"; e.textContent = text; g.appendChild(e);
    input.setAttribute("aria-invalid", "true"); input.setAttribute("aria-describedby", e.id);
    return false;
  }
  [name, mail].forEach(function (i) { i.addEventListener("input", function () { error(i, ""); }); });
  function valid() {
    var v = mail.value.trim();
    var a = error(name, first() ? "" : "Add who this moment is for.");
    var b = error(mail, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || /^\+?[\d\s()-]{7,}$/.test(v) ? "" : "Enter an email address or phone number, like priya@company.com.");
    if (!a) name.focus(); else if (!b) mail.focus();
    return a && b;
  }

  function setStep(n) {
    $("step1").className = "step " + (n === 1 ? "on" : "off"); $("step2").className = "step " + (n === 2 ? "on" : "off");
    $("form").hidden = n !== 1; $("send").hidden = n !== 2;
  }
  function toPreview() {
    if (!$("send").hidden || !valid()) return;
    clearTimeout(typing);
    $("sum-name").textContent = name.value.trim(); $("sum-mail").textContent = mail.value.trim();
    $("sum-msg").textContent = msg.value.trim() || "No personal message";
    $("send-main").hidden = false; $("sent").hidden = true; art.classList.remove("is-sent");
    setStep(2);
    $("send").querySelector("h2").focus({ preventScroll: innerWidth > 860 });
  }
  $("next-btn").addEventListener("click", toPreview); $("step2").addEventListener("click", toPreview);
  $("step1").addEventListener("click", function () { setStep(1); });
  $("back-btn").addEventListener("click", function () { setStep(1); name.focus(); });

  function saveDraft(d) {
    var all = store.get("drafts", {});
    if (d) all[moment.id] = d; else delete all[moment.id];
    return store.set("drafts", all);
  }
  $("save-btn").addEventListener("click", function () {
    var ok = saveDraft({ name: name.value.trim(), mail: mail.value.trim(), msg: msg.value, sig: sig.value });
    MX.toast(ok ? "Draft saved. Find it in the gallery, under Your drafts." : "Your browser is blocking storage, so the draft wasn't saved.");
  });

  /* Local time in the shape a datetime field wants */
  function local(d) { return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 16); }
  var at = $("when-at"), next = new Date();
  next.setDate(next.getDate() + ((9 - next.getDay()) % 7 || 7)); next.setHours(10, 0, 0, 0); /* next Tuesday, 10:00 */
  at.value = local(next); at.min = local(new Date());
  function later() { return document.querySelector('input[name="when"]:checked').value === "later"; }
  document.querySelectorAll('input[name="when"]').forEach(function (r) {
    r.addEventListener("change", function () { $("when-box").hidden = !later(); $("send-btn").textContent = later() ? "Schedule moment" : "Send moment"; });
  });
  at.addEventListener("input", function () { error(at, ""); });

  $("send-btn").addEventListener("click", function () {
    var btn = this, wait = later(), when = wait ? new Date(at.value) : new Date();
    if (wait && !(when > new Date())) { error(at, "Pick a time in the future."); at.focus(); return; }
    btn.disabled = true;
    var sent = store.get("sent", []);
    sent.unshift({ key: Date.now(), name: name.value.trim(), mail: mail.value.trim(), card: moment.title, cat: moment.cat, when: when.toISOString(), status: wait ? "scheduled" : "delivered" });
    store.set("sent", sent.slice(0, 20)); saveDraft(null);
    function done() {
      $("send-main").hidden = true; $("sent").hidden = false; btn.disabled = false;
      $("sent-ic").innerHTML = wait ? '<span class="mx-sent-ic">' + ICONS.clock + "</span>" : PLANE;
      $("sent-h").textContent = (wait ? "Scheduled for " : "Sent to ") + first();
      $("sent-p").textContent = wait ? "It goes out " + showTime(when) + ". You can cancel it on the dashboard." : "You'll see on the dashboard when " + first() + " opens it.";
      $("sent-h").focus({ preventScroll: true });
      art.dataset.done = wait ? "Scheduled" : "Sent"; art.classList.add("is-sent");
    }
    if (MX.reduced) return done();
    art.animate([{ transform: "none", opacity: 1 }, { transform: "translateY(-12px) scale(.97)", opacity: 1, offset: .35 }, { transform: "translate(120px,-200px) scale(.4) rotate(8deg)", opacity: 0 }],
      { duration: 680, easing: "cubic-bezier(.6,0,.4,1)" }).onfinish = function () {
      done(); art.animate([{ transform: "scale(.96)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 400, easing: MX.ease });
    };
  });
})();
