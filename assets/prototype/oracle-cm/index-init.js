/* Gallery: the card for this time of year first, then every moment, titled and filterable. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  /* The card in season, January to December. Festivals that move between months stay in the grid. */
  var SEASON = [13, 14, 24, 9, 9, 27, 27, 27, 21, 21, 26, 26][new Date().getMonth()];
  var FIRST = 10; /* cards shown beside the featured one: three full rows */
  var grid = $("moments-grid"), search = $("mx-search"), sort = $("mx-sort"), more = $("mx-more");
  var drafts = store.get("drafts", {}), nDrafts = MOMENTS.filter(function (m) { return drafts[m.id]; }).length;
  var state = { cat: "all", q: "", sort: "popular", all: false };

  $("mx-tabs").innerHTML = [["all", "All"]].concat(Object.entries(CATS), nDrafts ? [["drafts", "Your drafts"]] : []).map(function (c) {
    return '<button type="button" class="mx-tab" data-cat="' + c[0] + '">' + esc(c[1]) + '<span class="mx-tab-n" aria-hidden="true"></span></button>';
  }).join("");
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".mx-tab"));

  function type(m) { return m.video ? "Video" : "E-card"; }
  function matches(m, cat) {
    var q = state.q.toLowerCase();
    return (cat === "all" || (cat === "drafts" ? drafts[m.id] : m.cat === cat)) &&
      (!q || (m.title + " " + CATS[m.cat] + " " + m.message + " " + type(m)).toLowerCase().indexOf(q) > -1);
  }
  function card(m) {
    var note = drafts[m.id] ? "Draft for " + (drafts[m.id].name || "someone") : type(m);
    return '<a class="mx-gcard" href="moment.html?id=' + m.id + '"><div class="mx-art"><img src="' + m.img + '" alt="" loading="lazy" />' +
      (m.video ? '<span class="mx-play">' + ICONS.playCircle + "Video</span>" : "") + '</div><div class="mx-meta"><p class="mx-title">' +
      esc(m.title) + '</p><p class="mx-type">' + esc(note) + "</p></div></a>";
  }
  function feature(m) {
    return '<a class="mx-gcard mx-feat" href="moment.html?id=' + m.id + '"><div class="mx-art"><img src="' + m.img + '" alt="" /></div>' +
      '<div class="mx-feat-body"><div><h2>' + esc(m.title) + "</h2><p>In season now. Your team sent it " + m.sent + " times this month.</p></div>" +
      '<span class="mx-link">Personalize this moment<span class="mx-btn-ic">' + ICONS.arrowLeft + "</span></span></div></a>";
  }
  function render() {
    var list = MOMENTS.filter(function (m) { return matches(m, state.cat); });
    list.sort(function (a, b) { return state.sort === "az" ? a.title.localeCompare(b.title) : b.sent - a.sent; });
    tabs.forEach(function (t) {
      var on = t.dataset.cat === state.cat;
      t.classList.toggle("is-on", on); t.setAttribute("aria-pressed", String(on));
      t.querySelector(".mx-tab-n").textContent = MOMENTS.filter(function (m) { return matches(m, t.dataset.cat); }).length;
    });
    var short = state.cat === "all" && !state.q && state.sort === "popular" && !state.all;
    grid.innerHTML = short
      ? feature(getMomentById(SEASON)) + list.filter(function (m) { return m.id !== SEASON; }).slice(0, FIRST).map(card).join("")
      : list.map(card).join("");
    more.hidden = !short;
    $("mx-count").textContent = list.length === 1 ? "1 moment" : list.length + " moments";
    $("mx-empty").hidden = list.length > 0;
    $("mx-empty-q").textContent = state.q ? "“" + state.q + "”" : "this filter";
  }

  /* a new set of cards settles in, so the change is seen */
  function settle() { if (!MX.reduced) grid.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 280, easing: MX.ease }); }
  tabs.forEach(function (t) { t.addEventListener("click", function () { state.cat = t.dataset.cat; render(); settle(); }); });
  search.addEventListener("input", function () { state.q = search.value.trim(); render(); });
  sort.addEventListener("change", function () { state.sort = sort.value; render(); settle(); });
  $("mx-clear").addEventListener("click", function () {
    search.value = state.q = ""; state.cat = "all"; sort.value = state.sort = "popular"; render(); search.focus();
  });
  more.addEventListener("click", function () {
    state.all = true; render();
    grid.children[FIRST + 1].focus({ preventScroll: true });
  });
  more.textContent = "Show all " + MOMENTS.length + " moments";
  $("mx-browse").textContent = "Browse all " + MOMENTS.length + " moments";
  $("new-moment-cta").href = "moment.html?id=" + SEASON;
  $("mx-browse").addEventListener("click", function (e) {
    e.preventDefault();
    $("gallery").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
  var h = new Date().getHours();
  $("mx-hello").textContent = (h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening") + ", " + PROFILE.name.split(" ")[0];
  render();
})();
