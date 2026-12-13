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
  const img = (key, small) => `assets/${MENU[key].image}${small ? '-sm' : ''}.webp`;
  const money = n => new Intl.NumberFormat('en-US').format(n) + ' IQD';
  const saveCart = () => store.set('forno-cart', cart);
  const cartCount = () => Object.values(cart).reduce((a, b) => a + b, 0);

  let ovenKey = 'margherita';
  /* ---------- Menu ---------- */
  function renderTabs() {
    const tabs = $('#tabs'); tabs.replaceChildren();
    for (const [key, label] of Object.entries(T().categories)) {
      const b = el('button', 'tab', label);
      b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(key === category));
      b.setAttribute('aria-controls', 'menu-grid');
      b.addEventListener('click', () => { category = key; renderTabs(); renderMenu(); });
      tabs.append(b);
    }
  }
  function renderMenu() {
    const grid = $('#menu-grid'); grid.replaceChildren();
    for (const [key, p] of Object.entries(MENU)) {
      if (p.hidden || (category !== 'all' && p.category !== category)) continue;
      const [name, desc] = info(key);
      const card = el('article', 'dish'); card.style.setProperty('--i', grid.children.length); card.dataset.key = key;
      const open = el('button', 'dish-open'); open.type = 'button';
      open.setAttribute('aria-label', name);
      open.addEventListener('click', () => openItem(key));
      const plate = el('div', 'dish-plate'); const im = el('img'); im.src = img(key, true); im.alt = ''; im.loading = 'lazy'; plate.append(im);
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
  let choice;
  function customUI(){
    const host=$('#personal');
    host.replaceChildren();
    host.hidden=MENU[itemKey].category!=='pizza';
    if(host.hidden)return;
    const {SIZES,CRUSTS,EXTRAS,TS}=window.pizzaOptions, labels=TS[lang];
    const ar=lang==='ar';
    host.append(el('h3',null,ar?'اصنع بيتزتك':'Make it yours'));
    function group(title,field,items){
      const fs=el('fieldset',field);
      fs.append(el('legend',null,title));
      items.forEach(({id,name,price,photo})=>{
        const multi=choice[field] instanceof Set;
        const label=el('label'),input=el('input');
        input.type=multi?'checkbox':'radio';input.name='personal-'+field; input.value=id;
        input.checked=multi?choice[field].has(id):choice[field]===id;
        input.onchange=()=>{
          if(multi) choice[field][input.checked?'add':'delete'](id);
          else choice[field]=id;
          updatePrice();
        };
        label.append(input);
        if(photo){const pic=el('img');pic.src='assets/'+photo+'.webp';pic.alt='';label.append(pic)}
        label.append(el('span',null,name));
        if(price)label.append(el('small',null,(price>0?'+':'')+money(price)));
        fs.append(label);
      });
      host.append(fs);
    }
    group(labels.stSize,'size',SIZES.map(s=>({id:s.id,name:labels.sizes[s.id]+' '+s.cm+(ar?' سم':' cm'),price:s.d})));
    group(labels.stCrust,'crust',CRUSTS.map(c=>({id:c.id,name:labels.crusts[c.id],price:c.p})));
    group(ar?'المكونات · ألغِ تحديد ما لا تريده':'Ingredients · uncheck to remove','keep',info(itemKey)[2].split('|').map((name,id)=>({name,id})));
    group(labels.stExtra,'extras',EXTRAS.map(x=>({id:x.id,name:labels.extras[x.id],photo:x.id,price:x.p})));
  }
  function unitPrice(){
    const base=MENU[itemKey].price;
    if(MENU[itemKey].category!=='pizza')return base;
    const {SIZES,CRUSTS,EXTRAS}=window.pizzaOptions;
    return base+SIZES.find(i=>i.id===choice.size).d+CRUSTS.find(i=>i.id===choice.crust).p+EXTRAS.reduce((n,x)=>n+(choice.extras.has(x.id)?x.p:0),0);
  }
  function updatePrice(){
    $('#qty-out').value=qty;
    $('#item-add').textContent=T().addN(qty)+' · '+money(unitPrice()*qty);
  }
  function selectedKey(){
    const p=MENU[itemKey],c=choice;
    if(p.category!=='pizza')return itemKey;
    const {SIZES,TS}=window.pizzaOptions;
    const removed=p.en[2].split('|').map((_,i)=>i).filter(i=>!c.keep.has(i));
    if(!removed.length&&!c.extras.size&&c.size==='m'&&c.crust==='classic')return itemKey;
    const extra=[...c.extras].sort();
    const key='c_p'+itemKey+'z'+c.size+c.crust+'z'+removed.join('x')+'z'+extra.join('x');
    const result={category:'custom',hidden:true,image:p.image,price:unitPrice()};
    for(const l of ['ar','en']){
      const t=TS[l],names=p[l][2].split('|');
      const d=[SIZES.find(s=>s.id===c.size).cm+(l==='ar'?' سم':' cm'),t.crusts[c.crust],...removed.map(i=>(l==='ar'?'بدون ':'No ')+names[i]),...extra.map(x=>'+ '+t.extras[x])];
      result[l]=[p[l][0]+' '+t.yours,d.join(' · '),d.join('|')];
    }
    MENU[key]=result; store.set('forno-custom',{...store.get('forno-custom',{}),[key]:result});
    return key;
  }
  function labelFor(k){return info(k)[0]+(MENU[k].category==='custom'?' — '+info(k)[1]:'')}
  function renderItem() {
    if (!itemKey) return;
    const [name, desc, ingr] = info(itemKey);
    $('#item-img').src = img(itemKey); $('#item-img').alt = name;
    $('#item-cat').textContent = T().categories[MENU[itemKey].category];
    $('#item-name').textContent = name; $('#item-desc').textContent = desc;
    const ul = $('#item-ingredients'); ul.replaceChildren(...ingr.split('|').map(x => el('li', null, x)));
    ul.hidden=MENU[itemKey].category==='pizza';ul.previousElementSibling.hidden=ul.hidden;
    customUI();
    updatePrice();

  }
  function openItem(key) { itemKey = key; qty = 1; choice={size:'m',crust:'classic',extras:new Set(),keep:new Set(info(key)[2].split('|').map((_,i)=>i))}; renderItem(); itemDialog.showModal(); itemDialog.scrollTop=0; }
  $('#qty-minus').addEventListener('click', () => { qty = Math.max(1, qty - 1); updatePrice(); });
  $('#qty-plus').addEventListener('click', () => { qty = Math.min(30, qty + 1); updatePrice(); });
  $('#item-add').addEventListener('click', () => { addToCart(selectedKey(), qty, $('#item-img')); itemDialog.close(); });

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
      main.append(el('strong', null, labelFor(key)), el('span', null, money(MENU[key].price * q)));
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
  function renderHistory() {
    const list = $('#history-list'); list.replaceChildren();
    if (!history.length) return list.append(el('p', 'fine', T().noHistory));
    for (const o of history.slice(0, 8)) {
      const d = el('div', 'history-item');
      d.append(el('strong', null, new Date(o.date).toLocaleString(T().locale, { dateStyle: 'medium', timeStyle: 'short' })),
        el('span', null, o.items.map(([k, q]) => `${q} × ${MENU[k]?labelFor(k):k}`).join(lang === 'ar' ? '، ' : ', ')),
        el('b', null, money(o.total)));
      list.append(d);
    }
  }
  function openCart() { renderCart(); $('#order-result').hidden = true; if (itemDialog.open) itemDialog.close(); drawer.showModal(); }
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
    const t = T();
    const text = [
      `FORNO · ${new Date(order.date).toLocaleString(t.locale)}`,
      ...items.map(([k, q]) => `${q} × ${labelFor(k)} — ${money(MENU[k].price * q)}`),
      `${t.total}: ${money(total)}`, `${t.name}: ${order.name}`, `${t.phone}: ${order.phone}`,
      `${t.method}: ${method === 'delivery' ? t.delivery : t.pickup}`,
      order.address && `${t.address}: ${order.address}`, order.notes && `${t.notes}: ${order.notes}`
    ].filter(Boolean).join('\n');
    history.unshift(order); history = history.slice(0, 20); store.set('forno-orders', history);
    cart = {}; saveCart();
    let copied = false; try { await navigator.clipboard.writeText(text); copied = true; } catch {}
    e.target.reset(); $('#address-wrap').hidden = true; $('#f-address').required = false;
    renderCounts(); renderCart(); updateBadges();
    const res = $('#order-result'); res.hidden = false;
    const ta = el('textarea'); ta.readOnly = true; ta.value = text; ta.rows = 6; ta.dir = 'auto';
    res.replaceChildren(el('p', null, copied ? t.copied : t.saved), ta);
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
    ['flavors', 'menu', 'build'].forEach(id => { const n = document.getElementById(id); if (n) io.observe(n); });
  }

  window.FORNO_APP = { openItem, addToCart, openCart, money: n => money(n), lang: () => lang, refresh: () => { renderMenu(); renderCart(); } };
  $('#year').textContent = new Date().getFullYear();
  for (const k of Object.keys(MENU)) if (MENU[k].hero) { const i = new Image(); i.src = img(k); }
  applyLanguage(lang);
  document.documentElement.classList.add('ready');
})();
