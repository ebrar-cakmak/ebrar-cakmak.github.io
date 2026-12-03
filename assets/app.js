/* Site logic. Content lives in content.js; you shouldn't need to edit this file. */
(() => {
  'use strict';
  const S = window.SITE;
  const W = window.WORLD;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const isTodo = (v) => typeof v === 'string' && /^\s*TODO/i.test(v);
  const txt = (v) => (isTodo(v) ? `<span class="todo">${esc(v)}</span>` : esc(v));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ICON = {
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    doc: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/></svg>',
    left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    layers: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4l8 4.5-8 4.5-8-4.5z"/><path d="M4 12.5l8 4.5 8-4.5"/><path d="M4 16.5l8 4.5 8-4.5"/></svg>',
    mask: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="2"/><rect x="7" y="7" width="4" height="4"/><rect x="13" y="7" width="4" height="4"/><rect x="7" y="13" width="4" height="4"/><rect x="13" y="13" width="4" height="4"/></svg>',
    wave: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18V6M3 18h18"/><path d="M5 9c3 0 3 7 6 7s3-9 6-9 2 4 4 4"/></svg>',
    aperture: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5l3 6.5M20.5 12l-7 1M16.5 19.3L12 14M7.5 19.3l3-6.5M3.5 12l7-1M7.5 4.7L11 10"/></svg>'
  };

  /* ---------- starfield ---------- */
  function starfield() {
    const c = document.createElement('canvas');
    c.className = 'stars'; c.setAttribute('aria-hidden', 'true');
    document.body.prepend(c);
    const ctx = c.getContext('2d');
    let w = 0, h = 0, stars = [], raf = 0, last = 0;
    const COL = ['#FFFFFF', '#FFFFFF', '#FFFFFF', '#CFDCFF', '#FFD9B5'];
    function init() {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      c.width = w * d; c.height = h * d; c.style.width = w + 'px'; c.style.height = h + 'px';
      ctx.setTransform(d, 0, 0, d, 0, 0);
      const n = Math.round((w * h) / 4200);
      stars = Array.from({ length: n }, () => {
        const big = Math.random() < 0.06;
        return {
          x: Math.random() * w, y: Math.random() * h,
          r: big ? 0.9 + Math.random() * 0.8 : 0.25 + Math.random() * 0.65,
          a: big ? 0.75 + Math.random() * 0.25 : 0.2 + Math.random() * 0.55,
          tw: Math.random() < 0.25 ? 0.4 + Math.random() * 1.2 : 0,
          ph: Math.random() * 6.283,
          c: COL[(Math.random() * COL.length) | 0]
        };
      });
    }
    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        ctx.globalAlpha = s.tw ? s.a * (0.55 + 0.45 * Math.sin(s.ph + t * 0.001 * s.tw)) : s.a;
        ctx.fillStyle = s.c;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
      }
    }
    function loop(t) { if (t - last > 70) { draw(t); last = t; } raf = requestAnimationFrame(loop); }
    init();
    if (reduced) draw(0); else raf = requestAnimationFrame(loop);
    let lw = innerWidth, lh = innerHeight, rt = 0;
    addEventListener('resize', () => {
      clearTimeout(rt);
      rt = setTimeout(() => {
        // phones resize the viewport while scrolling; ignore small height changes
        if (innerWidth === lw && Math.abs(innerHeight - lh) < 140) return;
        lw = innerWidth; lh = innerHeight; init(); draw(performance.now());
      }, 150);
    });
    document.addEventListener('visibilitychange', () => {
      if (reduced) return;
      if (document.hidden) cancelAnimationFrame(raf); else raf = requestAnimationFrame(loop);
    });
  }

  /* ---------- shared data ---------- */
  const places = S.travel.places.map((p, i) => ({ ...p, i, photos: p.photos || [] }));
  const travelPhotos = places.flatMap((p) => p.photos.map((ph) => ({
    src: ph.src, title: p.city,
    sub: [p.tag, p.country, p.date, ph.caption].filter(Boolean).join(' · '),
    alt: ph.caption ? `${ph.caption}, ${p.city}` : `${p.city}, ${p.country}`, place: p.i
  })));
  const photoPlaces = places.filter((p) => p.photos.length);

  /* ---------- small builders ---------- */
  function cvButton(cls = 'btn') {
    const v = S.links.cv;
    if (!v) return '';
    if (isTodo(v)) return `<span class="${cls}" aria-disabled="true">${ICON.doc} CV <span class="todo">TODO</span></span>`;
    return `<a class="${cls}" href="${esc(v)}" target="_blank" rel="noopener">${ICON.doc} CV (PDF)</a>`;
  }
  function photoBtn(src, alt, data) {
    return `<button type="button" class="photo-btn" ${data} aria-label="Open photo: ${esc(alt)}"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></button>`;
  }
  function pageHead(n, title, lede, extra = '') {
    return `<header class="page-head"><p class="eyebrow">${n}</p><h1>${title}</h1>${lede ? `<p class="lede">${lede}</p>` : ''}${extra}</header>`;
  }
  function sectionTitle(h, aside = '') {
    return `<div class="section-title"><h2>${h}</h2>${aside ? `<span class="mono">${aside}</span>` : ''}</div>`;
  }
  const authors = (a) => esc(a).replace(esc(S.research.me), `<b>${esc(S.research.me)}</b>`);

  /* ---------- Home ---------- */
  function renderHome() {
    const [first, ...rest] = S.name.split(' ');
    const lifeLine = S.life.hobbies.slice(0, 4).map((h, i) => (i ? h.title.toLowerCase() : h.title));
    const cards = [
      ['research', '01', 'Research', 'What I build and measure, and why frequency matters.', S.research.photos[0]?.src],
      ['path', '02', 'Path', 'Research groups, degrees, teaching and awards.', S.research.photos[1]?.src],
      ['travel', '03', 'Travel', `${S.travel.countries.length} countries and counting, with photos from my camera.`, photoPlaces.find((p) => p.city === 'Trakai')?.photos[0].src || travelPhotos[0]?.src],
      ['life', '04', 'Life', lifeLine.join(', ') + '.', S.life.hobbies[0]?.photos[0]]
    ];
    const f = S.portrait.focus || [50, 46];
    return `<div class="wrap">
      <div class="hero">
        <div>
          <p class="eyebrow">${esc(S.eyebrow)}</p>
          <h1>${esc(first)} <em>${esc(rest.join(' '))}</em></h1>
          <p class="tagline">${esc(S.tagline)}</p>
          <p class="role">${esc(S.role)}</p>
          ${S.status ? `<p class="status"><span class="dot" aria-hidden="true"></span>${esc(S.status)}</p>` : ''}
          <div class="cta">
            <a class="btn primary" href="#/research">My research ${ICON.arrow}</a>
            ${cvButton()}
            <a class="btn" href="#contact">Get in touch</a>
          </div>
        </div>
        <figure class="portrait" data-palette="ironbow">
          <div class="portrait-row">
            <div class="portrait-frame">
              <img src="${esc(S.portrait.src)}" alt="${esc(S.portrait.alt)}">
              <span class="readout" aria-hidden="true">IR · SELF</span>
              <svg class="reticle" style="left:${f[0]}%;top:${f[1]}%" viewBox="0 0 54 54" aria-hidden="true"><path d="M2 14V2h12M40 2h12v12M52 40v12H40M14 52H2V40"/></svg>
            </div>
            <div class="tscale-wrap" aria-hidden="true"><span>hot</span><div class="tscale"></div><span>cold</span></div>
          </div>
          <figcaption><span class="mono">Self-portrait, in the infrared${S.coords ? `<span class="coords">${esc(S.coords)}</span>` : ''}</span>
            <span class="seg" role="group" aria-label="Color palette">
              <button type="button" data-pal="ironbow" aria-pressed="true">Ironbow</button>
              <button type="button" data-pal="whitehot" aria-pressed="false">White hot</button>
              ${S.portrait.visible ? '<button type="button" data-pal="visible" aria-pressed="false">Visible</button>' : ''}
            </span>
          </figcaption>
        </figure>
      </div>

      ${S.highlights?.length ? `<div class="glance">${S.highlights.map((x) => `<div><span class="mono">${esc(x.k)}</span><strong>${txt(x.v)}</strong></div>`).join('')}</div>` : ''}

      <div class="section" style="border-top:0">
        ${sectionTitle('Have a look around')}
        <div class="explore">
          ${cards.map(([route, n, t, line, img]) => `<a class="card-link" href="#/${route}">
            <div class="ph">${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : ''}</div>
            <div class="body"><span class="num">${n}</span><h3>${t} <span aria-hidden="true">→</span></h3><p>${esc(line)}</p></div>
          </a>`).join('')}
        </div>
      </div>

      ${S.now?.length ? `<div class="section now">
        <p class="eyebrow">Now</p>
        <ul>${S.now.map((n) => `<li>${txt(n)}</li>`).join('')}</ul>
      </div>` : ''}
    </div>`;
  }
  function afterHome(sec) {
    sec.addEventListener('click', (e) => {
      const b = e.target.closest('[data-pal]');
      if (!b) return;
      const fig = b.closest('.portrait');
      fig.dataset.palette = b.dataset.pal;
      const img = $('.portrait-frame img', fig);
      const vis = b.dataset.pal === 'visible';
      img.src = vis ? S.portrait.visible : S.portrait.src;
      img.alt = vis ? 'Photo of ' + S.name : S.portrait.alt;
      $('.readout', fig).textContent = vis ? 'VIS · SELF' : 'IR · SELF';
      $$('[data-pal]', fig).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    });
  }

  /* ---------- Research ---------- */
  const QWIP_SVG = `<svg class="qwip" viewBox="0 0 560 250" role="img" aria-label="Band diagram of a quantum well infrared photodetector under bias. An infrared photon lifts an electron from a bound state in a quantum well into the continuum, where it drifts with the field; the well then refills.">
    <path class="axis" d="M20 205 V34" stroke-width="1.4" fill="none"/><path class="axis" d="M15 42 L20 32 L25 42" stroke-width="1.4" fill="none"/>
    <text x="8" y="26">E</text>
    <path class="band" d="M30 60 L100 71.2 L100 159.2 L140 165.6 L140 77.6 L210 88.8 L210 176.8 L250 183.2 L250 95.2 L320 106.4 L320 194.4 L360 200.8 L360 112.8 L430 124 L430 212 L470 218.4 L470 130.4 L530 140" fill="none" stroke-width="2.2" stroke-linejoin="round"/>
    <path class="cont" d="M30 46 L530 126" stroke-width="1.4" stroke-dasharray="4 5" opacity=".75" fill="none"/>
    <g class="bound" stroke-width="1.8"><path d="M104 133.8 L136 139"/><path d="M214 151.4 L246 156.6"/><path d="M324 169 L356 174.2"/><path d="M434 186.6 L466 191.8"/></g>
    <g class="e"><circle cx="120" cy="136.4" r="5"/><circle cx="340" cy="171.6" r="5"/><circle cx="450" cy="189.2" r="5"/></g>
    <g transform="translate(230 150) rotate(50)">
      <g>
        <animateTransform attributeName="transform" type="translate" dur="4.5s" repeatCount="indefinite" values="-90 0;0 0;0 0" keyTimes="0;0.28;1"/>
        <animate attributeName="opacity" dur="4.5s" repeatCount="indefinite" values="0;1;1;0;0" keyTimes="0;0.06;0.24;0.3;1"/>
        <path class="photon" d="M-140 0 q7 -9 14 0 t14 0 t14 0 t14 0 t14 0 t14 0 t14 0 t14 0 t14 0" stroke-width="2" fill="none"/>
        <path class="photon" d="M-22 -6 L-12 0 L-22 6" stroke-width="2" fill="none" stroke-linejoin="round"/>
      </g>
    </g>
    <circle class="hot" r="6">
      <animateMotion dur="4.5s" repeatCount="indefinite" path="M230 154 L230 78 L530 126" keyPoints="0;0;0.2;1;1" keyTimes="0;0.28;0.42;0.9;1" calcMode="linear"/>
      <animate attributeName="opacity" dur="4.5s" repeatCount="indefinite" values="0;1;1;0;0" keyTimes="0;0.08;0.84;0.9;1"/>
    </circle>
    <text class="hv" x="104" y="54">hν</text>
    <text x="436" y="102">continuum</text>
    <text x="230" y="208" text-anchor="middle">quantum well</text>
    <text x="540" y="240" text-anchor="end">electrons drift with the field →</text>
  </svg>`;

  const xl = (l) => 20 + ((l - 1) / 13) * 520;
  const BAND_SVG = `<svg class="band-scale" viewBox="0 0 560 92" role="img" aria-label="Infrared wavelength scale from 1 to 14 micrometres. The mid-wave band, 3 to 5 micrometres, is highlighted.">
    <defs><linearGradient id="irg" x1="0" x2="1"><stop offset="0" stop-color="#5A1A6E"/><stop offset=".5" stop-color="#D2452A"/><stop offset="1" stop-color="#F6C152"/></linearGradient></defs>
    <rect class="trk" x="${xl(1)}" y="38" width="${xl(3) - xl(1) - 2}" height="16" rx="3"/>
    <rect x="${xl(3)}" y="34" width="${xl(5) - xl(3)}" height="24" rx="4" fill="url(#irg)"/>
    <rect class="trk" x="${xl(8)}" y="38" width="${xl(14) - xl(8)}" height="16" rx="3"/>
    <path class="tick" d="M${xl(5) + 4} 46 H${xl(8) - 4}" stroke-dasharray="2 4"/>
    <text x="${(xl(1) + xl(3)) / 2}" y="28" text-anchor="middle">SWIR</text>
    <text class="mw" x="${(xl(3) + xl(5)) / 2}" y="24" text-anchor="middle">MWIR</text>
    <text x="${(xl(8) + xl(14)) / 2}" y="28" text-anchor="middle">LWIR</text>
    ${[1, 3, 5, 8, 14].map((l) => `<path class="tick" d="M${xl(l)} 62 v5"/><text x="${xl(l)}" y="82" text-anchor="middle">${l}${l === 14 ? ' µm' : ''}</text>`).join('')}
  </svg>`;

  function pubList(items) {
    return `<ol class="pubs">${items.map((p) => `<li><span class="au">${authors(p.authors)}</span><span class="ti">${p.link && !isTodo(p.link) ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.title)} ↗</a>` : txt(p.title)}</span><span class="ve">${txt(p.venue)}</span></li>`).join('')}</ol>`;
  }
  function renderResearch() {
    const R = S.research, T = R.thesis;
    return `<div class="wrap">
      ${pageHead('01 — Research', 'Research', esc(R.lede), R.interests?.length ? `<ul class="interests" aria-label="Research interests">${R.interests.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : '')}
      <div class="research-top">
        <figure class="figure-card">${QWIP_SVG}<figcaption>How a QWIP sees: a photon frees an electron from a well, the field sweeps it out, the well refills. How fast it refills sets how fast the detector can respond.</figcaption></figure>
        <div class="stack">
          <figure class="figure-card">${BAND_SVG}</figure>
          ${R.facts?.length ? `<dl class="facts">${R.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${txt(v)}</dd></div>`).join('')}</dl>` : ''}
        </div>
      </div>

      <div class="section" style="margin-top:40px">
        ${sectionTitle('Thesis', esc(T.meta))}
        <div class="thesis">
          <div class="meta"><p>${esc(T.advisor)}</p></div>
          <div class="text">
            <h3>${txt(T.title)}</h3>
            ${T.paragraphs.map((p) => `<p>${txt(p)}</p>`).join('')}
          </div>
        </div>
      </div>

      ${R.cleanroom ? `<div class="section">
        ${sectionTitle('In the cleanroom')}
        <div class="cleanroom">
          <figure>${photoBtn(R.cleanroom.photo.src, R.cleanroom.photo.caption, 'data-lb="clean"')}<figcaption class="mono">${esc(R.cleanroom.photo.caption)}</figcaption></figure>
          <div>
            <h3>${esc(R.cleanroom.title)}</h3>
            ${R.cleanroom.text.map((t) => `<p>${txt(t)}</p>`).join('')}
            ${R.cleanroom.skills?.length ? `<ul class="chips">${R.cleanroom.skills.map((k) => `<li>${esc(k)}</li>`).join('')}</ul>` : ''}
          </div>
        </div>
      </div>` : ''}

      <div class="section">
        ${sectionTitle('From wafer to image')}
        <div class="steps">
          ${R.process.map((s, i) => `<div class="step"><span class="n">0${i + 1}</span><div class="ico">${ICON[s.icon] || ''}</div><h4>${esc(s.k)}</h4><p>${txt(s.d)}</p></div>`).join('')}
        </div>
      </div>

      ${R.photos.length ? `<div class="section"><div class="photo-pair">
        ${R.photos.map((p, i) => `<figure>${photoBtn(p.src, p.caption || 'Lab photo', `data-lb="research" data-i="${i}"`)}<figcaption class="mono">${txt(p.caption)}</figcaption></figure>`).join('')}
      </div></div>` : ''}

      <div class="section">
        ${sectionTitle('Research outputs')}
        <div class="outputs">
          <div><h3>Conference talks</h3>${pubList(R.talks || [])}</div>
          <div><h3>Journal manuscripts</h3>${pubList(R.manuscripts || [])}</div>
          <div><h3>Thesis</h3>${pubList([{ authors: R.me, title: T.title, venue: `${T.meta.replace(' · ', ', ')}. ${T.advisor}.` }])}</div>
        </div>
      </div>

      ${R.ahead ? `<div class="section ahead">
        <p class="eyebrow">Looking ahead</p>
        <p class="ahead-text">${txt(R.ahead)}</p>
      </div>` : ''}
    </div>`;
  }
  function afterResearch(sec) {
    const svg = $('svg.qwip', sec);
    if (reduced && svg.pauseAnimations) { svg.pauseAnimations(); svg.setCurrentTime(2.4); }
    const list = S.research.photos.map((p) => ({ src: p.src, title: p.caption || '', sub: 'Research', alt: p.caption }));
    sec.addEventListener('click', (e) => {
      const b = e.target.closest('[data-lb="research"]');
      if (b) openLB(list, +b.dataset.i);
      const c = e.target.closest('[data-lb="clean"]');
      if (c) openLB([{ src: S.research.cleanroom.photo.src, title: S.research.cleanroom.photo.caption, sub: 'Research', alt: S.research.cleanroom.photo.caption }], 0);
    });
  }

  /* ---------- Path ---------- */
  const FILTERS = [['all', 'All'], ['Research', 'Research'], ['Education', 'Education'], ['Teaching', 'Teaching']];
  const group = (tag) => (['Talk', 'Next', 'Graduation'].includes(tag) ? 'Milestones' : tag);
  function renderPath() {
    return `<div class="wrap">
      ${pageHead('02 — Path', 'Path', 'From my first year at METU to the cleanroom, and what comes next.', cvButton('btn primary') ? `<div class="cta" style="margin-top:24px">${cvButton('btn primary')}</div>` : '')}
      <div class="section">
        <div class="filters" role="group" aria-label="Filter the timeline">
          ${FILTERS.map(([id, label], i) => `<button type="button" data-filter="${id}" aria-pressed="${i === 0}">${label}</button>`).join('')}
        </div>
        <ol class="timeline">
          ${S.path.map((e) => `<li data-tag="${esc(e.tag)}" data-group="${esc(group(e.tag))}">
            <span class="when">${esc(e.when)}</span>
            <span class="rail" aria-hidden="true"><i></i></span>
            <div class="entry">
              ${e.tag ? `<span class="tag">${esc(e.tag)}</span>` : ''}
              <h3>${txt(e.what)}</h3>
              ${e.where ? `<p class="where">${txt(e.where)}</p>` : ''}
              ${e.note ? `<p class="note">${txt(e.note)}</p>` : ''}
            </div>
          </li>`).join('')}
        </ol>
      </div>
      ${S.coursework?.length ? `<div class="section">
        ${sectionTitle('Selected coursework', 'All with AA')}
        <div class="coursework">${S.coursework.map((g) => `<div><h4>${esc(g.level)}</h4><ul>${g.items.map(([c, n]) => `<li><code>${esc(c)}</code><span>${esc(n)}</span></li>`).join('')}</ul></div>`).join('')}</div>
      </div>` : ''}
      ${S.teaching?.length ? `<div class="section">
        ${sectionTitle('Teaching', 'Teaching Assistant · METU EEE · since Jan 2025')}
        <ul class="courses">${S.teaching.map(([c, n]) => `<li><code>${esc(c)}</code><span>${esc(n)}</span></li>`).join('')}</ul>
      </div>` : ''}
      <div class="section duo">
        <div>${sectionTitle('Honors')}<ul class="list">${(S.honors || []).map((h) => `<li><span class="y">${esc(h.year)}</span><div><strong>${esc(h.title)}</strong><span>${txt(h.note)}</span></div></li>`).join('')}</ul></div>
        <div>${sectionTitle('Projects')}<ul class="list">${(S.projects || []).map((h) => `<li><span class="y">${esc(h.year)}</span><div><strong>${esc(h.title)}</strong><span>${txt(h.note)}</span></div></li>`).join('')}</ul></div>
      </div>
      <div class="section">
        ${sectionTitle('Toolbox')}
        <div class="toolbox">
          ${S.toolbox.map((g) => `<div><h4>${esc(g.group)}</h4><ul class="chips">${g.items.map((i) => `<li>${txt(i)}</li>`).join('')}</ul></div>`).join('')}
        </div>
      </div>
    </div>`;
  }
  function afterPath(sec) {
    const items = $$('.timeline li', sec);
    const mark = () => {
      const vis = items.filter((li) => !li.hidden);
      items.forEach((li) => li.classList.remove('first', 'last'));
      vis[0]?.classList.add('first'); vis[vis.length - 1]?.classList.add('last');
    };
    mark();
    sec.addEventListener('click', (e) => {
      const b = e.target.closest('[data-filter]');
      if (!b) return;
      $$('[data-filter]', sec).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const f = b.dataset.filter;
      items.forEach((li) => { li.hidden = f !== 'all' && li.dataset.group !== f; });
      mark();
    });
  }

  /* ---------- Travel ---------- */
  function renderTravel() {
    const regions = S.travel.regions;
    return `<div class="wrap">
      ${pageHead('03 — Travel', 'From my camera', 'Tap a pin to open a place, or zoom into a region.', `
        <div class="stats"><div><strong>${S.travel.countries.length}</strong><span>countries and counting</span></div>${S.travel.sidequest ? `<p class="sidequest">${txt(S.travel.sidequest)}</p>` : ''}</div>`)}
      <div class="atlas">
        <div class="atlas-map">
          <div class="atlas-tools" role="group" aria-label="Zoom to region">
            ${regions.map((r, i) => `<button type="button" data-region="${esc(r.id)}" aria-pressed="${i === 0}">${esc(r.label)}</button>`).join('')}
          </div>
          <svg class="map" viewBox="0 0 ${W.w} ${W.h}" preserveAspectRatio="xMidYMid meet" role="group" aria-label="Map of countries I have visited, with pins for places I photographed"></svg>
          <div class="legend" aria-hidden="true"><span><i></i>visited</span><span><i class="p"></i>photos</span><span><i class="h"></i>home</span></div>
        </div>
        <aside class="atlas-panel" aria-live="polite"></aside>
      </div>
      <div class="section" style="margin-top:56px">
        ${sectionTitle('Postcards')}
        <div class="postcards">
          ${travelPhotos.map((p, i) => `<figure class="postcard">${photoBtn(p.src, p.alt, `data-pc="${i}"`)}<figcaption><b>${esc(p.title)}</b><span>${esc(places[p.place].country)}</span></figcaption></figure>`).join('')}
        </div>
      </div>
    </div>`;
  }

  // Natural Earth I, matching the projection the map paths were built with.
  function proj(lon, lat) {
    const l = (lon * Math.PI) / 180, p = (lat * Math.PI) / 180, p2 = p * p, p4 = p2 * p2;
    const X = l * (0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4)));
    const Y = p * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4)));
    return [W.tx + W.k * X, W.ty - W.k * Y];
  }

  let mapApi = null;
  function afterTravel(sec) {
    const svg = $('svg.map', sec);
    const panel = $('.atlas-panel', sec);
    const visited = new Set(S.travel.countries);
    const known = new Set(W.countries.map((c) => c.n));
    S.travel.countries.forEach((n) => { if (!known.has(n)) console.warn('[map] No country called "' + n + '" on the map. Check the spelling in content.js.'); });

    const pinPts = places.map((p) => proj(p.lon, p.lat));
    svg.innerHTML = `<g class="lands">${W.countries.map((c) => `<path class="land${visited.has(c.n) ? ' v' : ''}" d="${c.d}"><title>${esc(c.n)}${visited.has(c.n) ? ' · visited' : ''}</title></path>`).join('')}</g>
      <g class="pins">${places.map((p, i) => `<g class="pin${p.home ? ' home' : ''}${p.photos.length ? '' : ' empty'}" data-i="${i}" tabindex="0" role="button" aria-label="${esc(p.city)}, ${esc(p.country)}${p.photos.length ? `, ${p.photos.length} photo${p.photos.length > 1 ? 's' : ''}` : ''}">
        <circle class="hit" cx="${pinPts[i][0]}" cy="${pinPts[i][1]}"/><circle class="glow" cx="${pinPts[i][0]}" cy="${pinPts[i][1]}"/><circle class="ring" cx="${pinPts[i][0]}" cy="${pinPts[i][1]}"/><circle class="dot" cx="${pinPts[i][0]}" cy="${pinPts[i][1]}"/></g>`).join('')}</g>
      <text class="pin-label" visibility="hidden"></text>`;
    const label = $('.pin-label', svg);

    let vb = [0, 0, W.w, W.h], region = S.travel.regions[0].id, sel = -1, raf = 0;
    const aspect = () => { const r = svg.getBoundingClientRect(); return r.width > 0 && r.height > 0 ? r.width / r.height : 1000 / 560; };
    function fit(x0, y0, x1, y1, pad) {
      let w = x1 - x0, h = y1 - y0; const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      w *= 1 + pad * 2; h *= 1 + pad * 2;
      const a = aspect();
      if (w / h > a) h = w / a; else w = h * a;
      return [cx - w / 2, cy - h / 2, w, h];
    }
    function boxVB([l0, b0, l1, b1], pad = 0.03) {
      const pts = [];
      for (let k = 0; k <= 10; k++) {
        const l = l0 + ((l1 - l0) * k) / 10, b = b0 + ((b1 - b0) * k) / 10;
        pts.push(proj(l, b0), proj(l, b1), proj(l0, b), proj(l1, b));
      }
      const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]);
      return fit(Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys), pad);
    }
    function regionVB(id) {
      const r = S.travel.regions.find((q) => q.id === id);
      return r && r.box ? boxVB(r.box) : fit(0, 0, W.w, W.h, 0);
    }
    function sizePins() {
      const u = vb[2] / (svg.getBoundingClientRect().width || 1000);
      $$('.pin', svg).forEach((g) => {
        const home = g.classList.contains('home');
        $('.dot', g).setAttribute('r', (home ? 6 : 5) * u);
        $('.glow', g).setAttribute('r', 10 * u);
        $('.ring', g).setAttribute('r', 11 * u);
        $('.hit', g).setAttribute('r', 15 * u);
      });
      if (sel >= 0) {
        label.setAttribute('font-size', 12.5 * u);
        label.setAttribute('stroke-width', 4 * u);
        label.setAttribute('x', pinPts[sel][0] + 14 * u);
        label.setAttribute('y', pinPts[sel][1] + 4.5 * u);
      }
    }
    function setVB(v) { vb = v; svg.setAttribute('viewBox', v.map((n) => n.toFixed(2)).join(' ')); sizePins(); }
    function zoomTo(target) {
      cancelAnimationFrame(raf);
      if (reduced) return setVB(target);
      const from = vb.slice(), t0 = performance.now(), D = 800;
      const step = (now) => {
        let t = Math.min(1, (now - t0) / D);
        t = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        setVB(from.map((f, k) => f + (target[k] - f) * t));
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }
    function setRegion(id, animate = true) {
      region = id;
      $$('[data-region]', sec).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.region === id)));
      const t = regionVB(id);
      animate ? zoomTo(t) : setVB(t);
    }

    function overview() {
      const byCountry = {};
      places.forEach((p) => { (byCountry[p.country] ||= []).push(p); });
      const names = [...S.travel.countries].sort((a, b) => a.localeCompare(b));
      return `<p class="kicker">Everywhere so far</p>
        <h3>${S.travel.countries.length} countries</h3>
        <p class="hintline">Tap a pin, or pick a place below.</p>
        <ul class="clist">${names.map((n) => `<li><span class="cn">${esc(n)}</span>${byCountry[n] ? `<span class="cities">${byCountry[n].map((p) => `<button type="button" class="linkish" data-place="${p.i}">${esc(p.city)}</button>`).join('')}</span>` : ''}</li>`).join('')}</ul>`;
    }
    function placeView(p, k) {
      const ph = p.photos, cur = ph[k];
      return `${ph.length ? `<figure class="place-photo">${photoBtn(cur.src, cur.caption || p.city, `data-open="${k}"`)}</figure>
        ${ph.length > 1 ? `<div class="thumbs" role="group" aria-label="Photos of ${esc(p.city)}">${ph.map((q, j) => `<button type="button" data-k="${j}" aria-current="${j === k}" aria-label="Photo ${j + 1} of ${ph.length}"><img src="${esc(q.src)}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}` : ''}
        <p class="kicker">${p.tag ? `${esc(p.tag)} · ` : ''}${esc(p.country)}${p.date ? ` · ${txt(p.date)}` : ''}</p>
        <h3>${esc(p.city)}</h3>
        ${cur && cur.caption ? `<p class="place-cap">${txt(cur.caption)}</p>` : ''}
        ${!ph.length ? `<p class="place-cap">${txt(p.note || 'No photos here yet.')}</p>` : ''}
        <div class="place-nav">
          <button type="button" class="icon-btn" data-step="-1" aria-label="Previous place">${ICON.left}</button>
          <button type="button" class="linkish" data-all>All places</button>
          <button type="button" class="icon-btn" data-step="1" aria-label="Next place">${ICON.right}</button>
        </div>`;
    }
    function select(i, opts = {}) {
      sel = i;
      $$('.pin', svg).forEach((g) => g.classList.toggle('sel', +g.dataset.i === i));
      if (i < 0) { label.setAttribute('visibility', 'hidden'); panel.innerHTML = overview(); return; }
      const p = places[i];
      label.textContent = p.city;
      label.setAttribute('visibility', 'visible');
      const g = $(`.pin[data-i="${i}"]`, svg); g.parentNode.appendChild(g);
      sizePins();
      panel.innerHTML = placeView(p, 0);
      if (opts.scroll && matchMedia('(max-width: 1020px)').matches) panel.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
    }

    svg.addEventListener('click', (e) => {
      const g = e.target.closest('.pin');
      if (g) select(+g.dataset.i, { scroll: true });
    });
    svg.addEventListener('keydown', (e) => {
      const g = e.target.closest('.pin');
      if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); select(+g.dataset.i, { scroll: true }); }
    });
    sec.addEventListener('click', (e) => {
      const t = e.target.closest('button');
      if (!t) return;
      if (t.dataset.region) return setRegion(t.dataset.region);
      if (t.dataset.place) return select(+t.dataset.place, { scroll: true });
      if ('all' in t.dataset) return select(-1);
      if (t.dataset.step) { const n = places.length; return select((sel + +t.dataset.step + n) % n); }
      if (t.dataset.k) {
        const k = +t.dataset.k;
        panel.innerHTML = placeView(places[sel], k);
        $(`[data-k="${k}"]`, panel)?.focus();
        return;
      }
      if (t.dataset.open) {
        const start = travelPhotos.findIndex((q) => q.place === sel);
        return openLB(travelPhotos, start + +t.dataset.open);
      }
      if (t.dataset.pc) return openLB(travelPhotos, +t.dataset.pc);
    });

    select(-1);
    setRegion(region, false);
    mapApi = { refresh: () => setRegion(region, false) };
    let rt = 0;
    addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (!sec.hidden) setRegion(region, false); }, 120); });
  }

  /* ---------- Life ---------- */
  function renderLife() {
    const L = S.life;
    return `<div class="wrap">
      ${pageHead('04 — Life', 'Life', esc(L.lede))}
      <div class="hobbies">
        ${L.hobbies.map((h, hi) => {
          const ph = h.photos.slice(0, 3);
          return `<figure class="hobby">
            ${ph.length ? `<div class="shots n${ph.length}">${ph.map((src, j) => photoBtn(src, h.title, `data-hobby="${hi}" data-j="${j}"`)).join('')}</div>` : ''}
            <figcaption><h3>${esc(h.title)}</h3><p>${txt(h.line)}</p></figcaption>
          </figure>`;
        }).join('')}
      </div>
      ${L.special ? `<figure class="special">
        ${photoBtn(L.special.src, L.special.caption, 'data-special')}
        <figcaption><p class="eyebrow">${esc(L.special.title)}</p><p class="special-cap">${txt(L.special.caption)}</p></figcaption>
      </figure>` : ''}
      ${L.quote ? `<figure class="quote"><blockquote>${esc(L.quote.text)}</blockquote><figcaption><span class="mono">${esc(L.quote.by)}</span><span>${txt(L.quote.note)}</span></figcaption></figure>` : ''}
      <div class="also"><p>${txt(L.also || 'Most of my photos live on the travel map.')}</p><a class="btn" href="#/travel">Open the travel map ${ICON.arrow}</a></div>
    </div>`;
  }
  function afterLife(sec) {
    sec.addEventListener('click', (e) => {
      if (e.target.closest('[data-special]')) {
        const sp = S.life.special;
        return openLB([{ src: sp.src, title: sp.title, sub: sp.caption, alt: sp.caption }], 0);
      }
      const b = e.target.closest('[data-hobby]');
      if (!b) return;
      const h = S.life.hobbies[+b.dataset.hobby];
      openLB(h.photos.map((src) => ({ src, title: h.title, sub: h.line, alt: h.title })), +b.dataset.j);
    });
  }

  /* ---------- Footer ---------- */
  function renderFooter() {
    const L = S.links;
    const row = (k, v, href, extra = '') => (v ? `<li><span class="k">${k}</span><span class="val">${isTodo(v) ? `<span class="todo">${esc(v)}</span>` : `<a href="${esc(href)}"${/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ''}>${esc(v)}</a>${extra}`}</span></li>` : '');
    const short = (u) => String(u).replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
    $('#contact').innerHTML = `<div class="spectrum" aria-hidden="true"></div>
      <div class="wrap foot">
        <div>${S.portrait.avatar ? `<img class="avatar" src="${esc(S.portrait.avatar)}" alt="Photo of ${esc(S.name)}" loading="lazy">` : ''}<h2>Say hello.</h2><p>I'm applying to PhD programs and would be glad to hear from groups working on semiconductor and quantum devices, optoelectronics and III–V materials.</p></div>
        <ul class="foot-links">
          ${row('Email', L.email, 'mailto:' + L.email, ' <button type="button" class="copy" data-copy>Copy</button>')}
          ${row('CV', L.cv && !isTodo(L.cv) ? 'Download PDF' : L.cv, L.cv)}
          ${row('LinkedIn', L.linkedin && !isTodo(L.linkedin) ? short(L.linkedin) : L.linkedin, L.linkedin)}
          ${row('Scholar', L.scholar && !isTodo(L.scholar) ? 'Google Scholar' : L.scholar, L.scholar)}
          ${row('GitHub', L.github && !isTodo(L.github) ? short(L.github) : L.github, L.github)}
          <li><span class="k">Based in</span><span class="val">METU, Ankara</span></li>
        </ul>
      </div>
      <div class="wrap fine"><span>© ${new Date().getFullYear()} ${esc(S.name)}</span><a href="#/">Back to top ↑</a></div>`;
    $('#contact').addEventListener('click', async (e) => {
      const b = e.target.closest('[data-copy]');
      if (!b) return;
      try { await navigator.clipboard.writeText(L.email); b.textContent = 'Copied'; } catch { b.textContent = 'Copy failed'; }
      setTimeout(() => { b.textContent = 'Copy'; }, 1800);
    });
  }

  /* ---------- Lightbox ---------- */
  const lb = $('#lightbox');
  let lbList = [], lbI = 0;
  function showLB() {
    const it = lbList[lbI];
    const img = $('.lb-img', lb);
    img.src = it.src; img.alt = it.alt || it.title || '';
    $('.lb-title', lb).textContent = it.title || '';
    $('.lb-sub', lb).textContent = it.sub || '';
    const many = lbList.length > 1;
    $('.lb-count', lb).textContent = many ? `${lbI + 1} / ${lbList.length}` : '';
    $('.lb-prev', lb).hidden = $('.lb-next', lb).hidden = !many;
  }
  function openLB(list, i) {
    if (!list.length) return;
    lbList = list; lbI = Math.max(0, Math.min(i, list.length - 1));
    showLB();
    if (!lb.open) lb.showModal();
  }
  const stepLB = (d) => { lbI = (lbI + d + lbList.length) % lbList.length; showLB(); };
  $('.lb-prev', lb).addEventListener('click', () => stepLB(-1));
  $('.lb-next', lb).addEventListener('click', () => stepLB(1));
  $('.lb-close', lb).addEventListener('click', () => lb.close());
  lb.addEventListener('click', (e) => { if (e.target === lb || e.target.classList.contains('lb-inner')) lb.close(); });
  lb.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') stepLB(-1); if (e.key === 'ArrowRight') stepLB(1); });
  let tx0 = null;
  lb.addEventListener('touchstart', (e) => { tx0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (tx0 === null) return;
    const dx = e.changedTouches[0].clientX - tx0; tx0 = null;
    if (Math.abs(dx) > 50 && lbList.length > 1) stepLB(dx < 0 ? 1 : -1);
  });

  /* ---------- Router ---------- */
  const PAGES = {
    home: [renderHome, afterHome, S.name],
    research: [renderResearch, afterResearch, 'Research'],
    path: [renderPath, afterPath, 'Path'],
    travel: [renderTravel, afterTravel, 'Travel'],
    life: [renderLife, afterLife, 'Life']
  };
  const done = {};
  let first = true;
  function route() {
    const h = location.hash;
    if (h && !h.startsWith('#/')) return; // a normal in-page link, e.g. #contact
    let name = h.replace(/^#\/?/, '').split(/[/?]/)[0] || 'home';
    if (!PAGES[name]) name = 'home';
    $$('[data-page]').forEach((sec) => { sec.hidden = sec.dataset.page !== name; });
    const sec = $(`[data-page="${name}"]`);
    if (!done[name]) {
      sec.innerHTML = PAGES[name][0]();
      PAGES[name][1]?.(sec);
      done[name] = true;
    } else if (name === 'travel' && mapApi) {
      mapApi.refresh();
    }
    $$('.tabs a').forEach((a) => (a.dataset.route === name ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
    document.title = name === 'home' ? S.name : `${PAGES[name][2]} · ${S.name}`;
    if (!first) { scrollTo(0, 0); $('#main').focus({ preventScroll: true }); }
    first = false;
  }

  starfield();
  renderFooter();
  addEventListener('hashchange', route);
  route();
})();
