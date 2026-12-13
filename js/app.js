(() => {
  'use strict';
  const MENU = window.FORNO_MENU, TEXT = window.FORNO_TEXT;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };

  let lang = store.get('forno-language', 'ar') === 'en' ? 'en' : 'ar';
  let category = 'all', itemKey = null, qty = 1;
  let cart = store.get('forno-cart', {}), history = store.get('forno-orders', []);
  if (typeof cart !== 'object' || Array.isArray(cart) || !cart) cart = {};
  if (!Array.isArray(history)) history = [];

  const T = () => TEXT[lang];
  const info = key => MENU[key][lang];
  const img = (key, small) => `assets/${MENU[key].image}${small && !MENU[key].image.startsWith('new/') ? '-sm' : ''}.webp`;
  const money = n => new Intl.NumberFormat('en-US').format(n) + ' IQD';
  const saveCart = () => store.set('forno-cart', cart);
  const cartCount = () => Object.values(cart).reduce((a, b) => a + b, 0);

  let ovenKey = 'margherita';
  /* ---------- Menu ---------- */
  function renderTabs() {
    const tabs = $('#tabs'); tabs.replaceChildren();
    for (const [key, label] of Object.entries(T().categories)) {
      const b = el('button', 'tab');
      const icon=el('img');
      icon.loading="lazy";icon.decoding="async";icon.alt='';
      icon.src='assets/'+({all:'margherita-top',pizza:'pepperoni-sm',sides:'mozzarella-sticks-sm',salads:'greek-salad-sm',desserts:'tiramisu-sm',drinks:'lemonade-sm'})[key]+'.webp';
      b.append(icon,el('span',null,label));
      b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(key === category));
      b.setAttribute('aria-controls', 'menu-grid');
      b.addEventListener('click', () => { category = key;
        tabs.querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-selected',String(btn===b)));
        tabs.scrollBy({left:b.getBoundingClientRect().left+b.offsetWidth/2-tabs.getBoundingClientRect().left-tabs.clientWidth/2,behavior:reduceMotion?'auto':'smooth'});
        const pinned=tabs.parentElement.parentElement.getBoundingClientRect().top <= $('.site-header').offsetHeight+3;
        renderMenu();
        if(window.ScrollTrigger)ScrollTrigger.refresh();
        if(pinned){
          const y=window.scrollY+$('#menu-grid').getBoundingClientRect().top-$('.site-header').offsetHeight-tabs.parentElement.parentElement.offsetHeight-12;
          if(window.FORNO_LENIS)window.FORNO_LENIS.scrollTo(y,{immediate:true});else window.scrollTo(0,y);
        } });
      tabs.append(b);
    }
  }
  function renderMenu() {
    const grid = $('#menu-grid'); grid.replaceChildren();
    for (const [key, p] of Object.entries(MENU)) {
      if (p.hidden || (category !== 'all' && p.category !== category)) continue;
      const [name, desc] = info(key);
      const card = el('article', 'dish'); card.style.setProperty('--i', grid.children.length); card.dataset.key = key; card.dataset.group=p.category;
      const open = el('button', 'dish-open'); open.type = 'button';
      open.setAttribute('aria-label', name);
      open.addEventListener('click', () => openItem(key));
      const plate = el('div', 'dish-plate'); const im = el('img'); im.loading='lazy'; im.decoding='async'; im.src=img(key,true); im.alt=''; plate.append(im);
      const body = el('div', 'dish-body');
      const line = el('div', 'dish-line');
      line.append(el('h3', null, name), el('span', 'leader'), el('span', 'dish-price', money(p.price)));
      body.append(line, el('p', 'dish-desc', desc));
      const add = el('button', 'dish-add'); add.type = 'button';
      add.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
      add.append(el('span', null, T().add));
      add.setAttribute('aria-label', T().addTo(name));
      add.addEventListener('click', () => p.category==='pizza'?openItem(key):addToCart(key, 1, add));
      card.append(open, plate, body, add);
      grid.append(card);
    }
    updateBadges();
  }
  function updateBadges() {
    $$('.dish').forEach(card => {
      let b = card.querySelector('.dish-in-cart'); const q = cart[card.dataset.key];
      if (!q) { b?.remove(); return; }
      if (!b) { b = el('span', 'dish-in-cart'); b.setAttribute('aria-hidden', 'true'); card.append(b); }
      b.textContent = '×' + q;
    });
  }

  /* ---------- Item dialog ---------- */
  const itemDialog = $('#item-dialog');
  function labelFor(k){return info(k)[0]+(MENU[k].category==='custom'?' — '+info(k)[1]:'')}
  function renderItem() {
    if (!itemKey) return;
    const [name, desc, ingr] = info(itemKey);
    $('#item-img').src = img(itemKey); $('#item-img').alt = name;
    $('#item-cat').textContent = T().categories[MENU[itemKey].category];
    $('#item-name').textContent = name; $('#item-desc').textContent = desc;
    const ul = $('#item-ingredients'); ul.replaceChildren(...ingr.split('|').map(x => el('li', null, x)));
    $('#qty-out').value = qty;
    $('#item-add').textContent = T().addN(qty)+' · '+money(MENU[itemKey].price*qty);
  }
  function openItem(key) {
    if (MENU[key].category === 'pizza') return window.openPizzaOrder(key);
    itemKey=key; qty=1; renderItem(); itemDialog.showModal(); itemDialog.scrollTop=0;
  }
  $('#qty-minus').addEventListener('click', () => { qty = Math.max(1, qty - 1); renderItem(); });
  $('#qty-plus').addEventListener('click', () => { qty = Math.min(30, qty + 1); renderItem(); });
  $('#item-add').addEventListener('click', () => { addToCart(itemKey, qty, $('#item-img')); itemDialog.close(); });

  /* ---------- Cart ---------- */
  const drawer = $('#cart-drawer'), toast = $('#toast');
  let toastTimer;
  function showToast(msg) {
    toast.replaceChildren(el('span', null, msg));
    const b = el('button', null, T().viewCart); b.type = 'button'; b.addEventListener('click', openCart);
    toast.append(b); toast.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  }
  function addToCart(key, n, source) {
    document.dispatchEvent(new CustomEvent('forno:add', { detail: { key, source, src: img(key, true) } }));
    cart[key] = (cart[key] || 0) + n; saveCart(); renderCounts(); updateBadges(); renderCart();
    showToast(T().added(info(key)[0]));
    if (!reduceMotion) $$('[data-cart-count]').forEach(c => { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); });
  }
  function changeQty(key, d) { cart[key] = (cart[key] || 0) + d; if (cart[key] < 1) delete cart[key]; saveCart(); renderCounts(); renderCart(); updateBadges(); }
  function renderCounts() { const n = cartCount(); $$('[data-cart-count]').forEach(c => { c.textContent = n; c.dataset.zero = String(n === 0); }); }
  function renderCart() {
    const lines = $('#cart-lines'); lines.replaceChildren();
    let total = 0;
    for (const [key, q] of Object.entries(cart)) {
      if (!MENU[key] || q < 1) { delete cart[key]; continue; }
      total += MENU[key].price * q;
      const row = el('div', 'cart-line');
      const im = el('img'); im.src = img(key, true); im.alt = '';
      const main = el('div', 'cart-main');
      main.append(el('strong', null, info(key)[0]));
      if(MENU[key].category==='custom')main.append(el('small',null,info(key)[1]));
      main.append(el('bdi','line-price',money(MENU[key].price*q)));
      const ctr = el('div', 'stepper');
      const minus = el('button', null, '−'); minus.type = 'button'; minus.setAttribute('aria-label', `${T().minus}: ${info(key)[0]}`); minus.onclick = () => changeQty(key, -1);
      const plus = el('button', null, '+'); plus.type = 'button'; plus.setAttribute('aria-label', `${T().plus}: ${info(key)[0]}`); plus.onclick = () => changeQty(key, 1);
      ctr.append(minus, el('output', null, q), plus);
      const rm = el('button', 'remove', T().remove); rm.type = 'button'; rm.onclick = () => changeQty(key, -q);
      main.append(ctr);
      row.append(im, main, rm); lines.append(row);
    }
    const empty = !Object.keys(cart).length;
    if (empty) {
      const box = el('div', 'cart-empty'); box.append(el('p', null, T().empty));
      const a = el('a', 'btn btn-dark', T().browseMenu); a.href = '#menu'; a.addEventListener('click', () => drawer.close());
      box.append(a); lines.append(box);
    }
    $('#cart-total').textContent = money(total);
    $('.cart-total').hidden = empty; $('#checkout').hidden = empty;
    renderHistory();
  }
  const billView = $('#order-result');
  function exitBill(){
    drawer.classList.remove('billing');
    billView.hidden=true;
    $('#cart-title').textContent=T().cartTitle;
    $('.drawer-body').scrollTop=0;
  }
  function showBill(o){
    const ar=lang==='ar', t=T();
    const title=ar?'فاتورة الطلب':'Order summary';
    const when=new Date(o.date).toLocaleString(t.locale,{dateStyle:'medium',timeStyle:'short'});
    const rows=o.rows;
    const meta=[
      [t.name,o.name],[t.phone,o.phone],[t.method,o.method==='delivery'?t.delivery:t.pickup],
      [t.address,o.method==='delivery'?o.address:''],[ar?'ملاحظات':'Notes',o.notes]
    ].filter(pair=>pair[1]);
    const paper=el('article','paper');
    const brand=el('header','paper-brand');
    brand.append(el('strong',null,'FORNO'),el('bdi',null,'#'+o.number),el('time',null,when));
    paper.append(brand);
    for(const [k,v] of meta){
      const pair=el('div','bill-pair');
      pair.append(el('span',null,k),el('bdi',null,v));paper.append(pair);
    }
    const count=rows.reduce((n,r)=>n+r.qty,0);
    paper.append(el('h3',null,(ar?'تفاصيل الطلب':'Order details')+'  ('+count+')'));
    for(const r of rows){
      const line=el('div','bill-row'), details=el('div');
      details.append(el('strong',null,r[lang][0]));
      if(r[lang][1])details.append(el('small',null,r[lang][1]));
      details.append(el('bdi','bill-math',r.qty+' × '+money(r.unit)));
      line.append(details,el('bdi','bill-sum',money(r.qty*r.unit)));
      paper.append(line);
    }
    const total=el('div','bill-total');
    total.append(el('span',null,t.total),el('bdi',null,money(o.total)));paper.append(total);
    const note=ar?'هذه نسخة من طلبك. لم يُرسل الطلب إلى المطعم ولم يتم الدفع.':'Order summary only. No order has been sent or payment taken.';
    paper.append(el('p','bill-note',note));
    const text=['FORNO #'+o.number,when,...meta.map(([k,v])=>k+': '+v),
      ...rows.map(r=>r[lang].filter(Boolean).join(' — ')+'\n'+r.qty+' × '+money(r.unit)+' = '+money(r.qty*r.unit)),
      t.total+': '+money(o.total)].join('\n');
    const tools=el('div','bill-tools');
    const action=(label,fn)=>{const b=el('button',null,label);b.type='button';b.onclick=fn;tools.append(b);return b};
    const copy=action(ar?'نسخ الفاتورة':'Copy receipt',async()=>{
      try{await navigator.clipboard.writeText(text);copy.textContent=ar?'تم النسخ':'Copied'}
      catch{let a=billView.querySelector('textarea');if(!a){a=el('textarea');a.readOnly=true;a.rows=7;a.value=text;billView.append(a)} a.focus();a.select()}
    });
    action(ar?'طباعة / PDF':'Print / PDF',()=>window.print());
    action(ar?'العودة إلى السلة':'Back to cart',exitBill);
    billView.replaceChildren(paper,tools);billView.hidden=false;drawer.classList.add('billing');
    $('#cart-title').textContent=title;billView.tabIndex=-1;billView.focus({preventScroll:true});
    $('.drawer-body').scrollTop=0;
  }
  function renderHistory() {
    const list = $('#history-list'); list.replaceChildren();
    if (!history.length) return list.append(el('p', 'fine', T().noHistory));
    for (const o of history.slice(0, 20)) {
      const d = el('div', 'history-item');
      d.append(el('strong', null, new Date(o.date).toLocaleString(T().locale, { dateStyle: 'medium', timeStyle: 'short' })),
        el('span', null, o.items.map(([k, q]) => `${q} × ${MENU[k]?labelFor(k):k}`).join(lang === 'ar' ? '، ' : ', ')),
        el('b', null, money(o.total)));
      if(o.rows){
        const view=el('button','bill-link',lang==='ar'?'عرض الفاتورة':'View receipt');
        view.type='button';view.onclick=()=>showBill(o);d.append(view);
      }
      list.append(d);
    }
  }
  function openCart() { renderCart(); exitBill(); if (itemDialog.open) itemDialog.close(); drawer.showModal(); }
  ['#header-cart', '#mobile-cart'].forEach(s => $(s)?.addEventListener('click', openCart));
  for (const d of [itemDialog, drawer]) d.addEventListener('click', e => { if (e.target === d) d.close(); });

  $$('input[name="service"]').forEach(r => r.addEventListener('change', () => {
    const del = $('input[name="service"]:checked').value === 'delivery';
    $('#address-wrap').hidden = !del; $('#f-address').required = del;
  }));
  $('#checkout').addEventListener('submit', async e => {
    e.preventDefault();
    const items = Object.entries(cart).filter(([k, q]) => MENU[k] && q > 0);
    if (!items.length) return;
    const total = items.reduce((v, [k, q]) => v + MENU[k].price * q, 0);
    const method = $('input[name="service"]:checked').value;
    const order = { date: new Date().toISOString(), items, total, name: $('#f-name').value.trim(), phone: $('#f-phone').value.trim(),
      method, address: $('#f-address').value.trim(), notes: $('#f-notes').value.trim() };
    if(method!=='delivery')order.address='';
    order.number=Date.now().toString(36).toUpperCase();
    order.rows=items.map(([key,qty])=>{
      const p=MENU[key],desc=l=>[p[l][0],p.category==='custom'?p[l][1]:''];
      return {qty,unit:p.price,ar:desc('ar'),en:desc('en')};
    });
    history.unshift(order); history=history.slice(0,20); store.set('forno-orders',history);
    cart={}; saveCart();
    e.target.reset(); $('#address-wrap').hidden=true; $('#f-address').required=false;
    renderCounts();renderCart();updateBadges();showBill(order);
  });

  /* ---------- Language ---------- */
  function applyLanguage(next) {
    lang = next; const t = T();
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t.title;
    const lb = $('#lang-btn'); lb.textContent = t.langLabel; lb.lang = lang === 'ar' ? 'en' : 'ar'; lb.setAttribute('aria-label', t.switchTo);
    $$('[data-i18n]').forEach(n => { const v = t[n.dataset.i18n]; if (typeof v === 'string') n.textContent = v; });
    
    $$('[data-i18n-aria]').forEach(n => n.setAttribute('aria-label', t[n.dataset.i18nAria]));
    $('#qty-minus').setAttribute('aria-label', t.minus); $('#qty-plus').setAttribute('aria-label', t.plus);
    renderTabs(); renderMenu(); renderItem(); renderCart(); renderCounts();
    store.set('forno-language', lang);
    document.dispatchEvent(new CustomEvent('forno:lang', { detail: { lang } }));
  }
  $('#lang-btn').addEventListener('click', () => applyLanguage(lang === 'ar' ? 'en' : 'ar'));

  /* ---------- Header state + nav highlight ---------- */
  const header = $('.site-header');
  const onScroll = () => header.classList.toggle('scrolled', scrollY > 24);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if ('IntersectionObserver' in window) {
    const links = $$('.main-nav a, .mobile-bar a');
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return;
      links.forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + en.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    ['flavors', 'menu'].forEach(id => { const n = document.getElementById(id); if (n) io.observe(n); });
  }

  window.FORNO_APP = { openItem, addToCart, openCart, money: n => money(n), lang: () => lang, refresh: () => { renderMenu(); renderCart(); } };
  $('#year').textContent = new Date().getFullYear();
  for (const k of Object.keys(MENU)) if (MENU[k].hero) { const i = new Image(); i.src = img(k); }
  applyLanguage(lang);
  document.documentElement.classList.add('ready');
})();
