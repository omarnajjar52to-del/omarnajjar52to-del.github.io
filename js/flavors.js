/* FORNO v4 — flavour takeover, horizontal lineup, cheese pull, pizza builder, word list.
   GSAP 3.13 (timelines, SplitText, ScrollTrigger). */
(() => {
  'use strict';
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const MENU = window.FORNO_MENU, APP = window.FORNO_APP;
  const lang = () => document.documentElement.lang === 'en' ? 'en' : 'ar';
  const rand = (a, b) => a + Math.random() * (b - a);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = () => innerWidth <= 760;
  const fine = matchMedia('(pointer: fine)').matches;
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
  // Emil Kowalski's curves: strong ease-out for entrances, strong ease-in-out for on-screen movement
  CustomEase.create('out', '0.23,1,0.32,1');
  CustomEase.create('inOut', '0.77,0,0.175,1');
  CustomEase.create('drawer', '0.32,0.72,0,1');
  const TOP = key => `assets/${MENU[key].image}-top.webp`;
  const money = n => APP ? APP.money(n) : n;

  /* ---------------- copy ---------------- */
  const TX = {
    ar: { h1: 'بيتزا فورنو على نار الحطب', finish: 'أكمل طلبك', navFlavors: 'النكهات', navBuild: 'اصنع بيتزتك', details: 'التفاصيل', add: 'أضف', prev: 'السابق', next: 'التالي',
      hz1: 'أربع بيتزا.', hz2: 'ولا لقمة', hz3: 'مملّة.', hzHint: 'مرّر لتكتشفها',
      craveKicker: 'التجربة', craveAr: 'هكذا تبدو الرغبة.', craveP: 'قطعة تنسحب، وجبنة تمتد ولا تريد أن تنقطع. هذه اللحظة التي نخبز من أجلها.', slowmo: 'شاهد بالتصوير البطيء',
      buildKicker: 'اصنع بيتزتك', buildAr: 'عجينتك. قواعدك.', yourPizza: 'بيتزتك', wordsTitle: 'اختر مزاجك',
      size: 'الحجم', sauce: 'الصلصة', cheese: 'الجبن', tops: 'الإضافات', addMine: 'أضف بيتزتي إلى السلة',
      customName: 'بيتزا على ذوقك', added: 'أُضيفت' },
    en: { h1: 'FORNO wood-fired pizza', finish: 'Complete your order', navFlavors: 'Flavours', navBuild: 'Build yours', details: 'Details', add: 'Add', prev: 'Previous', next: 'Next',
      hz1: 'Four pizzas.', hz2: 'Zero boring', hz3: 'bites.', hzHint: 'Scroll to meet them',
      craveKicker: 'The experience', craveAr: '', craveP: 'A slice pulls away and the cheese refuses to let go. This is the moment we bake for.', slowmo: 'Watch in slow motion',
      buildKicker: 'Build your pizza', buildAr: '', yourPizza: 'Your pizza', wordsTitle: 'Pick your mood',
      size: 'Size', sauce: 'Sauce', cheese: 'Cheese', tops: 'Toppings', addMine: 'Add my pizza to cart',
      customName: 'Your own pizza', added: 'Added' }
  };
  const t = k => TX[lang()][k];

  /* ---------------- flavours ---------------- */
  const FL = [
    { key: 'margherita', word: 'MARGHERITA', en2: 'Classic Margherita', mood: 'Classic', moodAr: 'كلاسيكية', bg: '#C8102E', fword: '#F7EBDC', ink: '#FFF6EA', shade: '#860A1D', acc: '#FFD27A',
      kicker: { ar: 'الأصل الإيطالي', en: 'THE ITALIAN ORIGINAL' }, ings: ['basil', 'tomato', 'mozz', 'basil', 'cherry', 'mozz', 'basil', 'tomato'] },
    { key: 'pepperoni', word: 'INFERNO', en2: 'Pepperoni Inferno', mood: 'Spicy', moodAr: 'حارّة', bg: '#3A120C', fword: '#EBCBA3', ink: '#FBEBDD', shade: '#1A0604', acc: '#FF6A3D',
      kicker: { ar: 'ارفع الحرارة', en: 'TURN UP THE HEAT' }, ings: ['pepperoni', 'chili', 'chili', 'pepperoni', 'basil', 'chili', 'pepperoni', 'chili'] },
    { key: 'fourcheese', word: 'CHEESY', en2: 'Four Cheese Fantasy', mood: 'Extra cheesy', moodAr: 'جبنة مضاعفة', bg: '#794115', fword: '#FFE6A3', ink: '#FFF5E2', shade: '#4E2A08', acc: '#C8102E',
      kicker: { ar: 'صُنعت لتذوب', en: 'MADE TO MELT' }, ings: ['cheese', 'mozz', 'cheese', 'cheese', 'mozz', 'cheese', 'mozz', 'cheese'] },
    { key: 'chicken', word: 'FRESH', en2: 'Chicken Pesto', mood: 'Fresh', moodAr: 'طازجة', bg: '#1E5236', fword: '#CFE8C2', ink: '#F1F8EC', shade: '#0C2818', acc: '#F2C94C',
      kicker: { ar: 'الطزاجة في كل قطعة', en: 'FRESHNESS IN EVERY SLICE' }, ings: ['basil', 'cherry', 'chicken', 'basil', 'chicken', 'cherry', 'basil', 'chicken'] }
  ];
  const AUTO = 6.5; // seconds per flavour
  const ING_SPOTS = [[10, 30, 1.2], [86, 26, 1], [6, 62, .9], [92, 60, 1.3], [24, 14, .7], [74, 12, .8], [18, 88, 1.1], [82, 86, .9]];

  const root = $('#flavors'), wordEl = $('#flv-word'), spin = $('#flv-spin'), pizzaImg = $('#flv-pizza'), ingBox = $('#flv-ings');
  let idx = -1, busy = false, queued = null, timer = null, split = null, spinTween = null, heroVisible = true;
  const preload = {}; FL.forEach(f => { const i = new Image(); i.src = TOP(f.key); preload[f.key] = i; });

  const sprite = (type, size) => { const s = document.createElement('span'); s.className = 'ing ing-' + type; if (size) s.style.setProperty('--s', size + 'px'); return s; };

  function fitWord() {
    // largest size where the word still fits 94% of the viewport width
    wordEl.style.setProperty('--wsize', '100px');
    const w = wordEl.scrollWidth || 1;
    const max = Math.min(innerWidth * .94 / w * 100, innerHeight * (small() ? .2 : .34));
    wordEl.style.setProperty('--wsize', Math.max(48, max).toFixed(1) + 'px');
  }
  const bg2 = document.createElement('div'); bg2.className = 'flv-bg flv-bg2'; bg2.setAttribute('aria-hidden', 'true');
  $('.flv-bg').after(bg2);
  function setVars(f) {
    const r = document.documentElement.style;
    r.setProperty('--fbg', f.bg); r.setProperty('--fword', f.fword); r.setProperty('--fink', f.ink); r.setProperty('--fshade', f.shade); r.setProperty('--facc', f.acc);
    $('meta[name=theme-color]')?.setAttribute('content', f.bg);
  }
  // the new colour fades in on its own layer (opacity only), then becomes the real background
  function crossfadeBg(f, dur) {
    bg2.style.setProperty('--fbg', f.bg); bg2.style.setProperty('--fink', f.ink);
    return gsap.fromTo(bg2, { opacity: 0 }, { opacity: 1, duration: dur, ease: 'out', onComplete: () => gsap.set(bg2, { opacity: 0 }) });
  }
  function buildNav() {
    const th = $('#flv-thumbs'), li = $('#flv-list');
    th.replaceChildren(); li.replaceChildren();
    FL.forEach((f, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'thumb'; b.setAttribute('role', 'tab');
      b.setAttribute('aria-label', MENU[f.key][lang()][0]); b.setAttribute('aria-selected', String(i === idx));
      const im = document.createElement('img'); im.src = TOP(f.key); im.alt = ''; b.append(im);
      b.addEventListener('click', () => go(i, i > idx ? 1 : -1, true)); th.append(b);
      const l = document.createElement('li'), lb = document.createElement('button'); lb.type = 'button';
      lb.textContent = MENU[f.key][lang()][0]; lb.setAttribute('aria-current', String(i === idx));
      lb.addEventListener('click', () => go(i, i > idx ? 1 : -1, true)); l.append(lb); li.append(l);
    });
  }
  function infoText(f, i) {
    const [name, desc] = MENU[f.key][lang()];
    $('#flv-n').textContent = String(i + 1).padStart(2, '0');
    $('#flv-total').textContent = '/ ' + String(FL.length).padStart(2, '0');
    $('#flv-name').textContent = name; $('#flv-desc').textContent = desc;
    $('#flv-kicker').textContent = f.kicker[lang()];
    $('#flv-add').textContent = `${t('add')} · ${money(MENU[f.key].price)}`;
    $$('.thumb').forEach((b, j) => b.setAttribute('aria-selected', String(j === i)));
    $$('.flv-list button').forEach((b, j) => b.setAttribute('aria-current', String(j === i)));
  }
  function ingredientsIn(f, fromCenter) {
    if (reduce) return;
    gsap.killTweensOf(ingBox.children);
    const old = [...ingBox.children];
    gsap.to(old, { scale: .8, opacity: 0, y: -24, duration: .25, ease: 'out', onComplete: () => old.forEach(o => o.remove()) });
    const W = root.clientWidth, H = root.clientHeight, made = [];
    ING_SPOTS.forEach(([x, y, d], i) => {
      if (small() && i > 5) return;
      const s = sprite(f.ings[i % f.ings.length], Math.round((small() ? 40 : 75) * d + rand(-4, 8)));
      s.style.left = x + '%'; s.style.top = y + '%'; ingBox.append(s); made.push(s);
      const cx = W / 2 - x / 100 * W, cy = H * .78 - y / 100 * H;
      gsap.set(s, { x: fromCenter ? cx * .35 : rand(-30, 30), y: fromCenter ? cy * .35 : -40, scale: .6, rotation: rand(-90, 90), opacity: 0 });
    });
    gsap.to(made, { x: 0, y: 0, scale: 1, opacity: 1, rotation: () => rand(-25, 25), duration: .8, ease: 'out', delay: fromCenter ? .1 : .3, stagger: { each: .05, ease: 'power2.out' } });
    made.forEach(s => gsap.to(s, { y: `+=${rand(10, 20)}`, rotation: `+=${rand(-20, 20)}`, duration: rand(2.6, 4.2), ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.2 }));
  }
  function startTimer() {
    timer && timer.kill();
    if (reduce) return;
    timer = gsap.timeline({ onComplete: () => { if (heroVisible) go((idx + 1) % FL.length, 1); else startTimer(); } })
      .fromTo('#orb-prog', { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: AUTO, ease: 'none' }, 0)
      .fromTo('#orb-dot', { rotation: 0 }, { rotation: 360, svgOrigin: '0 0', duration: AUTO, ease: 'none' }, 0);
  }

  let curTl = null;
  function go(i, dir = 1, user = false) {
    if (i === idx) return;
    if (busy) { queued = [i, dir]; curTl && curTl.timeScale(4); return; }   // interrupt: finish fast, then play the newest
    busy = true;
    const f = FL[i]; idx = i;
    if (reduce) {
      setVars(f); wordEl.textContent = f.word; fitWord(); pizzaImg.src = TOP(f.key); infoText(f, i);
      gsap.fromTo([wordEl, spin, '.flv-info'], { opacity: 0 }, { opacity: 1, duration: .2 });
      busy = false; return;
    }
    timer && timer.pause();
    const tl = curTl = gsap.timeline({ onComplete: () => { busy = false; curTl = null; startTimer(); if (queued) { const q = queued; queued = null; go(...q); } } });
    // EXIT: everything leaves together, short
    if (split) tl.to(split.chars, { yPercent: dir > 0 ? -70 : 70, opacity: 0, duration: .3, ease: 'out', stagger: { each: .012, from: dir > 0 ? 'start' : 'end' } }, 0);
    tl.to(['.flv-info > *', '#flv-kicker'], { y: -10, opacity: 0, duration: .25, ease: 'out' }, 0)
      .to(spin, { rotation: `+=${dir * 90}`, scale: .9, yPercent: 10, opacity: 0, filter: 'blur(3px)', duration: .42, ease: 'inOut' }, 0)
      .add(crossfadeBg(f, .7), .1)
      .add(() => ingredientsIn(f, false), .15)
      // SWAP while everything is out of sight
      .add(() => {
        setVars(f);
        pizzaImg.src = preload[f.key].src;
        split && split.revert(); wordEl.textContent = f.word; fitWord();
        split = SplitText.create(wordEl, { type: 'chars', charsClass: 'char' });
        infoText(f, i);
      }, .42)
      // ENTER: lead (pizza + word) together, support (info) overlaps, decoration (kicker) fades in place
      .fromTo(spin, { yPercent: 16, scale: 1.06, rotation: `-=${dir * 110}`, opacity: 0, filter: 'blur(4px)' }, { yPercent: 0, scale: 1, rotation: `+=${dir * 110}`, opacity: 1, filter: 'blur(0px)', duration: 1, ease: 'out' }, .44)
      .add(() => gsap.fromTo(split.chars, { yPercent: dir > 0 ? 100 : -100, rotationX: dir > 0 ? -60 : 60, opacity: 0 }, { yPercent: 0, rotationX: 0, opacity: 1, duration: .8, ease: 'out', stagger: { each: .04, ease: 'power2.out', from: dir > 0 ? 'start' : 'end' } }), .46)
      .fromTo('#flv-kicker', { opacity: 0 }, { opacity: .85, duration: .4, ease: 'out' }, .6)
      .fromTo('.flv-info > *', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: .6, ease: 'out', stagger: { each: .06, ease: 'power1.out' } }, .62);
  }

  function intro() {
    setVars({ bg: '#170D08', fword: '#F7EBDC', ink: '#FFF6EA', shade: '#0A0503', acc: '#FFD27A' });
    gsap.set(bg2, { opacity: 0 });
    wordEl.textContent = 'FORNO'; fitWord();
    if (reduce) { go(0); return; }
    split = SplitText.create(wordEl, { type: 'chars', charsClass: 'char' });
    gsap.set('.flv-info, .flv-nav, .flv-arrows, #flv-kicker, .flv-orbit', { opacity: 0 });
    spinTween = gsap.to(spin, { rotation: '+=360', duration: 40, repeat: -1, ease: 'none' });
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.site-header', { yPercent: -100, opacity: 0, duration: 1 }, .2)
      .from(split.chars, { yPercent: 110, rotationX: -70, opacity: 0, duration: 1.1, ease: 'out', stagger: { each: .07, ease: 'power2.out' } }, .1)
      .fromTo(spin, { yPercent: 40, scale: .9, opacity: 0, filter: 'blur(4px)' }, { yPercent: 0, scale: 1, opacity: 1, filter: 'blur(0px)', duration: 1.4, ease: 'out' }, .3)
      .add(() => ingredientsIn(FL[0], true), .9)
      .to('.flv-orbit, .flv-nav, .flv-arrows', { opacity: 1, duration: .8 }, 1.6)
      .to('.flv-info', { opacity: 1, duration: .1 }, 2.05)
      .add(() => go(0, 1), 2.0);
  }

  /* hero controls: arrows, swipe, keys, scroll parallax */
  const step = d => go((idx + d + FL.length) % FL.length, d, true);
  $('#flv-next').addEventListener('click', () => step(1));
  $('#flv-prev').addEventListener('click', () => step(-1));
  $('#flv-add').addEventListener('click', e => APP && APP.openItem(FL[idx].key));
  $('#flv-more').addEventListener('click', () => APP && APP.openItem(FL[idx].key));
  $('#menu-cta')?.addEventListener('click', () => APP && APP.openCart());
  let sx = null, sy = null;
  root.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; });
  root.addEventListener('pointerup', e => {
    if (sx == null) return; const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) step((dx < 0) === (lang() === 'en') ? 1 : -1);
  });
  root.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') step(lang() === 'en' ? 1 : -1);
    if (e.key === 'ArrowLeft') step(lang() === 'en' ? -1 : 1);
  });

  /* decorative pointer parallax: smoothed (spring-like), pointer devices only */
  if (fine && !reduce) {
    const par = document.createElement('div'); par.className = 'flv-par'; spin.parentNode.insertBefore(par, spin); par.append(spin);
    const qx = gsap.quickTo(par, 'x', { duration: .9, ease: 'power3' }), qy = gsap.quickTo(par, 'y', { duration: .9, ease: 'power3' });
    const ix = gsap.quickTo(ingBox, 'x', { duration: 1.1, ease: 'power3' }), iy = gsap.quickTo(ingBox, 'y', { duration: 1.1, ease: 'power3' });
    const wx = gsap.quickTo('.flv-word-wrap', 'x', { duration: 1.2, ease: 'power3' });
    root.addEventListener('pointermove', e => { const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5; qx(nx * 22); qy(ny * 14); ix(nx * -36); iy(ny * -24); wx(nx * -14); });
    root.addEventListener('pointerleave', () => { qx(0); qy(0); ix(0); iy(0); wx(0); });
  }

  root.addEventListener('focusin', () => { timer && timer.pause(); });
  root.addEventListener('focusout', e => { if (!root.contains(e.relatedTarget)) timer && timer.resume(); });

  /* ---------------- horizontal lineup ---------------- */
  function buildLineup() {
    const track = $('#hz-track');
    track.querySelectorAll('.hz-panel:not(.hz-intro)').forEach(p => p.remove());
    FL.forEach((f, i) => {
      const [name, desc, ingr] = MENU[f.key][lang()];
      const p = document.createElement('article'); p.className = 'hz-panel'; p.dataset.key = f.key;
      p.style.cssText = `--pbg:${f.bg};--pink:${f.ink};--pword:${f.fword};--pshade:${f.shade}`;
      p.innerHTML = `<div class="hz-copy"><div class="hz-n">${String(i + 1).padStart(2, '0')}</div><p class="hz-en" aria-hidden="true"></p><h3 class="hz-ar"></h3><p class="hz-desc"></p><ul class="hz-tags"></ul><div class="hz-buy"><span class="hz-price"></span><button class="pill" type="button"></button></div></div><div class="hz-pizza"><img alt="" width="900" height="900"></div>`;
      p.querySelector('.hz-en').textContent = f.en2;
      p.querySelector('.hz-ar').textContent = name;
      p.querySelector('.hz-desc').textContent = desc;
      p.querySelector('.hz-tags').replaceChildren(...ingr.split('|').map(x => { const li = document.createElement('li'); li.textContent = x; return li; }));
      p.querySelector('.hz-price').textContent = money(MENU[f.key].price);
      const b = p.querySelector('.pill'); b.textContent = t('add'); b.setAttribute('aria-label', `${t('add')}: ${name}`);
      b.addEventListener('click', () => APP && APP.openItem(f.key));
      p.querySelector('img').src = TOP(f.key);
      const stage = p.querySelector('.hz-pizza');
      const pie = document.createElement('div');
      pie.className = 'pie-float';
      pie.append(stage.querySelector('img'));
      stage.append(pie);
      [[4,14,21,-24],[89,9,16,28],[102,46,14,-12],[91,85,22,32],[5,81,17,-42],[-3,48,12,16]].forEach(([x,y,size,angle],j)=>{
        const piece = sprite(f.ings[j]);
        piece.setAttribute('aria-hidden','true');
        piece.style.cssText = `left:${x}%;top:${y}%;--s:${size}%;--angle:${angle}deg;--delay:-${j*.93}s;--period:${3.3+j*.31}s`;
        stage.append(piece);
      });
      track.append(p);
    });
  }
  let hzTween = null;
  function lineupScroll() {
    if (reduce) return;
    const track = $('#hz-track');
    hzTween = gsap.to(track, {
      x: () => -(track.scrollWidth - innerWidth), ease: 'none',
      scrollTrigger: { trigger: '#lineup', pin: true, scrub: 1, end: () => '+=' + (track.scrollWidth - innerWidth), invalidateOnRefresh: true }
    });
    $$('.hz-panel:not(.hz-intro)').forEach(p => {
      gsap.fromTo(p.querySelector('.hz-pizza img'), { rotation: -120, scale: .85 }, { rotation: 120, scale: 1.05, ease: 'none', scrollTrigger: { trigger: p, containerAnimation: hzTween, start: 'left right', end: 'right left', scrub: true } });
      gsap.fromTo(p.querySelectorAll('.hz-copy > *'), { x: 120, opacity: 0 }, { x: 0, opacity: 1, stagger: .06, ease: 'power3.out', scrollTrigger: { trigger: p, containerAnimation: hzTween, start: 'left 65%', end: 'left 15%', scrub: 1 } });
    });
    // a focused panel is brought into view (keyboard users)
    $('#hz-track').addEventListener('focusin', e => {
      const panel = e.target.closest('.hz-panel'), st = hzTween.scrollTrigger; if (!panel || !st) return;
      const max = $('#hz-track').scrollWidth - innerWidth, y = st.start + (panel.offsetLeft / max) * (st.end - st.start);
      window.FORNO_LENIS ? window.FORNO_LENIS.scrollTo(y, { immediate: true }) : scrollTo(0, y);
    });
    gsap.from('.quarters img',{scale:1.5,rotation:0,opacity:0,duration:1,stagger:.09,ease:'expo.out',scrollTrigger:{trigger:'#lineup',start:'top 72%'}});
    gsap.fromTo('.quarters',{rotation:-18},{rotation:14,ease:'none',scrollTrigger:{trigger:'#lineup',start:'top bottom',end:'+=160%',scrub:1}});
    gsap.from('.hz-big span', { yPercent: 100, opacity: 0, stagger: .12, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '#lineup', start: 'top 70%' } });
  }

  /* ---------------- words ---------------- */
  function buildWords() {
    const ul = $('#words-list'); ul.replaceChildren();
    FL.forEach((f, i) => {
      const li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.className = 'wl'; b.dataset.i = i;
      b.innerHTML = '<span class="wl-in"><span class="wl-en"></span></span><span class="wl-ar"></span>';
      b.querySelector('.wl-en').textContent = f.mood; b.querySelector('.wl-ar').textContent = lang() === 'ar' ? f.moodAr : MENU[f.key].en[0];
      b.addEventListener('click', () => { window.FORNO_LENIS ? window.FORNO_LENIS.scrollTo(0, { duration: 1.6 }) : scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); setTimeout(() => go(i, i > idx ? 1 : -1, true), 500); });
      b.addEventListener('mouseenter', () => { followImg.src = TOP(f.key); if (!reduce) gsap.fromTo(followImg, { scale: .92 }, { opacity: 1, scale: 1, rotation: rand(-12, 12), duration: .3, ease: 'out' }); });
      li.append(b); ul.append(li);
    });
  }
  const followImg = $('#words-img'), wordsSec = $('#words');
  if (fine && !reduce) {
    const qx = gsap.quickTo(followImg, 'x', { duration: .6, ease: 'power3' }), qy = gsap.quickTo(followImg, 'y', { duration: .6, ease: 'power3' });
    // at rest the pizza waits beside the list (never an empty frame); on hover it follows the pointer
    const rest = () => { const w = followImg.offsetWidth || 260, rtl = lang() === 'ar'; return [wordsSec.clientWidth * (rtl ? .1 : .72), Math.max(40, wordsSec.clientHeight * .5 - w / 2)]; };
    const goRest = () => { const [x, y] = rest(); qx(x); qy(y); };
    const placeRest = () => { const [x, y] = rest(); gsap.set(followImg, { opacity: 1, scale: 1, x, y }); };
    followImg.complete ? placeRest() : followImg.addEventListener('load', placeRest, { once: true });
    ScrollTrigger.create({ trigger: wordsSec, start: 'top bottom', onEnter: placeRest, onEnterBack: placeRest });
    wordsSec.addEventListener('pointermove', e => { if (!e.target.closest('.wl')) return goRest(); const r = wordsSec.getBoundingClientRect(), w = followImg.offsetWidth; qx(e.clientX - r.left - w / 2); qy(e.clientY - r.top - w / 2); });
    wordsSec.addEventListener('pointerleave', goRest);
    addEventListener('resize', goRest, { passive: true });
    document.addEventListener('forno:lang', goRest);
  }

  /* ---------------- fly to cart ---------------- */
  document.addEventListener('forno:add', ({ detail: { src, source } }) => {
    if (reduce) return;
    const btn = ['#header-cart', '#mobile-cart'].map(s => $(s)).find(b => b && b.getClientRects().length && b.offsetWidth);
    if (!btn) return;
    let from = source && source.getBoundingClientRect();
    if (!from || !from.width) from = { left: innerWidth / 2 - 60, top: innerHeight / 2 - 60, width: 120, height: 120 };
    const size = Math.min(170, Math.max(70, from.width * .5)), sx = from.left + from.width / 2, sy = from.top + from.height / 2;
    const tr = btn.getBoundingClientRect(), tx = tr.left + tr.width / 2, ty = tr.top + tr.height / 2;
    const wrap = document.createElement('div'); wrap.className = 'flyer'; wrap.style.cssText = `left:${sx - size / 2}px;top:${sy - size / 2}px;width:${size}px`;
    const im = document.createElement('img'); im.src = src; im.alt = ''; wrap.append(im); document.body.append(wrap);
    const peak = Math.min(0, ty - sy) - 110;
    gsap.timeline({ onComplete: () => { wrap.remove(); gsap.fromTo(btn, { scale: 1.12 }, { scale: 1, duration: .35, ease: 'out', clearProps: 'transform' }); } })
      .to(wrap, { x: tx - sx, duration: .7, ease: 'inOut' }, 0)
      .to(im, { keyframes: [{ y: peak, scale: .85, rotation: 90, duration: .3, ease: 'out' }, { y: ty - sy, scale: .2, rotation: 200, opacity: .6, duration: .4, ease: 'power2.in' }] }, 0);
  });

  /* ---------------- text + language ---------------- */
  function applyText() {
    $$('[data-t]').forEach(n => { const v = t(n.dataset.t); if (typeof v === 'string') n.textContent = v; });
    $$('[data-t-aria]').forEach(n => n.setAttribute('aria-label', t(n.dataset.tAria)));
  }
  document.addEventListener('forno:lang', () => {
    applyText(); buildNav(); buildWords();
    if (idx >= 0) infoText(FL[idx], idx);
    const track = $('#hz-track');
    track.querySelectorAll('.hz-panel:not(.hz-intro)').forEach((p, i) => {
      const f = FL[i], [name, desc, ingr] = MENU[f.key][lang()];
      p.querySelector('.hz-ar').textContent = name; p.querySelector('.hz-desc').textContent = desc;
      p.querySelector('.hz-tags').replaceChildren(...ingr.split('|').map(x => { const li = document.createElement('li'); li.textContent = x; return li; }));
      p.querySelector('.hz-price').textContent = money(MENU[f.key].price);
      p.querySelector('.pill').textContent = t('add');
    });
  });

  /* ---------------- scroll scenes ---------------- */
  function scrollScenes() {
    const header = $('.site-header');
    ScrollTrigger.create({ trigger: root, start: 'bottom top+=80', onEnter: () => header.classList.add('solid'), onLeaveBack: () => header.classList.remove('solid') });
    ScrollTrigger.create({ trigger: root, start: 'top bottom', end: 'bottom top', onToggle: s => { heroVisible = s.isActive; } });
    if (reduce) return;
    gsap.to('.flv-pizza-wrap', { yPercent: -16, scale: 1.12, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: .6 } });
    gsap.to('.flv-word-wrap', { yPercent: 70, opacity: .2, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: .6 } });
  }

  /* ---------------- start ---------------- */
  applyText(); buildNav(); buildLineup(); buildWords();
  lineupScroll(); scrollScenes();
  addEventListener('resize', () => { fitWord(); }, { passive: true });
  document.fonts && document.fonts.ready.then(() => { fitWord(); ScrollTrigger.refresh(); });
  window.FORNO_FL = FL; window.FORNO_TX = TX;
  intro();
})();
