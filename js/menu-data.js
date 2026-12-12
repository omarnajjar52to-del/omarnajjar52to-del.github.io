/* FORNO menu and interface text.
   Edit prices (IQD), names and ingredients here. Ingredients are separated by "|".
   `hero: true` puts a pizza in the oven picker at the top of the page. */
window.FORNO_MENU = {
  margherita: { category: 'pizza', hero: true, rain: 'basil|tomato|mozz', image: 'margherita', price: 12000,
    en: ['Margherita', 'Tomato, mozzarella, basil', 'Tomato sauce|Mozzarella|Fresh basil|Olive oil'],
    ar: ['مارغريتا', 'صلصة الطماطم والموزاريلا والريحان', 'صلصة الطماطم|جبنة موزاريلا|ريحان طازج|زيت زيتون'] },
  pepperoni: { category: 'pizza', hero: true, rain: 'pepperoni|chili|basil', image: 'pepperoni', price: 15000,
    en: ['Hot Pepperoni', 'Pepperoni, mozzarella, chili', 'Tomato sauce|Mozzarella|Pepperoni|Chili flakes|Basil'],
    ar: ['بيتزا بيبروني', 'بيبروني وموزاريلا ولمسة حارة', 'صلصة الطماطم|جبنة موزاريلا|بيبروني|فلفل حار|ريحان'] },
  fourcheese: { category: 'pizza', hero: true, rain: 'cheese|mozz|cheese', image: 'four-cheese', price: 16000,
    en: ['Four Cheese', 'A rich blend of four cheeses', 'Mozzarella|Gorgonzola|Parmesan|Ricotta'],
    ar: ['بيتزا أربع أجبان', 'مزيج غني من أربعة أنواع من الجبن', 'موزاريلا|غورغونزولا|بارميزان|ريكوتا'] },
  chicken: { category: 'pizza', hero: true, rain: 'chicken|cherry|basil', image: 'chicken-pesto', price: 17000,
    en: ['Chicken Pesto', 'Grilled chicken with basil pesto', 'Grilled chicken|Basil pesto|Mozzarella|Cherry tomatoes'],
    ar: ['بيتزا الدجاج والبيستو', 'دجاج مشوي مع صلصة الريحان', 'دجاج مشوي|صلصة البيستو|موزاريلا|طماطم كرزية'] },
  garlic: { category: 'sides', image: 'garlic-bread', price: 6000,
    en: ['Garlic Bread', 'Toasted bread with garlic butter', 'Sourdough bread|Garlic butter|Parsley'],
    ar: ['خبز بالثوم', 'خبز محمّص بزبدة الثوم', 'خبز ساوردو|زبدة الثوم|بقدونس'] },
  mozzsticks: { category: 'sides', image: 'mozzarella-sticks', price: 7500,
    en: ['Mozzarella Sticks', 'Golden outside, all cheese inside', 'Mozzarella|Breadcrumb coating|Herbs'],
    ar: ['أصابع الموزاريلا', 'مقرمشة من الخارج وغنية بالجبن', 'جبنة موزاريلا|تغليفة البقسماط|أعشاب'] },
  caesar: { category: 'salads', image: 'caesar-salad', price: 8000,
    en: ['Caesar Salad', 'Crisp greens and parmesan', 'Romaine lettuce|Parmesan|Croutons|Caesar dressing'],
    ar: ['سلطة سيزر', 'خس طازج وجبنة بارميزان', 'خس روماني|بارميزان|خبز محمّص|صلصة سيزر'] },
  greek: { category: 'salads', image: 'greek-salad', price: 8000,
    en: ['Greek Salad', 'Bright vegetables with feta', 'Tomatoes|Cucumber|Feta|Olives|Red onion'],
    ar: ['سلطة يونانية', 'خضار طازجة مع جبنة الفيتا', 'طماطم|خيار|جبنة فيتا|زيتون|بصل أحمر'] },
  tiramisu: { category: 'desserts', image: 'tiramisu', price: 7000,
    en: ['Tiramisu', 'Coffee, cream and cocoa', 'Coffee-soaked sponge|Mascarpone|Cocoa'],
    ar: ['تيراميسو', 'قهوة وكريمة ولمسة كاكاو', 'بسكويت بالقهوة|كريمة ماسكاربوني|كاكاو'] },
  brownie: { category: 'desserts', image: 'brownie', price: 6000,
    en: ['Chocolate Brownie', 'Deep chocolate flavor', 'Chocolate|Butter|Flour|Cocoa'],
    ar: ['براوني الشوكولاتة', 'طعم شوكولاتة غني', 'شوكولاتة|زبدة|دقيق|كاكاو'] },
  lemonade: { category: 'drinks', image: 'lemonade', price: 5000,
    en: ['Fresh Lemonade', 'Lemon, mint and ice', 'Lemon juice|Mint|Ice|Sugar'],
    ar: ['ليموناضة طازجة', 'ليمون ونعناع وثلج', 'عصير الليمون|نعناع|ثلج|سكر'] }
};

window.FORNO_TEXT = {
  ar: {
    skip: 'انتقل إلى القائمة', navHome: 'الرئيسية', navMenu: 'القائمة', navProcess: 'طريقتنا', navStory: 'قصتنا',
    cart: 'السلة', openCart: 'افتح السلة',
    heroTitle: 'صُنعت<br>بالنار.',
    heroLead: 'عجينة مختمرة على مهل، صلصة طماطم غنية، ومكونات طازجة. تُخبز كل بيتزا عند طلبها وتخرج إليك ساخنة من الفرن.',
    slowmo: 'شاهد بالتصوير البطيء', heroA: 'صُنعت', heroRot: ['بالنار.', 'بالحب.', 'بالصبر.'], intro: ['ساخنة.', 'طازجة.', 'من الفرن.'], mqA: ['بيتزا ساخنة', 'عجينة مختمرة', 'صُنعت بالنار', 'جبنة تمتد'], mqB: ['FORNO', 'من الفرن إليك', 'طازجة دائمًا', 'FORNO'],
    browse: 'تصفح القائمة', pickerLabel: 'اختر بيتزا لتراها في الفرن',
    processTitle: 'من العجين إلى طاولتك',
    step1: 'نترك العجينة تختمر', step1p: 'نمنحها وقتها كاملًا، فتصبح القشرة أخف وأطيب.',
    step2: 'نضع مكونات بسيطة', step2p: 'صلصة طماطم، جبنة طازجة، وريحان. النكهة أولًا.',
    step3: 'نخبزها عند طلبك', step3p: 'لا شيء ينتظر على الرف. تخرج من الفرن إليك مباشرة.',
    menuTitle: 'قائمة الطعام', menuIntro: 'من أول قطعة بيتزا حتى آخر لقمة حلوة. اضغط على أي صنف لترى مكوناته.',
    menuNote: 'القائمة والأسعار تجريبية، بالدينار العراقي.',
    categories: { all: 'الكل', pizza: 'البيتزا', sides: 'المقبلات', salads: 'السلطات', desserts: 'الحلويات', drinks: 'المشروبات' },
    storyTitle: 'البيتزا الطيبة تبدأ بالصبر.',
    storyCopy: 'في فورنو لا نستعجل العجينة. نتركها تأخذ وقتها، ونختار مكونات قليلة وطازجة، ثم نخبز كل بيتزا لتصل إليك بقشرة لها طابعها وطعم تتذكره.',
    storyChips: ['عجينة مختمرة', 'صلصة الطماطم', 'جبنة موزاريلا', 'ريحان طازج'], storyCta: 'اختر بيتزتك',
    footerLine: 'صُنعت بالنار، وقُدّمت بمحبة.', backTop: 'العودة للأعلى',
    ingredients: 'المكونات', quantity: 'الكمية', close: 'إغلاق', add: 'أضف', addN: n => `أضف ${n} إلى السلة`,
    addTo: name => `أضف ${name} إلى السلة`, added: name => `أُضيفت ${name} إلى السلة`, viewCart: 'عرض السلة',
    cartTitle: 'طلبك', total: 'المجموع', empty: 'السلة فارغة. اختر شيئًا من القائمة وسيظهر هنا.', browseMenu: 'تصفح القائمة',
    checkout: 'تفاصيل الطلب', name: 'الاسم', phone: 'رقم الهاتف', method: 'طريقة الاستلام', pickup: 'استلام من المطعم', delivery: 'توصيل',
    address: 'عنوان التوصيل', notes: 'ملاحظات (اختياري)', prepare: 'احفظ الطلب وانسخه',
    disclaimer: 'يُحفظ الطلب على هذا الجهاز فقط ولا يُرسل تلقائيًا إلى المطعم. بعد الحفظ تُنسخ تفاصيله لترسلها بنفسك.',
    copied: 'حُفظ الطلب ونُسخت تفاصيله. ألصقها في رسالة إلى المطعم.', saved: 'حُفظ الطلب. انسخ التفاصيل أدناه وأرسلها إلى المطعم.',
    history: 'طلبات سابقة على هذا الجهاز', noHistory: 'لا توجد طلبات سابقة بعد.', remove: 'حذف', minus: 'إنقاص', plus: 'زيادة',
    currency: 'IQD', locale: 'ar-IQ', title: 'فورنو | بيتزا مخبوزة بالنار', switchTo: 'Switch to English', langLabel: 'EN'
  },
  en: {
    skip: 'Skip to menu', navHome: 'Home', navMenu: 'Menu', navProcess: 'How we bake', navStory: 'Our story',
    cart: 'Cart', openCart: 'Open cart',
    heroTitle: 'Made<br>with fire.',
    slowmo: 'Watch in slow motion', heroA: 'Made', heroRot: ['with fire.', 'with love.', 'with patience.'], intro: ['Hot.', 'Fresh.', 'Fire-baked.'], mqA: ['Hot pizza', 'Slow-risen dough', 'Made with fire', 'Stretchy cheese'], mqB: ['FORNO', 'Oven to you', 'Always fresh', 'FORNO'],
    heroLead: 'Slow-risen dough, rich tomato sauce and fresh ingredients. Every pizza is baked when you order it and leaves the oven hot.',
    browse: 'Browse the menu', pickerLabel: 'Pick a pizza to see it in the oven',
    processTitle: 'From dough to your table',
    step1: 'We let the dough rise', step1p: 'It gets all the time it needs, so the crust turns out lighter and tastier.',
    step2: 'We keep toppings simple', step2p: 'Tomato sauce, fresh cheese and basil. Flavor first.',
    step3: 'We bake it when you order', step3p: 'Nothing waits on a shelf. It goes from the oven straight to you.',
    menuTitle: 'The menu', menuIntro: 'From the first slice to the last sweet bite. Tap any item to see what goes into it.',
    menuNote: 'Sample menu and prices, in Iraqi dinar.',
    categories: { all: 'All', pizza: 'Pizza', sides: 'Sides', salads: 'Salads', desserts: 'Desserts', drinks: 'Drinks' },
    storyTitle: 'Good pizza starts with patience.',
    storyCopy: 'At FORNO we never rush the dough. We give it time, choose a few fresh ingredients, and bake every pizza for a crust with character and a taste you remember.',
    storyChips: ['Slow-risen dough', 'Tomato sauce', 'Mozzarella', 'Fresh basil'], storyCta: 'Choose your pizza',
    footerLine: 'Made with fire. Served with care.', backTop: 'Back to top',
    ingredients: 'Ingredients', quantity: 'Quantity', close: 'Close', add: 'Add', addN: n => `Add ${n} to cart`,
    addTo: name => `Add ${name} to cart`, added: name => `${name} added to cart`, viewCart: 'View cart',
    cartTitle: 'Your order', total: 'Total', empty: 'Your cart is empty. Pick something from the menu and it will show up here.', browseMenu: 'Browse the menu',
    checkout: 'Order details', name: 'Name', phone: 'Phone', method: 'Service', pickup: 'Pickup', delivery: 'Delivery',
    address: 'Delivery address', notes: 'Notes (optional)', prepare: 'Save and copy order',
    disclaimer: 'Orders are saved on this device only and are not sent to the restaurant automatically. After saving, the details are copied so you can send them yourself.',
    copied: 'Order saved and copied. Paste it into a message to the restaurant.', saved: 'Order saved. Copy the details below and send them to the restaurant.',
    history: 'Previous orders on this device', noHistory: 'No previous orders yet.', remove: 'Remove', minus: 'Decrease', plus: 'Increase',
    currency: 'IQD', locale: 'en-IQ', title: 'FORNO | Pizza made with fire', switchTo: 'التبديل إلى العربية', langLabel: 'عربي'
  }
};

/* custom pizzas built in "Your crust, your rules" live on this device */
try {
  const saved = JSON.parse(localStorage.getItem('forno-custom') || '{}');
  for (const [k, v] of Object.entries(saved)) if (/^c_[a-z0-9]+$/.test(k) && v && v.ar && v.en) window.FORNO_MENU[k] = Object.assign(v, { hidden: true, category: 'custom' });
} catch (e) {}
