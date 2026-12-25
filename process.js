/* "Brief to working product": an 18 second film of one project (Changi × Oracle Cloud). A wide cut, and a tall one for phones.
   The four steps under it follow the film, and a press on one jumps to that part. With motion turned off they sit under a still picture.
   The film is drawn by tools/film/film.html. */
(() => {
  const list = document.querySelector("#process .steps");
  if (!list) return;
  const still = matchMedia("(prefers-reduced-motion:reduce)").matches, phone = matchMedia("(max-width:760px)");
  const file = part => `assets/film/process-${phone.matches ? "tall" : "wide"}${part}`;
  const fig = document.createElement("figure"); fig.className = "pr-fig rv";
  fig.innerHTML = `<div class="pr-film">${still ? '<img alt="The finished Changi and Oracle prototype on a desktop computer">' : '<video muted playsinline preload="none" tabindex="-1" aria-label="Film: a cloud cost spreadsheet becomes a working product. The four steps are written below."></video>'}
      <a class="btn big pr-try" href="assets/prototype/changi/index.html" data-view="Changi × Oracle Cloud" target="_blank" rel="noopener">Try it yourself</a>
      ${still ? "" : '<button type="button" class="pr-play"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path/></svg></button>'}</div>
    <figcaption><span>${still ? "" : "18-second film. "}Illustration, using the project’s own price list</span><a href="work/changi-oracle-cloud/" data-case="changi-oracle-cloud">Changi × Oracle Cloud <span aria-hidden="true">→</span></a></figcaption>`;
  list.before(fig);
  const box = fig.firstChild, go = box.querySelector(".pr-try");
  if (still) { const img = box.querySelector("img"), pick = () => { img.src = file("-end.webp"); }; box.classList.add("end"); pick(); phone.addEventListener("change", pick); return; }

  const film = box.querySelector("video"), button = box.querySelector(".pr-play"), shape = button.querySelector("path");
  const TRY = 16; /* the last line has been read by now */
  const steps = [...list.children], START = () => [0, 4.3, 7.6, phone.matches ? 11.3 : 13, 18]; /* when each part begins, and the end */
  let near = false, seen = false, held = false; /* held: the visitor pressed pause */
  const paint = () => { const [name, d] = film.ended ? ["Play again", "M19 12a7 7 0 1 1-2.2-5.1L19 9M19 4.5V9h-4.5"] : film.paused ? ["Play the film", "M8 5.5v13l10.5-6.5z"] : ["Pause the film", "M8.5 6v12M15.5 6v12"];
    button.setAttribute("aria-label", name); shape.setAttribute("d", d); };
  const offer = () => { const on = film.currentTime >= TRY; box.classList.toggle("end", on); go.inert = !on; };
  /* the line over each step fills while its part plays */
  const follow = () => { const s = START(), t = film.currentTime; steps.forEach((li, i) => { li.classList.toggle("on", t >= s[i] && (t < s[i + 1] || i === 3)); li.style.setProperty("--p", Math.min(1, Math.max(0, (t - s[i]) / (s[i + 1] - s[i])))); }); if (!film.paused) requestAnimationFrame(follow); };
  const play = () => film.play().catch(paint); /* a phone saving power may refuse: the button then offers Play */
  const pick = () => { film.poster = file(".webp"); if (near) { film.src = file(".mp4"); film.preload = "auto"; if (seen && !held) play(); } offer(); };
  ["play", "pause", "ended", "emptied"].forEach(e => film.addEventListener(e, paint)); ["timeupdate", "seeked", "ended", "emptied"].forEach(e => film.addEventListener(e, offer));
  ["play", "seeked", "emptied"].forEach(e => film.addEventListener(e, follow));
  list.classList.add("pr-steps");
  steps.forEach((li, i) => { const h = li.querySelector("h3"), b = document.createElement("button"); b.type = "button"; b.textContent = h.textContent; h.replaceChildren(b);
    b.addEventListener("click", () => { held = false; near = true; if (!film.src) pick(); const jump = () => { film.currentTime = START()[i] + .02; play(); }; film.readyState ? jump() : film.addEventListener("loadedmetadata", jump, { once: true });
      const r = box.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) box.scrollIntoView({ behavior: "smooth", block: "center" }); }); });
  button.addEventListener("click", () => { held = !film.paused; held ? film.pause() : play(); });
  phone.addEventListener("change", pick);
  new IntersectionObserver(([x], o) => { if (x.isIntersecting) { o.disconnect(); near = true; pick(); } }, { rootMargin: "700px 0px" }).observe(box);
  new IntersectionObserver(([x]) => { seen = x.isIntersecting && x.intersectionRatio >= .4; if (!near || film.ended) return; seen ? held || play() : film.pause(); }, { threshold: [0, .4] }).observe(box);
  pick(); paint(); follow();
})();
