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

const extendedMenu = {
  "extra0": {
    "category": "pizza",
    "image": "new/0",
    "price": 17000,
    "ar": [
      "دجاج باربكيو",
      "دجاج، بصل أحمر، صوص باربكيو",
      "دجاج|بصل أحمر|صوص باربكيو|موزاريلا"
    ],
    "en": [
      "BBQ Chicken",
      "Chicken, Red onion, BBQ sauce",
      "Chicken|Red onion|BBQ sauce|Mozzarella"
    ]
  },
  "extra1": {
    "category": "pizza",
    "image": "new/1",
    "price": 14000,
    "ar": [
      "بيتزا الخضار",
      "فلفل ملون، زيتون، فطر",
      "فلفل ملون|زيتون|فطر|موزاريلا"
    ],
    "en": [
      "Garden Veggie",
      "Bell peppers, Olives, Mushrooms",
      "Bell peppers|Olives|Mushrooms|Mozzarella"
    ]
  },
  "extra2": {
    "category": "pizza",
    "image": "new/2",
    "price": 20000,
    "ar": [
      "عشاق اللحوم",
      "بيبروني بقري، لحم مفروم، نقانق",
      "بيبروني بقري|لحم مفروم|نقانق|موزاريلا"
    ],
    "en": [
      "Meat Lovers",
      "Beef pepperoni, Ground beef, Sausage",
      "Beef pepperoni|Ground beef|Sausage|Mozzarella"
    ]
  },
  "extra3": {
    "category": "pizza",
    "image": "new/3",
    "price": 18000,
    "ar": [
      "دجاج ألفريدو",
      "دجاج، فطر، صلصة ألفريدو",
      "دجاج|فطر|صلصة ألفريدو|موزاريلا"
    ],
    "en": [
      "Chicken Alfredo",
      "Chicken, Mushrooms, Alfredo sauce",
      "Chicken|Mushrooms|Alfredo sauce|Mozzarella"
    ]
  },
  "extra4": {
    "category": "pizza",
    "image": "new/4",
    "price": 18000,
    "ar": [
      "لحم بالهالبينو",
      "لحم مفروم، هالبينو، فلفل حار",
      "لحم مفروم|هالبينو|فلفل حار|موزاريلا"
    ],
    "en": [
      "Jalapeño Beef",
      "Ground beef, Jalapeños, Chili",
      "Ground beef|Jalapeños|Chili|Mozzarella"
    ]
  },
  "extra5": {
    "category": "pizza",
    "image": "new/5",
    "price": 16000,
    "ar": [
      "هاواي",
      "حبش مدخن، أناناس",
      "حبش مدخن|أناناس|موزاريلا"
    ],
    "en": [
      "Hawaiian",
      "Smoked turkey, Pineapple",
      "Smoked turkey|Pineapple|Mozzarella"
    ]
  },
  "extra6": {
    "category": "pizza",
    "image": "new/6",
    "price": 19000,
    "ar": [
      "فطر وترافل",
      "فطر، صلصة الترافل، بقدونس",
      "فطر|صلصة الترافل|بقدونس|موزاريلا"
    ],
    "en": [
      "Mushroom Truffle",
      "Mushrooms, Truffle sauce, Parsley",
      "Mushrooms|Truffle sauce|Parsley|Mozzarella"
    ]
  },
  "extra7": {
    "category": "pizza",
    "image": "new/7",
    "price": 17500,
    "ar": [
      "دجاج بافلو",
      "دجاج، بافلو حار، رانش",
      "دجاج|بافلو حار|رانش|موزاريلا"
    ],
    "en": [
      "Buffalo Chicken",
      "Chicken, Buffalo sauce, Ranch",
      "Chicken|Buffalo sauce|Ranch|Mozzarella"
    ]
  },
  "extra8": {
    "category": "pizza",
    "image": "new/8",
    "price": 16000,
    "ar": [
      "تونة وذرة",
      "تونة، ذرة حلوة، بصل أحمر",
      "تونة|ذرة حلوة|بصل أحمر|موزاريلا"
    ],
    "en": [
      "Tuna & Corn",
      "Tuna, Sweet corn, Red onion",
      "Tuna|Sweet corn|Red onion|Mozzarella"
    ]
  },
  "extra9": {
    "category": "pizza",
    "image": "new/9",
    "price": 17000,
    "ar": [
      "شاورما دجاج",
      "شاورما دجاج، مخلل، ثومية",
      "شاورما دجاج|مخلل|ثومية|موزاريلا"
    ],
    "en": [
      "Chicken Shawarma",
      "Chicken shawarma, Pickles, Garlic sauce",
      "Chicken shawarma|Pickles|Garlic sauce|Mozzarella"
    ]
  },
  "extra10": {
    "category": "pizza",
    "image": "new/10",
    "price": 18000,
    "ar": [
      "مكسيكانا",
      "لحم مفروم، ذرة، هالبينو، فلفل",
      "لحم مفروم|ذرة|هالبينو|فلفل|موزاريلا"
    ],
    "en": [
      "Mexicana",
      "Ground beef, Corn, Jalapeños, Peppers",
      "Ground beef|Corn|Jalapeños|Peppers|Mozzarella"
    ]
  },
  "extra11": {
    "category": "pizza",
    "image": "new/11",
    "price": 15000,
    "ar": [
      "سبانخ وفيتا",
      "سبانخ، فيتا، زيتون أسود",
      "سبانخ|فيتا|زيتون أسود|موزاريلا"
    ],
    "en": [
      "Spinach & Feta",
      "Spinach, Feta, Black olives",
      "Spinach|Feta|Black olives|Mozzarella"
    ]
  },
  "extra12": {
    "category": "pizza",
    "image": "new/12",
    "price": 22000,
    "ar": [
      "روبيان بالثوم",
      "روبيان، ثوم، بقدونس",
      "روبيان|ثوم|بقدونس|موزاريلا"
    ],
    "en": [
      "Garlic Shrimp",
      "Shrimp, Garlic, Parsley",
      "Shrimp|Garlic|Parsley|Mozzarella"
    ]
  },
  "extra13": {
    "category": "pizza",
    "image": "new/13",
    "price": 19000,
    "ar": [
      "تشيز برغر",
      "لحم بقري، شيدر، مخلل، صوص برغر",
      "لحم بقري|شيدر|مخلل|صوص برغر|موزاريلا"
    ],
    "en": [
      "Cheeseburger",
      "Beef, Cheddar, Pickles, Burger sauce",
      "Beef|Cheddar|Pickles|Burger sauce|Mozzarella"
    ]
  },
  "extra14": {
    "category": "pizza",
    "image": "new/14",
    "price": 17000,
    "ar": [
      "دجاج رانش",
      "دجاج، ذرة حلوة، رانش",
      "دجاج|ذرة حلوة|رانش|موزاريلا"
    ],
    "en": [
      "Chicken Ranch",
      "Chicken, Sweet corn, Ranch",
      "Chicken|Sweet corn|Ranch|Mozzarella"
    ]
  },
  "extra15": {
    "category": "pizza",
    "image": "new/15",
    "price": 16500,
    "ar": [
      "سجق حار",
      "سجق حار، فلفل أخضر",
      "سجق حار|فلفل أخضر|موزاريلا"
    ],
    "en": [
      "Spicy Sujuk",
      "Spicy sujuk, Green peppers",
      "Spicy sujuk|Green peppers|Mozzarella"
    ]
  },
  "extra16": {
    "category": "pizza",
    "image": "new/16",
    "price": 20000,
    "ar": [
      "بوراتا وريحان",
      "بوراتا، طماطم، ريحان",
      "بوراتا|طماطم|ريحان|موزاريلا"
    ],
    "en": [
      "Burrata & Basil",
      "Burrata, Tomatoes, Basil",
      "Burrata|Tomatoes|Basil|Mozzarella"
    ]
  },
  "extra17": {
    "category": "pizza",
    "image": "new/17",
    "price": 16500,
    "ar": [
      "حبش مدخن",
      "حبش مدخن، فطر، زيتون أسود",
      "حبش مدخن|فطر|زيتون أسود|موزاريلا"
    ],
    "en": [
      "Smoked Turkey",
      "Smoked turkey, Mushrooms, Black olives",
      "Smoked turkey|Mushrooms|Black olives|Mozzarella"
    ]
  },
  "extra18": {
    "category": "sides",
    "image": "new/18",
    "price": 4000,
    "ar": [
      "بطاطا مقلية",
      "بطاطا مقرمشة، ملح",
      "بطاطا مقرمشة|ملح"
    ],
    "en": [
      "French Fries",
      "Crispy potatoes, Salt",
      "Crispy potatoes|Salt"
    ]
  },
  "extra19": {
    "category": "sides",
    "image": "new/19",
    "price": 5000,
    "ar": [
      "بطاطا ودجز",
      "بطاطا بالقشر، بابريكا، أعشاب",
      "بطاطا بالقشر|بابريكا|أعشاب"
    ],
    "en": [
      "Potato Wedges",
      "Skin-on potatoes, Paprika, Herbs",
      "Skin-on potatoes|Paprika|Herbs"
    ]
  },
  "extra20": {
    "category": "sides",
    "image": "new/20",
    "price": 5500,
    "ar": [
      "حلقات البصل",
      "بصل، تغليفة مقرمشة",
      "بصل|تغليفة مقرمشة"
    ],
    "en": [
      "Onion Rings",
      "Onion, Crunchy coating",
      "Onion|Crunchy coating"
    ]
  },
  "extra21": {
    "category": "sides",
    "image": "new/21",
    "price": 10000,
    "ar": [
      "أجنحة بافلو",
      "أجنحة دجاج، صلصة بافلو حارة",
      "أجنحة دجاج|صلصة بافلو حارة"
    ],
    "en": [
      "Buffalo Wings",
      "Chicken wings, Spicy buffalo sauce",
      "Chicken wings|Spicy buffalo sauce"
    ]
  },
  "extra22": {
    "category": "sides",
    "image": "new/22",
    "price": 9500,
    "ar": [
      "ستربس دجاج",
      "شرائح دجاج، تغليفة متبلة",
      "شرائح دجاج|تغليفة متبلة"
    ],
    "en": [
      "Chicken Tenders",
      "Chicken strips, Seasoned breading",
      "Chicken strips|Seasoned breading"
    ]
  },
  "extra23": {
    "category": "sides",
    "image": "new/23",
    "price": 7500,
    "ar": [
      "بطاطا شيدر",
      "بطاطا مقلية، شيدر، هالبينو",
      "بطاطا مقلية|شيدر|هالبينو"
    ],
    "en": [
      "Cheddar Fries",
      "Fries, Cheddar sauce, Jalapeños",
      "Fries|Cheddar sauce|Jalapeños"
    ]
  },
  "extra24": {
    "category": "salads",
    "image": "new/24",
    "price": 6500,
    "ar": [
      "فتوش",
      "خس، خيار، طماطم، خبز محمّص، سماق",
      "خس|خيار|طماطم|خبز محمّص|سماق"
    ],
    "en": [
      "Fattoush",
      "Lettuce, Cucumber, Tomatoes, Crisp pita, Sumac",
      "Lettuce|Cucumber|Tomatoes|Crisp pita|Sumac"
    ]
  },
  "extra25": {
    "category": "salads",
    "image": "new/25",
    "price": 8500,
    "ar": [
      "جرجير وبارميزان",
      "جرجير، طماطم كرزية، بارميزان",
      "جرجير|طماطم كرزية|بارميزان"
    ],
    "en": [
      "Rocket & Parmesan",
      "Rocket, Cherry tomatoes, Parmesan",
      "Rocket|Cherry tomatoes|Parmesan"
    ]
  },
  "extra26": {
    "category": "salads",
    "image": "new/26",
    "price": 7000,
    "ar": [
      "سلطة المعكرونة",
      "معكرونة، ذرة، جزر، بازلاء، مايونيز",
      "معكرونة|ذرة|جزر|بازلاء|مايونيز"
    ],
    "en": [
      "Pasta Salad",
      "Pasta, Corn, Carrots, Peas, Mayonnaise",
      "Pasta|Corn|Carrots|Peas|Mayonnaise"
    ]
  },
  "extra27": {
    "category": "desserts",
    "image": "new/27",
    "price": 8000,
    "ar": [
      "تشيز كيك الفراولة",
      "جبنة كريمية، بسكويت، فراولة",
      "جبنة كريمية|بسكويت|فراولة"
    ],
    "en": [
      "Strawberry Cheesecake",
      "Cream cheese, Biscuit base, Strawberries",
      "Cream cheese|Biscuit base|Strawberries"
    ]
  },
  "extra28": {
    "category": "desserts",
    "image": "new/28",
    "price": 8500,
    "ar": [
      "لافا كيك",
      "كيك شوكولاتة، قلب شوكولاتة ذائب",
      "كيك شوكولاتة|قلب شوكولاتة ذائب"
    ],
    "en": [
      "Lava Cake",
      "Chocolate cake, Molten chocolate centre",
      "Chocolate cake|Molten chocolate centre"
    ]
  },
  "extra29": {
    "category": "desserts",
    "image": "new/29",
    "price": 4500,
    "ar": [
      "كوكيز الشوكولاتة",
      "قطعتان من الكوكيز، رقائق شوكولاتة",
      "قطعتان من الكوكيز|رقائق شوكولاتة"
    ],
    "en": [
      "Chocolate Chip Cookies",
      "Two cookies, Chocolate chips",
      "Two cookies|Chocolate chips"
    ]
  },
  "extra30": {
    "category": "desserts",
    "image": "new/30",
    "price": 7500,
    "ar": [
      "وافل بلجيكي",
      "وافل ذهبي، صوص شوكولاتة",
      "وافل ذهبي|صوص شوكولاتة"
    ],
    "en": [
      "Belgian Waffle",
      "Golden waffle, Chocolate sauce",
      "Golden waffle|Chocolate sauce"
    ]
  },
  "extra31": {
    "category": "drinks",
    "image": "new/31",
    "price": 5000,
    "ar": [
      "عصير برتقال",
      "برتقال طازج، ثلج",
      "برتقال طازج|ثلج"
    ],
    "en": [
      "Orange Juice",
      "Fresh oranges, Ice",
      "Fresh oranges|Ice"
    ]
  },
  "extra32": {
    "category": "drinks",
    "image": "new/32",
    "price": 6500,
    "ar": [
      "موهيتو فراولة",
      "فراولة، نعناع، ليمون، صودا",
      "فراولة|نعناع|ليمون|صودا"
    ],
    "en": [
      "Strawberry Mojito",
      "Strawberries, Mint, Lime, Soda",
      "Strawberries|Mint|Lime|Soda"
    ]
  },
  "extra33": {
    "category": "drinks",
    "image": "new/33",
    "price": 6500,
    "ar": [
      "سموذي مانجو",
      "مانجو، ثلج مجروش",
      "مانجو|ثلج مجروش"
    ],
    "en": [
      "Mango Smoothie",
      "Mango, Crushed ice",
      "Mango|Crushed ice"
    ]
  },
  "extra34": {
    "category": "drinks",
    "image": "new/34",
    "price": 5500,
    "ar": [
      "آيس لاتيه",
      "إسبريسو، حليب، ثلج",
      "إسبريسو|حليب|ثلج"
    ],
    "en": [
      "Iced Latte",
      "Espresso, Milk, Ice",
      "Espresso|Milk|Ice"
    ]
  },
  "extra35": {
    "category": "drinks",
    "image": "new/35",
    "price": 7500,
    "ar": [
      "ميلك شيك شوكولاتة",
      "آيس كريم شوكولاتة، حليب، كريمة",
      "آيس كريم شوكولاتة|حليب|كريمة"
    ],
    "en": [
      "Chocolate Shake",
      "Chocolate ice cream, Milk, Whipped cream",
      "Chocolate ice cream|Milk|Whipped cream"
    ]
  }
};
window.FORNO_MENU=Object.fromEntries(['pizza','sides','salads','desserts','drinks'].flatMap(c=>Object.entries({...window.FORNO_MENU,...extendedMenu}).filter(([,v])=>v.category===c)));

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
    menuTitle: 'قائمة الطعام', menuIntro: 'اختَر صنفك وشوف مكوّناته.',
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
    address: 'عنوان التوصيل', notes: 'ملاحظات (اختياري)', prepare: 'إكمال الطلب وعرض الفاتورة',
    disclaimer: 'يُحفظ الطلب على هذا الجهاز فقط ولا يُرسل تلقائيًا إلى المطعم.',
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
    menuTitle: 'The menu', menuIntro: 'Pick a dish to see its ingredients.',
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
    address: 'Delivery address', notes: 'Notes (optional)', prepare: 'Finish and view receipt',
    disclaimer: 'Orders are saved on this device only and are not sent to the restaurant automatically.',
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
