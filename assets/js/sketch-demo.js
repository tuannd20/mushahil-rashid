/* Animated hero demo: cycles through facial-feature categories and
   redraws each part with a pencil-stroke effect. */
(function () {
  var svg = document.getElementById('sketch');
  if (!svg) return;

  var INK = '#26231f';
  var H = 'fill="url(#hatch)"';

  // Each category: label, thumbnail viewBox, variants (SVG markup in a 200x240 space)
  var PARTS = [
    {
      key: 'hair', label: 'Hair', box: '28 8 144 100',
      variants: [
        { name: 'Crew cut', svg: '<path ' + H + ' d="M46 92C44 50 70 24 100 24c32 0 58 24 54 68-4-22-14-36-26-40-16-6-40-6-56 0-12 6-22 18-26 40z"/>' },
        { name: 'Side part', svg: '<path ' + H + ' d="M44 98C36 46 70 14 108 18c38 4 58 38 48 80-4-24-10-38-22-44-14 10-42 8-64-4-12 10-20 24-26 48z"/><path d="M70 50c20-10 50-14 70-4M86 30c-10 6-16 12-20 20"/>' },
        { name: 'Curly', svg: '<path ' + H + ' d="M44 96C30 80 34 50 52 40c4-20 28-30 48-24 20-8 46 4 50 24 18 10 22 40 6 56-6-20-16-34-32-38-16-6-34-6-48 0-16 4-26 18-32 38z"/><path d="M56 42c6-6 14-6 18 0M84 28c6-6 14-6 18 0M116 30c6-6 14-6 18 2M136 50c6-2 12 2 12 8M50 60c-6 0-8 8-4 12"/>' },
        { name: 'Long', svg: '<path ' + H + ' d="M44 100C36 40 70 18 100 18c34 0 66 26 56 82 4 40 8 70 14 96-10-6-14-16-16-28-2-38-2-68-4-88-14-20-40-28-50-34-12 10-36 16-50 34-2 30-2 60-4 88-2 12-6 22-16 28 6-26 10-56 14-96z"/>' }
      ]
    },
    {
      key: 'brows', label: 'Brows', box: '50 76 100 32',
      variants: [
        { name: 'Soft', svg: '<path d="M62 92c8-6 20-6 28-2M110 90c8-4 20-4 28 2"/>' },
        { name: 'Bold', svg: '<path stroke-width="4.2" d="M60 92l30-3M110 89l30 3"/>' },
        { name: 'Arched', svg: '<path stroke-width="2.6" d="M60 95c8-11 22-11 30-3M110 92c8-8 22-8 30 3"/>' },
        { name: 'Angled', svg: '<path stroke-width="3.2" d="M60 90l22-4 8 6M140 90l-22-4-8 6"/>' }
      ]
    },
    {
      key: 'eyes', label: 'Eyes', box: '52 90 96 30',
      variants: [
        { name: 'Almond', svg: '<path d="M64 104c6-6 18-6 24 0-6 5-18 5-24 0zM112 104c6-6 18-6 24 0-6 5-18 5-24 0z"/><circle cx="76" cy="104" r="3" fill="' + INK + '"/><circle cx="124" cy="104" r="3" fill="' + INK + '"/>' },
        { name: 'Round', svg: '<ellipse cx="76" cy="105" rx="10" ry="6"/><ellipse cx="124" cy="105" rx="10" ry="6"/><path d="M64 100c8-7 18-7 24 0M112 100c6-7 16-7 24 0"/><circle cx="76" cy="105" r="3.4" fill="' + INK + '"/><circle cx="124" cy="105" r="3.4" fill="' + INK + '"/>' },
        { name: 'Narrow', svg: '<path d="M64 105c8-4 18-4 24 0M112 105c6-4 16-4 24 0M66 107c6 2 14 2 20 0M114 107c6 2 14 2 20 0"/><circle cx="76" cy="105" r="2.2" fill="' + INK + '"/><circle cx="124" cy="105" r="2.2" fill="' + INK + '"/>' },
        { name: 'Hooded', svg: '<path d="M62 101c8-6 20-6 28 1M110 102c8-7 20-7 28-1M65 105c6-4 16-4 22 0-6 4-16 4-22 0zM113 105c6-4 16-4 22 0-6 4-16 4-22 0z"/><circle cx="76" cy="105" r="2.8" fill="' + INK + '"/><circle cx="124" cy="105" r="2.8" fill="' + INK + '"/>' }
      ]
    },
    {
      key: 'nose', label: 'Nose', box: '70 104 60 48',
      variants: [
        { name: 'Straight', svg: '<path d="M100 110v26M88 140c4-4 8 2 12 2s8-6 12-2"/>' },
        { name: 'Pointed', svg: '<path d="M98 110c-2 12-6 22-8 28 4 6 16 6 20 0"/><path d="M94 140c2 1 4 1 5 0"/>' },
        { name: 'Wide', svg: '<path d="M96 112c-2 12-6 20-10 26 4 8 10 4 14 6 4-2 10 2 14-6-4-6-8-14-10-26"/>' },
        { name: 'Button', svg: '<path d="M100 118v14M92 140c2-6 6-6 8-2 2-4 6-4 8 2-4 4-12 4-16 0z"/>' }
      ]
    },
    {
      key: 'beard', label: 'Beard', box: '36 126 128 86',
      variants: [
        { name: 'None', svg: '' },
        { name: 'Full', svg: '<path ' + H + ' d="M46 120c4 40 24 76 54 84 30-8 50-44 54-84-8 20-18 30-30 32-8-6-40-6-48 0-12-2-22-12-30-32z"/>' },
        { name: 'Moustache', svg: '<path ' + H + ' d="M80 152c8-6 16-4 20 0 4-4 12-6 20 0-8 4-16 2-20 0-4 2-12 4-20 0z"/>' },
        { name: 'Goatee', svg: '<path ' + H + ' d="M86 172c2 16 26 16 28 0-6 4-22 4-28 0z"/><path ' + H + ' d="M82 153c8-5 14-3 18 0 4-3 10-5 18 0-6 3-14 2-18 1-4 1-12 2-18-1z"/>' }
      ]
    },
    {
      key: 'mouth', label: 'Lips', box: '66 146 68 32',
      variants: [
        { name: 'Neutral', svg: '<path d="M82 161c10 5 26 5 36 0M86 167c8 3 20 3 28 0"/>' },
        { name: 'Smile', svg: '<path d="M80 158c10 12 30 12 40 0M86 161c8 3 20 3 28 0"/>' },
        { name: 'Full', svg: '<path d="M82 160c8-6 14-4 18-2 4-2 10-4 18 2-8 8-28 8-36 0zM82 160h36"/>' },
        { name: 'Thin', svg: '<path d="M84 162c10-2 22-2 32 0M88 166c8 2 16 2 24 0"/>' }
      ]
    },
    {
      key: 'glasses', label: 'Glasses', box: '40 86 120 36',
      variants: [
        { name: 'None', svg: '' },
        { name: 'Round', svg: '<circle cx="76" cy="104" r="15"/><circle cx="124" cy="104" r="15"/><path d="M91 102c6-4 12-4 18 0M61 102l-15-2M139 102l15-2"/>' },
        { name: 'Square', svg: '<rect x="60" y="93" width="32" height="22" rx="4"/><rect x="108" y="93" width="32" height="22" rx="4"/><path d="M92 101c6-3 10-3 16 0M60 100l-14-2M140 100l14-2"/>' },
        { name: 'Aviator', svg: '<path d="M60 96h32c0 14-6 20-16 20s-16-8-16-20zM108 96h32c0 12-6 20-16 20s-16-6-16-20zM92 98h16M60 98l-14-2M140 98l14-2"/>' }
      ]
    }
  ];

  var BASE = '<path d="M100 30C58 30 42 64 44 104c2 46 26 92 56 96 30-4 54-50 56-96 2-40-14-74-56-74z"/>' +
             '<path d="M45 108c-11-4-13 22 2 28M155 108c11-4 13 22-2 28M76 186l-2 36M124 186l2 36M74 222c-24 4-44 10-54 18M126 222c24 4 44 10 54 18"/>';

  var state = {};
  PARTS.forEach(function (p) { state[p.key] = 0; });
  state.hair = 1; state.beard = 0; state.glasses = 0;

  var NS = 'http://www.w3.org/2000/svg';
  var groups = {};
  PARTS.forEach(function (p) { groups[p.key] = svg.querySelector('[data-part="' + p.key + '"]'); });
  svg.querySelector('[data-part="base"]').innerHTML = BASE;

  var chipsEl = document.getElementById('demoChips');
  var thumbsEl = document.getElementById('demoThumbs');
  var labelEl = document.getElementById('demoLabel');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function prepDraw(g) {
    g.querySelectorAll('path,circle,ellipse,rect').forEach(function (el) {
      el.setAttribute('pathLength', '1');
    });
  }

  function render(key, animate) {
    var p = PARTS.filter(function (x) { return x.key === key; })[0];
    var g = groups[key];
    g.innerHTML = p.variants[state[key]].svg;
    prepDraw(g);
    g.classList.remove('draw');
    if (animate) { void g.getBoundingClientRect(); g.classList.add('draw'); }
  }

  PARTS.forEach(function (p) { render(p.key, false); });

  // Chips
  PARTS.forEach(function (p, i) {
    var c = document.createElement('span');
    c.className = 'chip';
    c.textContent = p.label;
    c.dataset.i = i;
    chipsEl.appendChild(c);
  });

  function buildThumbs(p) {
    thumbsEl.innerHTML = '';
    p.variants.forEach(function (v, i) {
      var t = document.createElement('div');
      t.className = 'thumb' + (i === state[p.key] ? ' active' : '');
      t.innerHTML = v.svg
        ? '<svg viewBox="' + p.box + '" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><g opacity=".18">' + BASE + '</g>' + v.svg + '</svg>'
        : '<span class="thumb-none">∅</span>';
      thumbsEl.appendChild(t);
    });
  }

  function setCategory(idx) {
    chipsEl.querySelectorAll('.chip').forEach(function (c, i) { c.classList.toggle('active', i === idx); });
    var active = chipsEl.children[idx];
    chipsEl.scrollTo({ left: active.offsetLeft - chipsEl.clientWidth / 2 + active.clientWidth / 2, behavior: reduce ? 'auto' : 'smooth' });
    buildThumbs(PARTS[idx]);
  }

  function pick(p) {
    var next = (state[p.key] + 1 + Math.floor(Math.random() * (p.variants.length - 1))) % p.variants.length;
    state[p.key] = next;
    var t = thumbsEl.children[next];
    thumbsEl.querySelectorAll('.thumb').forEach(function (el) { el.classList.remove('active', 'tap'); });
    t.classList.add('active', 'tap');
    labelEl.textContent = p.label + ' · ' + p.variants[next].name;
    render(p.key, true);
  }

  var cat = 0;
  setCategory(0);
  labelEl.textContent = PARTS[0].label + ' · ' + PARTS[0].variants[state.hair].name;
  if (reduce) return;

  var timer = null;
  var phase = 0; // 0 = show category, 1 = pick variant
  function tick() {
    if (phase === 0) {
      setCategory(cat);
      phase = 1;
      timer = setTimeout(tick, 900);
    } else {
      pick(PARTS[cat]);
      cat = (cat + 1) % PARTS.length;
      phase = 0;
      timer = setTimeout(tick, 1700);
    }
  }

  // Run only while the demo is visible
  var running = false;
  function start() { if (!running) { running = true; timer = setTimeout(tick, 800); } }
  function stop() { running = false; clearTimeout(timer); }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries[0].isIntersecting ? start() : stop();
    }, { threshold: 0.2 }).observe(svg);
  } else {
    start();
  }
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
})();
