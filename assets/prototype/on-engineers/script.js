/* When framed (e.g. a portfolio preview whose frame is stretched to the full page height),
   size "screen-height" sections against a normal screen (16:10 desktop, 820x1180 / 1180x820 tablet, 390x844 phone) instead of the stretched frame. */
(function(){
  var framed = false; try { framed = window.self !== window.top; } catch (e) { framed = true; }
  function setVh(){
    var w = window.innerWidth, h = framed ? Math.min(window.innerHeight, w < 760 ? w * 844 / 390 : (w < 1100 ? w * 1180 / 820 : (w <= 1200 ? w * 820 / 1180 : w * 0.625))) : window.innerHeight;
    document.documentElement.style.setProperty('--vh', (h / 100) + 'px');
  }
  setVh(); window.addEventListener('resize', setVh);
})();
(function(){
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var seen = document.documentElement.classList.contains('seen');
  try { sessionStorage.setItem('oe_visited','1'); } catch(e){}

  /* ---------- preloader ---------- */
  var pl = document.getElementById('preloader');
  function finishPreload(){
    if(!pl) return;
    document.body.classList.add('pl-done');
    pl.style.transition = 'transform .75s var(--ease)';
    pl.style.transform = 'translateY(-100%)';
    /* start the sequence while the cover is still lifting, so items arrive as it clears */
    setTimeout(runEntrance, 520);
    setTimeout(function(){ pl.style.display='none'; }, 780);
  }
  if(pl){
    if(!reduced && !seen){ /* the loader shows once, on arrival */
      var count = pl.querySelector('.pl-count b');
      var bar = pl.querySelector('.pl-bar i');
      var n = 0;
      var t = setInterval(function(){
        n += Math.random()*20; /* fast, natural preloader speed */
        if(n >= 100){
          n = 100;
          clearInterval(t);
          setTimeout(finishPreload, 260);
        }
        if(count) count.textContent = Math.floor(n) + '%';
        if(bar) bar.style.width = n + '%';
      }, 110);
    } else {
      pl.style.display = 'none';
      document.body.classList.add('pl-done');
    }
  }

  /* ---------- hero / section entrance ---------- */
  /* every item in a page header joins the sequence, not just the h1 and lead */
  document.querySelectorAll('.pagehead .wrap > *').forEach(function(el){ el.classList.add('entrance'); });
  var entered = false;
  function runEntrance(){
    if(entered) return;
    entered = true;
    var seq = Array.prototype.slice.call(document.querySelectorAll('.entrance'));
    /* reveals already on screen follow the header one by one instead of appearing under the cover */
    document.querySelectorAll('.reveal, .reveal-scale').forEach(function(el){
      var r = el.getBoundingClientRect();
      if(!el.classList.contains('in') && r.top < window.innerHeight && r.bottom > 0){ seq.push(el); io.unobserve(el); }
    });
    seq.forEach(function(el, i){
      setTimeout(function(){ el.classList.add('in'); }, i*120);
    });
  }

  /* ---------- page wipe transition ---------- */
  var wipe = document.getElementById('pagewipe');
  if(wipe){
    if(sessionStorage.getItem('oe_wiping')){
      requestAnimationFrame(function(){
        requestAnimationFrame(function(){
          document.documentElement.classList.remove('wiping');
          wipe.classList.add('leave');
        });
      });
      sessionStorage.removeItem('oe_wiping');
    }
    document.querySelectorAll('a[href$=".html"], a[href*=".html#"]').forEach(function(a){
      var href = a.getAttribute('href');
      if(!href || href.indexOf('http') === 0 || a.target === '_blank') return;
      a.addEventListener('click', function(e){
        if(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; /* new tab still works */
        e.preventDefault();
        sessionStorage.setItem('oe_wiping','1');
        wipe.classList.remove('leave');
        wipe.classList.add('enter');
        setTimeout(function(){ window.location.href = href; }, reduced ? 0 : 420);
      });
    });
  }

  /* Back button: the page can return with the cover still down */
  window.addEventListener('pageshow', function(e){ if(e.persisted && wipe){ wipe.classList.remove('enter'); wipe.classList.add('leave'); sessionStorage.removeItem('oe_wiping'); } });

  /* ---------- mobile nav: hamburger + slide-in menu ---------- */
  var navburger = document.getElementById('navburger');
  var mobilemenu = document.getElementById('mobilemenu');
  if(navburger && mobilemenu){
    function closeMenu(){
      navburger.setAttribute('aria-expanded','false');
      mobilemenu.classList.remove('open');
      document.body.classList.remove('menu-open');
    }
    function toggleMenu(){
      var isOpen = mobilemenu.classList.toggle('open');
      navburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      document.body.classList.toggle('menu-open', isOpen);
    }
    navburger.addEventListener('click', toggleMenu);
    mobilemenu.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', closeMenu);
    });
    window.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeMenu(); });
  }

  /* ---------- nav scroll state ---------- */
  var navEl = document.querySelector('nav');
  var darkzone = document.getElementById('darkzone');
  function onScroll(){
    if(!navEl) return;
    if(window.scrollY > 12) navEl.classList.add('scrolled'); else navEl.classList.remove('scrolled');
    if(darkzone){
      var r = darkzone.getBoundingClientRect();
      if(r.bottom > 130) navEl.classList.add('on-dark'); else navEl.classList.remove('on-dark');
    }
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  /* ---------- hero content depth layer: main homepage hero only ---------- */
  var mainHero = document.querySelector('header.hero');
  var mainHeroContent = mainHero ? mainHero.querySelector('.hero-inner') : null;
  if(mainHero && mainHeroContent && !reduced){
    function updateHeroContent(){
      var rect = mainHero.getBoundingClientRect();
      if(rect.bottom < 0){ return; }
      var progress = Math.min(1, Math.max(0, -rect.top / rect.height));
      var shift = progress * 90;
      var fade = 1 - progress * 1.35;
      mainHeroContent.style.transform = 'translateY(' + shift.toFixed(1) + 'px)';
      mainHeroContent.style.opacity = Math.max(0, fade).toFixed(2);
    }
    window.addEventListener('scroll', updateHeroContent, {passive:true});
    updateHeroContent();
  }

  /* ---------- scroll reveals ---------- */
  var io = new IntersectionObserver(function(entries){
    /* before the entrance runs, on-screen reveals wait for the sequence */
    entries.forEach(function(en){ if(en.isIntersecting && entered){ en.target.classList.add('in'); io.unobserve(en.target); } });
  }, {threshold:0.16});
  document.querySelectorAll('.reveal, .reveal-scale').forEach(function(el){ io.observe(el); });
  if(!pl || pl.style.display === 'none'){ runEntrance(); }

  /* ---------- case filter (Case studies, and the grid on ASA services) ---------- */
  var chips = document.querySelectorAll('.chip-filter .cf');
  var cards = document.querySelectorAll('.case-grid .case-card, .proj-grid .proj-card');
  chips.forEach(function(chip){
    chip.addEventListener('click', function(){
      chips.forEach(function(c){ c.classList.toggle('active', c === chip); c.setAttribute('aria-pressed', c === chip); });
      var key = chip.getAttribute('data-filter');
      cards.forEach(function(card){ card.classList.toggle('hide', key !== 'all' && card.getAttribute('data-cat') !== key); });
    });
  });

  /* ---------- ASA video gallery: click a technique, swap the video ---------- */
  var vgList = document.getElementById('vgList');
  if(vgList){
    var vgVideo = document.getElementById('vgVideo');
    var vgSource = document.getElementById('vgSource');
    vgList.querySelectorAll('.vg-row').forEach(function(row){
      row.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); row.click(); } });
      row.addEventListener('click', function(){
        var src = row.getAttribute('data-video');
        if(!src || !vgVideo || !vgSource) return;
        vgList.querySelectorAll('.vg-row').forEach(function(r){ r.classList.toggle('active', r === row); r.setAttribute('aria-pressed', r === row); });
        if(vgSource.getAttribute('src') !== src){
          vgSource.setAttribute('src', src);
          vgVideo.load();
          vgVideo.play().catch(function(){});
        }
      });
    });
  }
})();

/* Photo fallback: if an image can't load (offline, blocked host), show a neutral placeholder instead of a broken icon */
(function () {
  var PH = "data:image/svg+xml;charset=utf-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="#EEF1F3"/><g fill="none" stroke="#B9C2C9" stroke-width="10" stroke-linejoin="round"><rect x="140" y="105" width="120" height="90" rx="12"/><path d="M150 185l35-38 28 26 20-18 27 30"/></g><circle cx="228" cy="132" r="9" fill="#B9C2C9"/></svg>');
  function swap(img) { if (img.dataset.ph) return; img.dataset.ph = "1"; img.src = PH; img.style.objectFit = "cover"; }
  document.addEventListener("error", function (e) { var t = e.target; if (t && t.tagName === "IMG") swap(t); }, true);
  function sweep() { Array.prototype.forEach.call(document.images, function (img) { if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) swap(img); }); }
  if (document.readyState === "complete") sweep(); else window.addEventListener("load", sweep);
})();
