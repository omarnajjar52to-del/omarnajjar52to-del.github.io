/* FORNO — smooth scroll (Lenis + ScrollTrigger), scroll-scrubbed cheese pull, real-photo pizza builder. */
(() => {
  'use strict';
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const MENU = window.FORNO_MENU, APP = window.FORNO_APP, FL = window.FORNO_FL || [];
  const lang = () => document.documentElement.lang === 'en' ? 'en' : 'ar';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const money = n => APP ? APP.money(n) : n;
  const TOP = key => MENU[key].image.startsWith('new/') ? 'assets/'+MENU[key].image+'.webp' : `assets/${MENU[key].image}-top.webp`;
  const rand = (a, b) => a + Math.random() * (b - a);
  gsap.registerPlugin(ScrollTrigger, SplitText);

  const TS = {
    ar: { craveKicker: 'من فرن فورنو', craveTitle: 'جبنة بلا آخر!', cs1: 'نقطّعها وهي حارّة', cs2: 'نرفعها على مهل', cs3: 'والجبنة بعدها تتمدّد!', orderNow: 'اطلبها الآن',
      buildKicker: 'اصنع بيتزتك', buildTitle: 'عجينتك. قواعدك.', buildSub: 'اختر البيتزا والحجم والحافة والإضافات، ونخبزها كما تحب.',
      stBase: 'اختر البيتزا', stSize: 'الحجم', stCrust: 'الحافة', stExtra: 'الإضافات', total: 'المجموع', add: 'أضف إلى السلة', qty: 'الكمية', yours: 'على ذوقك',
      sizes: { s: 'صغيرة', m: 'وسط', l: 'كبيرة' }, crusts: { classic: 'كلاسيكية', thin: 'رقيقة ومقرمشة', stuffed: 'محشوة بالجبن' },
      extras: { cheese: 'جبنة إضافية', pepperoni: 'بيبروني', chicken: 'دجاج مشوي', mushroom: 'فطر', olive: 'زيتون', chili: 'فلفل حار', basil: 'ريحان' }, sep: ' · ' },
    en: { craveKicker: 'From the oven', craveTitle: 'The cheese pull.', cs1: 'Slice it hot', cs2: 'Lift it slowly', cs3: 'Watch it stretch!', orderNow: 'Order it now',
      buildKicker: 'Build your pizza', buildTitle: 'Your crust. Your rules.', buildSub: 'Pick the pizza, size, crust and extras. We bake it your way.',
      stBase: 'Pick a pizza', stSize: 'Size', stCrust: 'Crust', stExtra: 'Extras', total: 'Total', add: 'Add to cart', qty: 'Quantity', yours: 'your way',
      sizes: { s: 'Small', m: 'Medium', l: 'Large' }, crusts: { classic: 'Classic', thin: 'Thin & crisp', stuffed: 'Cheese-stuffed' },
      extras: { cheese: 'Extra cheese', pepperoni: 'Pepperoni', chicken: 'Grilled chicken', mushroom: 'Mushroom', olive: 'Olives', chili: 'Chili', basil: 'Basil' }, sep: ' · ' }
  };
  const t = k => TS[lang()][k];

  /* =================== smooth scroll =================== */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: .085, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1.4 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    window.FORNO_LENIS = lenis;
    // dialogs: freeze page scroll while open
    const mo = new MutationObserver(() => { const open = $$('dialog').some(d => d.open); open ? lenis.stop() : lenis.start(); });
    $$('dialog').forEach(d => mo.observe(d, { attributes: true, attributeFilter: ['open'] }));
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const el = document.querySelector(id); if (!el) return;
    e.preventDefault();
    const off = id === '#flavors' || id === '#top' ? 0 : -(($('.site-header')?.offsetHeight) || 70);
    if (lenis) lenis.scrollTo(id === '#top' ? 0 : el, { offset: off, duration: 1.2, easing: x => 1 - Math.pow(1 - x, 4) });
    else scrollTo({ top: el.getBoundingClientRect().top + scrollY + off, behavior: reduce ? 'auto' : 'smooth' });
  });

  /* =================== cravings: real footage, scrubbed by scroll (image sequence) =================== */
  const crave = $('#crave'), canvas = $('#pizza-canvas'), ctx = canvas.getContext('2d');
  const FRAMES = 160, MOBILE = innerWidth < 760, DIR = `assets/crave/${MOBILE ? 'm' : 'd'}/`;
  const src = i => DIR + String(i + 1).padStart(3, '0') + '.webp';
  const imgs = new Array(FRAMES), loaded = new Array(FRAMES).fill(false);
  let want = 0, drawn = -1, started = false;
  const MARKS = [0, .5, .6];   // cut, slices eased apart, cheese pull: matched to the footage
  // Keep nearby frames plus a sparse set of previews for fast seeks.
  const pending=new Set(), failed=new Set();
  const steps=$$('.cs'), bar=$('#crave-bar'), cta=$('.crave-cta');
  let queue=[], direction=1, raf=0, lastPhase=-1;
  function schedulePaint(){
    if(!raf) raf=requestAnimationFrame(()=>{raf=0;paint()});
  }
  function pump(){
    while(queue.length && pending.size<4){
      const i=queue.shift();
      if(loaded[i]||pending.has(i)||failed.has(i)) continue;
      pending.add(i);
      const im=new Image(); im.decoding='async';
      im.onload=()=>{
        pending.delete(i);
        if(Math.abs(i-want)<=18 || i%16===0 || i===FRAMES-1){
          imgs[i]=im;loaded[i]=true;
          if(drawn<0 || Math.abs(i-want)<Math.abs(drawn-want))schedulePaint();
        }
        pump();
      };
      im.onerror=()=>{pending.delete(i);failed.add(i);pump()};
      im.src=src(i);
    }
  }
  function prime(){
    if(!started)return;
    queue=[];
    const add=i=>{if(i>=0&&i<FRAMES&&!loaded[i])queue.push(i)};
    add(want);
    if(!reduce){
      for(let i=0;i<FRAMES;i++){
        if(loaded[i]&&Math.abs(i-want)>18&&i%16!==0&&i!==FRAMES-1){
          imgs[i]=null;loaded[i]=false;
        }
      }
      for(let n=1;n<=14;n++){
        add(want+n*direction);
        if(n<=5)add(want-n*direction);
      }
      for(let i=0;i<FRAMES;i+=16)add(i);
      add(FRAMES-1);
    }
    pump();
  }
  function loadAll(){started=true;prime()}
  function nearest(i) {
    if (loaded[i]) return i;
    for (let d = 1; d < FRAMES; d++) { if (loaded[i - d]) return i - d; if (loaded[i + d]) return i + d; }
    return -1;
  }
  function size() {
    const r = canvas.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
    const w=Math.round(r.width*dpr),h=Math.round(r.height*dpr);
    if(w===canvas.width&&h===canvas.height)return;
    canvas.width=w;canvas.height=h;drawn=-1;schedulePaint();
  }
  function paint() {
    const i = nearest(want); if (i < 0 || i === drawn) return;
    const im = imgs[i], W = canvas.width, H = canvas.height;
    // landscape: cover the screen; portrait: fit the width a little zoomed, centred on the pizza
    let sc, cx, cy;
    if (W / H >= 1) { sc = Math.max(W / im.width, H / im.height); cx = W / 2; cy = H / 2; }
    else { sc = (W * 1.32) / im.width; cx = W * .46; cy = H * .53; }
    const dw = im.width * sc, dh = im.height * sc;
    ctx.fillStyle = '#0B0705'; ctx.fillRect(0, 0, W, H);
    ctx.drawImage(im, cx - dw / 2, cy - dh / 2, dw, dh);
    drawn = i;
  }
  function setProgress(p) {
    const next = Math.min(FRAMES - 1, Math.max(0, Math.round(p * (FRAMES - 1))));
    if(p>0&&!started)loadAll();
    if(next!==want){
      direction=next>want?1:-1;want=next;
      if(failed.has(want))failed.delete(want);
      prime();schedulePaint();
    }
    const phase=p<MARKS[1]?0:p<MARKS[2]?1:2;
    if(phase!==lastPhase){
      lastPhase=phase;steps.forEach((node,i)=>node.classList.toggle('on',i===phase));
      crave.dataset.phase=String(phase+1);
    }
    bar.style.transform='scaleX('+p+')';
    const show=p>.78;
    if (show !== cta._shown) { cta._shown = show; gsap.to(cta, { autoAlpha: show ? 1 : 0, y: show ? 0 : 12, duration: .3, ease: 'out' }); }
  }
  gsap.set('.crave-cta', { xPercent: -50, autoAlpha: 0 });
  new ResizeObserver(size).observe(canvas);
  if (reduce) {
    want = 140; loadAll();
    $$('.cs')[2].classList.add('on'); gsap.set('.crave-cta', { autoAlpha: 1 });
  } else {
    ScrollTrigger.create({ trigger: crave, start: 'top bottom+=1200', once: true, onEnter: loadAll });

  }
  function craveScroll() {
    setProgress(0);
    ScrollTrigger.create({ trigger: crave, pin: true, start: 'top top', end: () => '+=' + Math.round(innerHeight * 3), scrub: .6, onUpdate: s => setProgress(s.progress) });
    const words = SplitText.create('.crave-title', { type: 'words', mask: 'words' });
    gsap.fromTo(words.words, { yPercent: 115, rotate: -5, opacity:0 }, { yPercent: 0, rotate:0, opacity:1, duration: .85, ease: 'out', stagger: { each: .09, ease: 'power2.out' }, scrollTrigger: { trigger: crave, start: 'top 65%' } });
    crave._split = words;
  }

  /* =================== builder =================== */
  const SIZES = [{ id: 's', cm: 25, d: -3000, sc: .78 }, { id: 'm', cm: 30, d: 0, sc: .89 }, { id: 'l', cm: 35, d: 4000, sc: 1 }];
  const CRUSTS = [{ id: 'classic', p: 0 }, { id: 'thin', p: 0 }, { id: 'stuffed', p: 2000 }];
  const EXTRAS = [{ id: 'cheese', p: 1500 }, { id: 'pepperoni', p: 1500 }, { id: 'chicken', p: 2000 }, { id: 'mushroom', p: 1000 }, { id: 'olive', p: 1000 }, { id: 'chili', p: 500 }, { id: 'basil', p: 500 }];

  const st = { base: 'margherita', size: 'l', crust: 'classic', extras: new Set(), qty: 1 };
  const stage = $('.bx-stage'), form = $('#bx-form'), img = $('#bx-img');
  // wrap the photo: outer spins forever, the photo itself handles swaps
  const spinWrap = document.createElement('div'); spinWrap.className = 'bx-spin'; spinWrap.style.cssText = 'width:100%;height:100%';
  img.replaceWith(spinWrap); spinWrap.append(img);
  if (!reduce) gsap.to(spinWrap, { rotation: 360, duration: 70, repeat: -1, ease: 'none' });
  const sprite = id => { const s = document.createElement('i'); s.className = 'ing ing-' + (id === 'cheese' ? 'cheese' : id); return s; };
  const unit = () => MENU[st.base].price + SIZES.find(s => s.id === st.size).d + CRUSTS.find(c => c.id === st.crust).p + [...st.extras].reduce((a, id) => a + EXTRAS.find(e => e.id === id).p, 0);

  function seg(name, items, label, extra) {
    const fs = document.createElement('fieldset'), lg = document.createElement('legend');
    lg.innerHTML = '<b></b><span></span>'; lg.querySelector('b').textContent = extra.n; lg.querySelector('span').textContent = label;
    const wrap = document.createElement('div'); wrap.className = 'seg'; const thumb = document.createElement('i'); thumb.className = 'seg-thumb'; wrap.append(thumb);
    items.forEach(it => {
      const l = document.createElement('label'), inp = document.createElement('input'); inp.type = 'radio'; inp.name = 'bx-' + name; inp.value = it.id; inp.checked = st[name] === it.id;
      const sp = document.createElement('span'); sp.textContent = extra.label(it); l.append(inp, sp);
      const sub = extra.sub(it); if (sub) { const sm = document.createElement('small'); sm.textContent = sub; l.append(sm); }
      inp.addEventListener('change', () => { st[name] = it.id; moveThumb(wrap); extra.on(it); refresh(); });
      wrap.append(l);
    });
    fs.append(lg, wrap); return fs;
  }
  function moveThumb(wrap, instant) {
    const lab = wrap.querySelector('input:checked')?.closest('label'); if (!lab) return;
    gsap.to(wrap.querySelector('.seg-thumb'), { x: lab.offsetLeft, width: lab.offsetWidth, duration: instant || reduce ? 0 : .32, ease: 'out' });
  }
  function buildForm() {
    form.replaceChildren();
    // 01 base pizza
    const fs = document.createElement('fieldset'), lg = document.createElement('legend');
    lg.innerHTML = '<b>01</b><span></span>'; lg.querySelector('span').textContent = t('stBase');
    const bases = document.createElement('div'); bases.className = 'bx-bases';
    const choices=Object.keys(MENU).filter(k=>MENU[k].category==='pizza'&&!MENU[k].hidden);
    [st.base,...choices.filter(k=>k!==st.base)].forEach(key => {
      const f={key};
      const l = document.createElement('label'); l.className = 'base';
      const inp = document.createElement('input'); inp.type = 'radio'; inp.name = 'bx-base'; inp.value = f.key; inp.checked = st.base === f.key;
      const im = document.createElement('img'); im.loading='lazy'; im.decoding='async'; im.src=TOP(key); im.alt = '';
      const n = document.createElement('strong'); n.textContent = MENU[f.key][lang()][0];
      const p = document.createElement('small'); p.textContent = money(MENU[f.key].price);
      l.append(inp, im, n, p); bases.append(l);
      inp.addEventListener('change', () => { swapBase(f.key); });
    });
    fs.append(lg,bases);form.append(fs);
    bases.scrollLeft=0;
    // 02 size, 03 crust
    form.append(seg('size', SIZES, t('stSize'), { n: '02', label: it => t('sizes')[it.id], sub: it => `${it.cm} cm`, on: it => setSize(it) }));
    form.append(seg('crust', CRUSTS, t('stCrust'), { n: '03', label: it => t('crusts')[it.id], sub: it => it.p ? '+' + money(it.p) : '', on: it => setCrust(it) }));
    // 04 extras
    const fe = document.createElement('fieldset'), le = document.createElement('legend');
    le.innerHTML = '<b>04</b><span></span>'; le.querySelector('span').textContent = t('stExtra');
    const chips = document.createElement('div'); chips.className = 'chips';
    EXTRAS.forEach(e => {
      const l = document.createElement('label'); l.className = 'chip';
      const inp = document.createElement('input'); inp.type = 'checkbox'; inp.value = e.id; inp.checked = st.extras.has(e.id);
      const sp = document.createElement('span'); sp.textContent = t('extras')[e.id];
      const sm = document.createElement('small'); sm.textContent = '+' + money(e.p);
      l.append(inp, sprite(e.id), sp, sm); chips.append(l);
      inp.addEventListener('change', () => { inp.checked ? st.extras.add(e.id) : st.extras.delete(e.id); badges(); refresh(); });
    });
    fe.append(le, chips); form.append(fe);
    // summary
    const sum = document.createElement('div'); sum.className = 'bx-sum';
    sum.innerHTML = '<div class="bx-total"><span></span><strong id="bx-price"></strong><small id="bx-desc"></small></div><div class="bx-qty"><button type="button" data-d="-1">−</button><output id="bx-q">1</output><button type="button" data-d="1">+</button></div><button class="bx-add" type="submit"></button>';
    sum.querySelector('.bx-total span').textContent = t('total');
    sum.querySelector('.bx-add').textContent = t('add');
    sum.querySelector('.bx-qty').setAttribute('aria-label', t('qty'));
    sum.querySelectorAll('.bx-qty button').forEach(b => b.addEventListener('click', () => { st.qty = Math.max(1, Math.min(20, st.qty + +b.dataset.d)); refresh(); }));
    form.append(sum);
    requestAnimationFrame(() => $$('.bx-form .seg').forEach(w => moveThumb(w, true)));
    priceShown = null; refresh();
  }
  let baseAnimation;
  function swapBase(key) {
    st.base = key;
    if (reduce) { img.src = TOP(key); refresh(); return; }
    gsap.killTweensOf(img);
    baseAnimation?.kill();
    baseAnimation=gsap.timeline()
      .to(img, { rotation: '+=70', scale: .92, opacity: 0, filter: 'blur(3px)', duration: .22, ease: 'inOut' })
      .add(() => { img.src = TOP(key); })
      .fromTo(img, { rotation: -90, scale: 1.05, opacity: 0, filter: 'blur(4px)' }, { rotation: 0, scale: 1, opacity: 1, filter: 'blur(0px)', duration: .7, ease: 'out' });
    refresh();
  }
  // scale each layer directly (no CSS variable on the parent driving child transforms)
  function setSize(it, instant) {
    const d = instant || reduce ? 0 : .55;
    gsap.to(['.bx-plate', '.bx-pizza', '.bx-crust', '.bx-cheese'], { scale: it.sc, duration: d, ease: 'back.out(1.25)' });
    gsap.to('.bx-ring', { scale: it.sc * .98, duration: d, ease: 'out' });
    const cm = $('#bx-cm'), o = { v: +cm.textContent || it.cm };
    gsap.to(o, { v: it.cm, duration: d * .7, ease: 'out', onUpdate: () => { cm.textContent = Math.round(o.v); } });
  }
  function setCrust(it) {
    gsap.to('#bx-crust', { opacity: it.id === 'stuffed' ? 1 : 0, duration: reduce ? 0 : .3, ease: 'out' });
  }

  // extras orbit the pizza as labelled badges
  const live = new Map();
  function badges() {
    const ids = EXTRAS.map(e => e.id).filter(id => st.extras.has(id));
    gsap.to('#bx-cheese', { opacity: st.extras.has('cheese') ? 1 : 0, duration: reduce ? 0 : .3, ease: 'out' });
    for (const [id, b] of live) if (!st.extras.has(id)) {
      live.delete(id);
      if (reduce) { b.el.remove(); continue; }
      gsap.to(b, { a: b.a + 14, o: 0, duration: .22, ease: 'out', onUpdate: () => place(b), onComplete: () => b.el.remove() });
    }
    const W = stage.clientWidth, R = W * .47, n = ids.length;
    ids.forEach((id, i) => {
      const target = n === 1 ? -90 : -168 + (156 / Math.max(1, n - 1)) * i + (n > 4 ? (i % 2 ? 14 : -14) : 0);
      const tr = n > 4 && i % 2 ? R * 1.02 : R;
      let b = live.get(id);
      if (!b) {
        const el = document.createElement('div'); el.className = 'badge'; el.append(sprite(id)); const sp = document.createElement('span'); sp.textContent = t('extras')[id]; el.append(sp);
        $('#bx-orbit').append(el);
        b = { el, a: target - 24, r: R * .9, o: 0 }; live.set(id, b);
      }
      b.el.querySelector('span').textContent = t('extras')[id];
      gsap.to(b, { a: target, r: tr, o: 1, duration: reduce ? 0 : .5, ease: 'out', onUpdate: () => place(b) });
    });
  }
  function place(b) {
    const rad = b.a * Math.PI / 180, x = Math.cos(rad) * b.r, y = Math.sin(rad) * b.r;
    b.el.style.transform = `translate(-50%,-50%) translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${(.92 + .08 * b.o).toFixed(3)})`;
    b.el.style.opacity = b.o.toFixed(3);
  }
  let priceShown = null;
  function refresh() {
    const total = unit() * st.qty, out = $('#bx-price');
    $('#bx-q').value = st.qty; $('#bx-q').textContent = st.qty;
    const from = { v: priceShown ?? total };
    gsap.to(from, { v: total, duration: reduce || priceShown == null ? 0 : .4, ease: 'out', onUpdate: () => { out.textContent = money(Math.round(from.v / 250) * 250); }, onComplete: () => { out.textContent = money(total); } });
    priceShown = total;
    const L = lang(), size = SIZES.find(s => s.id === st.size);
    $('#bx-desc').textContent = [MENU[st.base][L][0], `${size.cm} cm`, t('crusts')[st.crust], ...[...st.extras].map(id => t('extras')[id])].join(t('sep'));
  }
  form.addEventListener('submit', e => {
    e.preventDefault(); if (!APP) return;
    const size = SIZES.find(s => s.id === st.size);
    const desc = L => [`${size.cm} cm`, TS[L].crusts[st.crust], ...[...st.extras].map(id => TS[L].extras[id])];
    const sig = [st.base, st.size, st.crust, ...[...st.extras].sort()].join('-');
    const key = 'c_' + [...sig].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7).toString(36);
    MENU[key] = { category: 'custom', hidden: true, image: MENU[st.base].image, price: unit(),
      ar: [`${MENU[st.base].ar[0]} ${TS.ar.yours}`, desc('ar').join('، '), [MENU[st.base].ar[0], ...desc('ar')].join('|')],
      en: [`${MENU[st.base].en[0]}, ${TS.en.yours}`, desc('en').join(', '), [MENU[st.base].en[0], ...desc('en')].join('|')] };
    try { const saved = JSON.parse(localStorage.getItem('forno-custom') || '{}'); saved[key] = MENU[key]; localStorage.setItem('forno-custom', JSON.stringify(saved)); } catch (err) {}
    APP.addToCart(key, st.qty, img);
    order.close();
  });

  // Taste: the builder is shown at rest (no fade or rise on scroll-in)
  function builderScroll() {}

  /* =================== text + language =================== */
  function applyText() {
    $$('#crave [data-t], #build [data-t], .site-header [data-t], .mobile-bar [data-t]').forEach(n => { const v = TS[lang()][n.dataset.t]; if (typeof v === 'string') n.textContent = v; });
  }
  document.addEventListener('forno:lang', () => {
    crave._split && crave._split.revert(); 
    applyText(); buildForm(); badges();
    if (!reduce) {
      crave._split = SplitText.create('.crave-title', { type: 'words', mask: 'words' });

    }
    ScrollTrigger.refresh();
  });

  /* =================== start =================== */
  applyText();
  const order = $('#pizza-order');
  window.openPizzaOrder = key => {
    Object.assign(st,{base:key,size:'m',crust:'classic',qty:1,extras:new Set()});
    baseAnimation?.kill();
    live.clear();
    $('#bx-orbit').replaceChildren();
    gsap.killTweensOf(img);
    gsap.set(img,{rotation:0,opacity:1,scale:1,filter:'none'});
    img.src=TOP(key);
    order.showModal();
    buildForm();
    setSize(SIZES[1],true);
    gsap.killTweensOf('#bx-crust, #bx-cheese');
    gsap.set('#bx-crust, #bx-cheese',{opacity:0});
    order.scrollTop=0;
  };
  if (!reduce) { craveScroll(); builderScroll(); }
  addEventListener('resize', () => { $$('.bx-form .seg').forEach(w => moveThumb(w, true)); badges(); }, { passive: true });
  document.fonts && document.fonts.ready.then(() => { $$('.bx-form .seg').forEach(w => moveThumb(w, true)); ScrollTrigger.refresh(); });
})();
