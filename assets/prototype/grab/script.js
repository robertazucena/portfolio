(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const has = (el, q) => el.textContent.toLowerCase().includes(q);

  /* Light and dark, remembered between pages */
  const toggle = $('.gp-theme-toggle');
  if (toggle) toggle.addEventListener('click', () => {
    const root = document.documentElement;
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('gpTheme', root.dataset.theme); } catch (e) { /* private window */ }
  });

  /* Phone menu */
  const btn = $('.gp-appnav__menu-btn'), menu = $('#gpMobileMenu');
  if (btn && menu) {
    const set = on => { menu.classList.toggle('is-open', on); btn.setAttribute('aria-expanded', on); };
    btn.addEventListener('click', () => set(!menu.classList.contains('is-open')));
    document.addEventListener('click', e => { if (!menu.contains(e.target) && !btn.contains(e.target)) set(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('is-open')) { set(false); btn.focus(); } });
  }

  /* One window for profiles, tools and documents */
  const dialog = (() => {
    let d;
    return fill => {
      if (!d) {
        d = document.createElement('dialog');
        d.className = 'gp-dialog';
        d.setAttribute('aria-labelledby', 'gpDialogTitle');
        d.addEventListener('click', e => { if (e.target === d || e.target.closest('.gp-btn')) d.close(); });
        document.body.append(d);
      }
      d.innerHTML = '<div class="gp-dialog__body"><h2 id="gpDialogTitle"></h2><button class="gp-btn" type="button">Close</button></div>';
      fill(d, (tag, text, cls) => {
        const el = document.createElement(tag);
        el.textContent = text;
        if (cls) el.className = cls;
        $('.gp-btn', d).before(el);
        return el;
      });
      d.showModal();
      d.scrollTop = 0;
    };
  })();

  /* Home: the tools rail */
  const list = $('#gpCapabilities'), rail = $('#gpRail'), select = $('#gpRailSelect');
  if (list && rail && select) {
    const first = list.innerHTML;
    const show = name => {
      $$('.gp-tools__rail-item').forEach(b => { const on = b.textContent.trim() === name; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', on); });
      select.value = name;
      const t = $(`template[data-rail="${name}"]`);
      list.innerHTML = t ? t.innerHTML : first;
    };
    select.addEventListener('change', () => show(select.value));
    rail.addEventListener('click', e => { const b = e.target.closest('.gp-tools__rail-item'); if (b) show(b.textContent.trim()); });
    show(select.value);
  }

  /* Filter buttons: one is on at a time */
  const chips = (sel, done) => {
    const all = $$(sel);
    const pick = name => { all.forEach(c => { const on = c.textContent.trim() === name; c.classList.toggle('is-active', on); c.setAttribute('aria-pressed', on); }); done(name); };
    all.forEach(c => c.addEventListener('click', () => pick(c.textContent.trim())));
    return pick;
  };

  /* Tools */
  const toolInput = $('#gpToolSearchInput');
  if (toolInput) {
    let cat = 'All';
    const run = () => {
      const q = toolInput.value.trim().toLowerCase();
      let any = false;
      $$('.gp-tool-section').forEach(s => {
        const left = $$('.gp-tool-card', s).filter(c => { c.hidden = !((cat === 'All' || cat === s.dataset.category) && has(c, q)); return !c.hidden; });
        s.hidden = !left.length;
        any = any || !s.hidden;
      });
      $('#gpToolEmpty').classList.toggle('is-visible', !any);
    };
    chips('.gp-tool-chip', name => { cat = name; run(); });
    toolInput.addEventListener('input', run);
    $$('.gp-tool-card[href^="#"]').forEach(c => c.addEventListener('click', e => {
      e.preventDefault();
      c.focus(); // Safari does not focus a clicked link, so closing would lose the place
      dialog((d, add) => {
        $('h2', d).textContent = $('.gp-tool-card__title', c).textContent;
        add('p', $('.gp-tool-card__desc', c).textContent);
        add('p', 'This is a design prototype, so the tool itself is not connected.', 'gp-dialog__note');
      });
    }));
  }

  /* My Team */
  const people = $$('.gp-team-card'), teamInput = $('#gpTeamSearch');
  if (teamInput) {
    let dept = 'All';
    const wrote = { 'Linh Nguyen': 'GrabFood Partner Merchant SOP', 'Marcus Rivera': 'Corporate Expense Claim Reimbursement', 'Sarah Chen': 'Quarterly Townhall Slides Master Template', 'David Kim': 'Introduction to Grab Financial Services APIs' };
    /* The list and its portrait: one person is open at a time */
    const wide = matchMedia('(min-width:981px)');
    const clock = zone => new Intl.DateTimeFormat('en-GB', { timeZone: zone, hour: '2-digit', minute: '2-digit' }).format();
    const tick = () => people.forEach(p => {
      const t = $('.gp-team-card__time', p);
      t.textContent = `Local time in ${$('.gp-team-card__loc', p).textContent.split(', ')[1]}`;
      t.append(Object.assign(document.createElement('strong'), { textContent: clock(p.dataset.zone) }));
    });
    const open = p => people.forEach(o => { o.classList.toggle('is-on', o === p); $('h2 button', o).setAttribute('aria-current', o === p); });
    let rest;
    people.forEach(p => {
      const b = $('h2 button', p);
      b.addEventListener('click', () => {
        const y = b.getBoundingClientRect().top;
        open(p);
        if (!wide.matches) scrollBy({ top: b.getBoundingClientRect().top - y, behavior: 'instant' }); // the photo above closed, so keep this row under the finger
      });
      const row = $('.gp-team-card__body', p);
      row.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && wide.matches) rest = setTimeout(open, 70, p); }); // a mouse only passing over changes nothing
      row.addEventListener('pointerleave', () => clearTimeout(rest));
    });
    tick();
    setInterval(tick, 20000);
    const run = () => {
      const q = teamInput.value.trim().toLowerCase();
      const n = people.filter(p => { p.hidden = !((dept === 'All' || dept === p.dataset.dept) && has($('.gp-team-card__body', p), q)); return !p.hidden; }).length;
      if (n && !people.some(p => !p.hidden && p.classList.contains('is-on'))) open(people.find(p => !p.hidden));
      $('.gp-team-grid').hidden = !n;
      $('#gpTeamCount').textContent = n ? `Showing ${n} of 2,847` : 'Nobody matches. Try another name or choose All.';
    };
    const pick = chips('.gp-team-chip', name => { dept = name; run(); });
    teamInput.addEventListener('input', run);
    $$('[data-team]').forEach(b => b.addEventListener('click', () => {
      teamInput.value = '';
      pick(b.dataset.team);
      $('.gp-team-chips').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    }));
    people.forEach(p => $('.gp-text-btn', p).addEventListener('click', () => dialog((d, add) => {
      const name = $('.gp-team-card__name', p).textContent, city = $('.gp-team-card__loc', p).textContent.split(', ')[1];
      const img = new Image();
      img.src = $('img', p).src;
      img.alt = '';
      d.prepend(img);
      $('h2', d).textContent = name;
      add('p', $('.gp-team-card__role', p).textContent);
      const dl = add('dl', '');
      [['Team', p.dataset.dept], ['Office', city], ['Local time', clock(p.dataset.zone)], ['Wrote', wrote[name]]].forEach(([k, v]) => {
        if (!v) return;
        dl.append(Object.assign(document.createElement('dt'), { textContent: k }), Object.assign(document.createElement('dd'), { textContent: v }));
      });
    })));
  }

  /* Resources */
  const resInput = $('#gpResSearch'), kbInput = $('#gpKbSearch');
  if (resInput && kbInput) {
    let cat = 'All';
    const run = () => {
      const q = resInput.value.trim().toLowerCase(), k = kbInput.value.trim().toLowerCase();
      const fits = el => (cat === 'All' || cat === el.dataset.cat) && has(el, q);
      const cards = $$('.gp-res-card'), rows = $$('.gp-res-table tbody tr');
      cards.forEach(c => { c.hidden = !fits(c); });
      rows.forEach(r => { r.hidden = !(fits(r) && has(r, k)); });
      const shown = cards.filter(c => !c.hidden).length;
      $('.gp-res-featured-grid').classList.toggle('is-filtered', shown < cards.length);
      $('.gp-res-featured-grid').closest('.gp-res-section').hidden = !shown;
      const none = rows.every(r => r.hidden);
      $('#gpResEmpty').hidden = !none;
      $('.gp-res-table').hidden = none;
    };
    chips('.gp-res-chip', name => { cat = name; run(); });
    [resInput, kbInput].forEach(i => i.addEventListener('input', run));
  }

  /* Documents */
  $$('[data-doc]').forEach(b => b.addEventListener('click', () => dialog((d, add) => {
    $('h2', d).textContent = b.dataset.doc;
    add('p', 'This is a design prototype, so there is no file behind this document.', 'gp-dialog__note');
  })));

  /* Analytics: the shorter periods are daily averages of the quarter (92 days) */
  const note = $('#gpAzNote');
  if (note) {
    const spans = { 'Today': [1, 'one day'], 'This Week': [7, 'one week'], 'This Month': [92 / 3, 'one month'] };
    const money = v => v >= 1000 ? `$${(v / 1000).toFixed(2)}B` : `$${v.toFixed(1)}M`;
    chips('.gp-az-pill', name => {
      const s = spans[name];
      $$('[data-total]').forEach(el => {
        const v = el.dataset.total * (s ? s[0] / 92 : 1);
        el.textContent = el.dataset.unit === 'money' ? money(v) : `${v.toFixed(1)}M`;
      });
      note.textContent = s ? `Revenue and rides show the average for ${s[1]}, worked out from the Q3 2024 total.` : 'Totals for July to September 2024.';
    });
    $('.gp-az-export').addEventListener('click', () => {
      const csv = $$('.gp-az-table tr').map(r => $$('th,td', r).map(c => `"${c.textContent.trim().replace(/"/g, '""')}"`).join(',')).join('\r\n');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
      a.download = 'grab-regional-performance-q3-2024.csv';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
  }
})();
