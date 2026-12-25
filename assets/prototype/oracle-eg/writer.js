/* A small rule-based writer: reads the brief, picks an email type and tone, fills approved copy.
   shortcut: rules, not a model. Swap write() for the real API call when there is one. */
(function () {
  "use strict";
  var cap = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };

  var EXAMPLES = [
    ["Thank you", "A warm thank-you to OCI customers celebrating our Q3 win, with a link to the full customer story"],
    ["Invitation", "Invite partners in Singapore to our cloud day on 12 November, with a link to the agenda"],
    ["Maintenance", "A formal notice to database admins about the November maintenance window, with a button to the schedule"],
    ["Offer", "An upbeat offer for startups: three months of credits on a new region"]
  ];

  /* ---------- Read the brief ---------- */
  var MONTH = "(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*", DAY = "(?:mon|tues|wednes|thurs|fri|satur|sun)day";
  var TONES = [["formal", /\b(formal|professional|serious|official)\b/i], ["upbeat", /\b(upbeat|fun|cheerful|excited|playful|lively)\b/i], ["warm", /\b(warm|friendly|kind|personal|heartfelt)\b/i], ["clear", /\b(clear|short|simple|plain|brief|concise)\b/i]];
  var KINDS = [["invite", /\b(invite|invitation|join us|rsvp)\b/i], ["thanks", /\b(thank[- ]you|thanks|thank)\b/i], ["welcome", /\b(welcome|onboarding)\b/i], ["offer", /\b(offer|discount|promo(?:tion)?|credits?|sale)\b/i], ["reminder", /\b(reminder|remind)\b/i], ["notice", /\b(notice|maintenance|outage|downtime)\b/i], ["news", /\b(launch|announcement|announce|release|newsletter|news|update|introducing)\b/i]];

  function parse(text) {
    var s = {}, rest = text.replace(/zero[- ]downtime/gi, "zero_downtime").replace(/zero_downtime/g, "zero-xxxxxxxx");
    function put(k, m, g) {
      if (!m || !m[g]) return false;
      var len = m[g].replace(/[\s,.;:]+$/, "").length, at = m.index + m[0].lastIndexOf(m[g]), raw = text.slice(at, at + len);
      if (!raw) return false;
      s[k] = { text: raw, start: at, end: at + raw.length };
      return true;
    }
    function hide(k) { if (s[k]) rest = rest.slice(0, s[k].start) + " ".repeat(s[k].end - s[k].start) + rest.slice(s[k].end); }
    if (put("link", /\b(?:a|the)\s+((?:link|button)\s+to\s+[^,.;]+)/i.exec(rest), 1)) hide("link");
    var when = new RegExp("\\b(on|by|before|until|from)\\s+((?:" + DAY + ",?\\s+)?\\d{1,2}\\s+" + MONTH + "|" + MONTH + "\\s+\\d{1,2}|" + DAY + ")\\b", "i").exec(rest);
    if (put("date", when, 2)) s.date.on = when[1].toLowerCase();
    TONES.some(function (t) { if (put("tone", t[1].exec(rest), 1)) { s.tone.is = t[0]; return true; } });
    KINDS.some(function (t) { if (put("kind", t[1].exec(rest), 1)) { s.kind.is = t[0]; return true; } });
    var stop = "(?=\\s+(?:about|celebrating|with|on|by|who|to|for|that|before|after|announcing|introducing|explaining|from|and)\\b|[,.:;]|\\s{2}|$)";
    put("who", new RegExp("\\b(?:invite|welcome|thank|tell|remind)\\s+(?!email|message|note|you\\b)(.+?)" + stop, "i").exec(rest), 1) ||
      put("who", new RegExp("\\b(?:to|for)\\s+((?!(?:renew|say|tell|ask|share|explain|let|join|book|register|celebrate|announce|thank|remind|come|sign|pay|update|try|use)\\b)\\S.*?)" + stop, "i").exec(rest), 1);
    var why = s.kind && /invite|welcome/.test(s.kind.is) ? new RegExp("\\b(?:invit\\w*|welcome)\\s.*?\\bto\\s+(.+?)(?=\\s+(?:on|with|at|for)\\b|[,.:;]|\\s{2}|$)", "i").exec(rest) : null;
    if (s.kind && s.kind.is === "reminder") why = /\breminde?r?\b.*?\s((?:to|about)\s+\S.*?)(?=\s+(?:by|before|on|with)\b|[,.:;]|\s{2}|$)/i.exec(rest);
    if (s.kind && s.kind.is === "thanks") why = /\bfor\s+((?:a|an|the|our|their|this|last|helping|joining)\s+\S.*?)(?=\s+(?:with|on|before)\b|[,.:;]|\s{2}|$)/i.exec(rest);
    put("why", why, 1) ||
      put("why", /\b(?:celebrating|about|announc(?:e|ing)|introduc(?:e|ing)|launch(?:ing)?|explain(?:ing)?)\s+(.+?)(?=\s+(?:with|to|before|on|for)\b|[,.;]|\s{2}|$)/i.exec(rest), 1) ||
      put("why", /:\s*([^.;]+)/.exec(rest), 1);
    if (s.why && s.who && s.who.start >= s.why.start && s.who.start < s.why.end) delete s.who;
    return s;
  }

  /* ---------- Write the email ---------- */
  var COPY = {
    thanks: { name: "thank-you", why: "this quarter", img: "win", alt: "A team working together on laptops", cta: "Read the full story", open: 41.2, click: 12.8,
      subject: function (w) { return "Thank you for " + w; },
      h: { warm: "We couldn’t have done it without you.", clear: "Thank you.", formal: "Thank you for your partnership.", upbeat: "You made this happen." },
      b: { warm: "{Why} belongs to you as much as it does to us. You trusted us with real work, told us when we got it wrong, and stayed to see it through.", clear: "Thank you for {why}. It happened because your team and ours worked on the same problem.", formal: "On behalf of the Oracle Cloud team, thank you for your part in {why}. Your partnership made the result possible.", upbeat: "{Why} happened, and you are a big part of why. Take a minute to enjoy it, then tell us what you want to build next." } },
    invite: { name: "invitation", why: "our next cloud day", img: "exec", alt: "A presenter speaking to a small group", cta: "See the details", open: 38.6, click: 15.1,
      subject: function (w) { return "You’re invited to " + w; },
      h: { warm: "We’d love to see you there.", clear: "You’re invited.", formal: "An invitation from Oracle Cloud.", upbeat: "We’re saving you a seat." },
      b: { warm: "We’re putting together {why}{on}, and we’d like you in the room. Come for the demos, and stay to ask our engineers the hard questions.", clear: "Join us for {why}{on}. There will be short talks, live demos and time for questions.", formal: "We would be pleased to welcome you to {why}{on}. The programme includes short talks, live demonstrations and time with our engineers.", upbeat: "{Why} is happening{on}! Live demos, short talks and engineers who love a hard question. Bring yours." } },
    welcome: { name: "welcome", why: "Oracle Cloud", img: "welcome", alt: "Shoes on a welcome mat", cta: "Book your kick-off", open: 46.3, click: 18.4,
      subject: function (w) { return "Welcome to " + w; },
      h: { warm: "It’s good to have you with us.", clear: "You’re set up.", formal: "Welcome.", upbeat: "You’re in. Let’s build something." },
      b: { warm: "Your account for {why} is ready. Take your time, look around, and book a call when you want a person to walk you through it.", clear: "Your account for {why} is ready. Start with the console guide, then book a 30-minute kick-off.", formal: "Your account for {why} has been created. We invite you to book a kick-off session with your customer success lead.", upbeat: "Your account for {why} is ready to go. Start a first project today and we’ll help you get it live." } },
    offer: { name: "offer", why: "credits on your next region", img: "promo", alt: "A colourful summer pool scene", cta: "Claim the offer", open: 33.9, click: 11.7,
      subject: function (w) { return cap(w); },
      h: { warm: "Something to help you grow.", clear: "An offer for your team.", formal: "An offer for your organisation.", upbeat: "More room to build." },
      b: { warm: "We’d like to make your next step easier, so here it is: {why}. Claim it from your console{by} and it goes straight to your account.", clear: "The offer: {why}. Claim it from your console{by}.", formal: "We are pleased to offer your organisation {why}. The offer can be claimed from your console{by}.", upbeat: "Here’s the good part: {why}. Claim it from your console{by} and get building." } },
    notice: { name: "notice", why: "scheduled maintenance", img: "cloud", alt: "City lights seen from orbit at night", cta: "See the schedule", open: 52.4, click: 21.6,
      subject: function (w) { return cap(w) + ": what to expect"; },
      h: { warm: "A heads-up, so nothing surprises you.", clear: "What to expect.", formal: "Advance notice.", upbeat: "A quick heads-up." },
      b: { warm: "We want you to hear about {why} early{on}. Your data stays where it is, and our team is around if you need anything.", clear: "This is about {why}{on}. Check the schedule for your region and plan around it.", formal: "Please be advised of {why}{on}. We recommend that you review the schedule for your region and plan accordingly.", upbeat: "{Why} is coming up{on}. Have a look at the schedule, plan around it, and carry on." } },
    reminder: { name: "reminder", why: "about your account", img: "launch", alt: "Two engineers looking at a screen", cta: "Do it now", open: 44.7, click: 19.2,
      subject: function (w) { return "A reminder " + w; },
      h: { warm: "A small reminder.", clear: "A reminder.", formal: "A reminder from Oracle Cloud.", upbeat: "Don’t let this one slip." },
      b: { warm: "We know your week is full, so here is a short reminder {why}{on}. If it’s already done, thank you, and ignore this email.", clear: "This is a reminder {why}{on}. If you have already done it, you can ignore this email.", formal: "This is a reminder {why}{on}. If you have already taken care of this, no further action is needed.", upbeat: "Quick one: this is your reminder {why}{on}. Two minutes now, and it’s off your list." } },
    news: { name: "announcement", why: "what’s new on Oracle Cloud", img: "cloud", alt: "City lights seen from orbit at night", cta: "See the details", open: 36.8, click: 13.5,
      subject: function (w) { return cap(w); },
      h: { warm: "Some news, from us to you.", clear: "Here is the news.", formal: "An update from Oracle Cloud.", upbeat: "It’s here." },
      b: { warm: "We wanted you to hear about {why}{on} from us first. Have a look, and tell us what you think.", clear: "This email is about {why}{on}. The details are one click away.", formal: "We are writing to share {why}{on}. The full details are available through the link below.", upbeat: "We’ve been looking forward to telling you about {why}{on}. Go and have a look." } }
  };
  var PEOPLE = [[/customer|account|client/i, "2,418 people"], [/partner/i, "312 people"], [/admin|dba|engineer|developer/i, "864 people"], [/startup|founder/i, "540 people"]];

  function button(link, fallback) {
    if (!link) return fallback;
    var t = link.text.replace(/^(link|button)\s+to\s+/i, "");
    if (/^(register|book|rsvp|join|apply|sign)/i.test(t)) return cap(t);
    return (/agenda|schedule|details|programme|program|dates/i.test(t) ? "See " : /story|guide|notes|article|post|report/i.test(t) ? "Read " : "Open ") + t;
  }

  function write(text, opt) {
    var p = parse(text), kind = p.kind ? p.kind.is : "news", c = COPY[kind];
    var tone = opt.tone || (p.tone ? p.tone.is : "warm"), why = p.why ? p.why.text : c.why, on = p.date ? " " + p.date.on + " " + p.date.text : "", by = p.date ? " by " + p.date.text : "";
    var fill = function (t) { return c.b[t].replace(/\{(\w+)\}/g, function (_, k) { return { Why: cap(why), why: why, on: on, by: by }[k]; }); };
    var who = p.who ? cap(p.who.text.replace(/^(all|our|the)\s+/i, "")) : "All customers", size = PEOPLE.filter(function (x) { return x[0].test(who); })[0];
    var bye = { warm: "Thank you for being here.", clear: "Reply to this email with any questions.", formal: "We look forward to continuing our work together.", upbeat: "Talk soon." }[tone];
    var hello = function (t) { return opt.data ? { warm: "Dear Priya,", clear: "Hello Priya,", formal: "Dear Priya Raman,", upbeat: "Hi Priya," }[t] : t === "formal" ? "Dear colleague," : "Hello,"; };
    return { p: p, kind: kind, tone: tone, toneFrom: opt.tone ? "picked" : p.tone ? "brief" : "default", name: c.name, img: "images/" + (kind === "thanks" ? "win-wide" : c.img) + ".jpg", alt: c.alt,
      to: who, size: opt.data && size ? size[1] : "", subject: c.subject(why), h: c.h[tone], g: hello(tone), b: fill(tone), c: bye, cta: button(p.link, c.cta),
      open: (c.open + (tone === "formal" ? -1.4 : tone === "clear" ? 0.6 : 0)).toFixed(1), click: (c.click + (opt.data ? 0 : -2.1)).toFixed(1),
      formal: { h: c.h.formal, g: hello("formal"), b: fill("formal") }, short: fill(tone).match(/^.*?[.!?](?=\s|$)/)[0] };
  }

  /* what the editor needs, so the email you just made is the one you go on to edit */
  function toTemplate(m) {
    return { title: cap(m.name) + " Email", campaign: m.subject.length > 40 ? cap(m.name) : m.subject, category: m.kind === "news" ? "Newsletter" : m.kind === "offer" || m.kind === "invite" ? "Marketing" : "Customer Success",
      img: m.img, alt: m.alt, to: m.to, subject: m.subject, h: m.h, g: m.g, b: m.b, c: m.c, cta: m.cta, open: m.open, click: m.click, formal: m.formal, short: m.short,
      link: { path: "cloud/" + m.kind, img: m.img, title: m.subject, excerpt: "The page this button opens. Add the real address before you send." } };
  }

  window.OEGWriter = { examples: EXAMPLES, write: write, template: toTemplate };
})();
