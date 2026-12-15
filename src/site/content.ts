// All copy for the Furn Zaatar demo. `ar` is typed as `typeof en`, so both languages keep the same shape.

export const categories = ['manakeesh', 'kaak', 'pastries', 'sweets', 'drinks'] as const;
export type CategoryId = (typeof categories)[number];

export type ArtKind =
  | 'man-zaatar'
  | 'man-cheese'
  | 'man-half'
  | 'man-muhammara'
  | 'kaak'
  | 'kaak-egg'
  | 'taboon'
  | 'fatayer'
  | 'croissant'
  | 'sambousek'
  | 'maamoul'
  | 'knafeh'
  | 'baklava'
  | 'tea'
  | 'coffee'
  | 'lemonade';

/** Language-independent menu data (prices in JOD). */
export const menuItems = [
  { id: 'zaatar', cat: 'manakeesh', price: 0.5, art: 'man-zaatar', plate: '#e9dcae' },
  { id: 'cheese', cat: 'manakeesh', price: 1.0, art: 'man-cheese', plate: '#f0d9b5' },
  { id: 'half', cat: 'manakeesh', price: 0.85, art: 'man-half', plate: '#e6dcb8' },
  { id: 'muhammara', cat: 'manakeesh', price: 0.9, art: 'man-muhammara', plate: '#f1d3bd' },
  { id: 'kaak', cat: 'kaak', price: 0.35, art: 'kaak', plate: '#efdcb8' },
  { id: 'kaakEgg', cat: 'kaak', price: 1.25, art: 'kaak-egg', plate: '#e9dcae' },
  { id: 'taboon', cat: 'kaak', price: 0.4, art: 'taboon', plate: '#f0d9b5' },
  { id: 'fatayer', cat: 'pastries', price: 1.2, art: 'fatayer', plate: '#e6dcb8' },
  { id: 'croissant', cat: 'pastries', price: 1.1, art: 'croissant', plate: '#efdcb8' },
  { id: 'sambousek', cat: 'pastries', price: 1.5, art: 'sambousek', plate: '#f1d3bd' },
  { id: 'maamoul', cat: 'sweets', price: 2.5, art: 'maamoul', plate: '#f0d9b5' },
  { id: 'knafeh', cat: 'sweets', price: 1.75, art: 'knafeh', plate: '#e6dcb8' },
  { id: 'baklava', cat: 'sweets', price: 3.5, art: 'baklava', plate: '#efdcb8' },
  { id: 'tea', cat: 'drinks', price: 0.5, art: 'tea', plate: '#f1d3bd' },
  { id: 'coffee', cat: 'drinks', price: 0.75, art: 'coffee', plate: '#e9dcae' },
  { id: 'lemonade', cat: 'drinks', price: 1.25, art: 'lemonade', plate: '#f0d9b5' },
] as const satisfies readonly { id: string; cat: CategoryId; price: number; art: ArtKind; plate: string }[];

export type ItemId = (typeof menuItems)[number]['id'];

/**
 * Opening hours in minutes after midnight, indexed by JS weekday (0 = Sunday).
 * Friday closes for the midday prayer.
 */
export const schedule: [number, number][][] = [
  [[360, 1260]], // Sun
  [[360, 1260]], // Mon
  [[360, 1260]], // Tue
  [[360, 1260]], // Wed
  [[360, 1260]], // Thu
  [
    [360, 690],
    [810, 1260],
  ], // Fri
  [[360, 1260]], // Sat
];

export type OptionRule = { sizes: { id: string; delta: number }[]; extras: { id: string; delta: number }[] };

/** Customisation choices per category. Price deltas are in JOD and added to the base price. */
export const optionRules: Partial<Record<CategoryId, OptionRule>> = {
  manakeesh: {
    sizes: [
      { id: 'regular', delta: 0 },
      { id: 'large', delta: 0.3 },
    ],
    extras: [
      { id: 'oil', delta: 0.1 },
      { id: 'cheese', delta: 0.5 },
      { id: 'muhammara', delta: 0.4 },
      { id: 'tomatoMint', delta: 0.25 },
    ],
  },
  kaak: {
    sizes: [],
    extras: [
      { id: 'labneh', delta: 0.4 },
      { id: 'zaatarOil', delta: 0.1 },
    ],
  },
  drinks: {
    sizes: [
      { id: 'small', delta: 0 },
      { id: 'large', delta: 0.25 },
    ],
    extras: [],
  },
};

/** Delivery rules: fee in JOD per Amman area, and the minimum order for delivery. */
export const delivery = {
  minOrder: 5,
  areas: [
    { id: 'weibdeh', fee: 0.5 },
    { id: 'jabalAmman', fee: 1 },
    { id: 'abdali', fee: 1.5 },
    { id: 'shmeisani', fee: 1.5 },
    { id: 'sweifieh', fee: 1.5 },
    { id: 'abdoun', fee: 2 },
    { id: 'khalda', fee: 2.5 },
  ],
};

const en = {
  brand: 'Furn Zaatar',
  brandSub: 'Wood-fired · Weibdeh',
  homeAria: 'Furn Zaatar, home',
  skip: 'Skip to content',
  navLabel: 'Main navigation',
  nav: { home: 'Home', menu: 'Menu', story: 'Our story', visit: 'Visit' },
  menuToggle: 'Menu',
  menuToggleClose: 'Close',
  cartBtn: 'Basket',
  cartAria: 'Basket {n} — open',
  status: {
    open: 'Oven’s open',
    closed: 'Oven’s resting',
    until: 'until {t}',
    opens: 'opens {t}',
    opensTomorrow: 'opens tomorrow {t}',
    prayer: 'Friday prayer break · back {t}',
  },
  days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],

  home: {
    eyebrow: 'Wood-fired since 1987 · Jabal Al-Weibdeh, Amman',
    titleA: 'Zaatar, dough',
    titleB: '& a very',
    titleEm: 'hot oven.',
    lede: 'Since six this morning we’ve been sliding manakeesh into a wood-fired oven that runs at 400°. Order ahead, skip the Friday queue, and pick yours up still crackling.',
    ctaPrimary: 'Order for pickup',
    ctaSecondary: 'How we bake',
    heroAlt: 'Illustration of a domed brick oven with flames inside and a zaatar manousheh on a wooden peel',
    stamp: 'WOOD-FIRED • JABAL AL-WEIBDEH • SINCE 1987 • ',
    facts: [
      { n: '400°', l: 'on the oven floor' },
      { n: '90 sec', l: 'from peel to paper' },
      { n: '06:00', l: 'first tray, every day' },
    ],
    ticker: ['Zaatar & oil', 'Akkawi cheese', 'Muhammara', 'Sesame ka’ak', 'Nabulsi knafeh', 'Sage tea', 'Date ma’amoul'],
    specialsKicker: 'Out of the oven today',
    specialsTitle: 'Today’s trays',
    specialsNote: 'Baked in small batches. When the tray’s empty, it’s empty.',
    specials: [
      { id: 'muhammara', note: 'Rami’s pick this week' },
      { id: 'kaakEgg', note: 'Usually gone by 10' },
      { id: 'knafeh', note: 'Warm from 4 pm' },
    ],
    allMenu: 'See the full menu',
    ovenKicker: 'The oven',
    ovenTitle: 'Built by hand in 1987. It hasn’t fully cooled since.',
    ovenBody:
      'Abu Khalil laid every brick himself, with clay from Ma’an and a dome he swore was the right shape for zaatar. His grandson Rami still lights it at 4:30 every morning with olive and oak wood.',
    ovenStatN: '4:30',
    ovenStatL: 'fire lit every morning',
    ovenLink: 'Read the whole story',
    hoursKicker: 'Hours',
    hoursTitle: 'From 6 am, until the dough runs out.',
    hoursLines: ['Saturday – Thursday · 06:00 – 21:00', 'Friday · 06:00 – 11:30 & 13:30 – 21:00'],
    visitKicker: 'Find us',
    visitTitle: 'Up the Sumac Stairs. Follow the smoke.',
    visitBody:
      'Two minutes’ walk from Paris Circle, where the stairs meet Al-Bustan Street. Look for the green door, and the queue.',
    visitLink: 'Plan your visit',
  },

  menu: {
    kicker: 'Order for pickup',
    title: 'The menu',
    lede: 'Everything is baked to order in the wood oven. Pick what you like, choose a pickup time, and we’ll have it wrapped in paper when you arrive.',
    tabsLabel: 'Menu categories',
    cats: {
      manakeesh: 'Manakeesh',
      kaak: 'Ka’ak & bread',
      pastries: 'Pastries',
      sweets: 'Sweets',
      drinks: 'Drinks',
    },
    catNotes: {
      manakeesh: 'Hand-stretched, 90 seconds at 400°.',
      kaak: 'Sesame-crusted, from the first tray at 6.',
      pastries: 'Folded, filled and blistered.',
      sweets: 'From Teta Najwa’s notebook.',
      drinks: 'Something hot (or cold) to go with it.',
    },
    items: {
      zaatar: {
        name: 'Zaatar & olive oil',
        desc: 'Our house zaatar of Ajloun thyme, sumac and toasted sesame, with plenty of oil.',
        tag: 'Bestseller',
      },
      cheese: {
        name: 'Akkawi cheese',
        desc: 'Soaked overnight so it’s mild, then baked until it blisters and pulls.',
        tag: '',
      },
      half: {
        name: 'Half & half',
        desc: 'Zaatar on one side, cheese on the other, for people who can’t decide.',
        tag: '',
      },
      muhammara: {
        name: 'Muhammara & walnut',
        desc: 'Roasted red pepper, pomegranate molasses, walnuts and a little heat.',
        tag: 'Spicy',
      },
      kaak: {
        name: 'Sesame ka’ak',
        desc: 'The long Jerusalem-style ring, crusted in sesame. Comes with a twist of zaatar.',
        tag: '',
      },
      kaakEgg: {
        name: 'Ka’ak, egg & zaatar',
        desc: 'Warm ka’ak, a soft-boiled egg, zaatar and a wedge of tomato. Breakfast, sorted.',
        tag: 'Breakfast',
      },
      taboon: {
        name: 'Taboon loaf',
        desc: 'Dimpled flatbread baked on hot river stones. Made for tearing.',
        tag: 'Vegan',
      },
      fatayer: {
        name: 'Spinach fatayer (3)',
        desc: 'Lemony spinach, onion and sumac in little hand-pinched triangles.',
        tag: 'Vegan',
      },
      croissant: {
        name: 'Zaatar croissant',
        desc: 'Laminated with butter and zaatar oil. Flaky, a bit messy, worth it.',
        tag: 'New',
      },
      sambousek: {
        name: 'Cheese sambousek (4)',
        desc: 'Half-moons of white cheese, parsley and nigella seeds.',
        tag: '',
      },
      maamoul: {
        name: 'Date ma’amoul (6)',
        desc: 'Semolina shells pressed in Teta’s wooden moulds, filled with Medjool dates.',
        tag: '',
      },
      knafeh: {
        name: 'Nabulsi knafeh slice',
        desc: 'Stretchy Nabulsi cheese under crisp semolina, orange-blossom syrup, pistachio.',
        tag: 'Bestseller',
      },
      baklava: {
        name: 'Pistachio baklava (250 g)',
        desc: 'Forty layers, Aleppo pistachios, not too sweet. Boxed to take home.',
        tag: 'Gift box',
      },
      tea: {
        name: 'Sage tea',
        desc: 'Black tea in a small glass with fresh sage from the hills.',
        tag: '',
      },
      coffee: {
        name: 'Cardamom coffee',
        desc: 'Arabic coffee, medium roast, with a generous pinch of cardamom.',
        tag: '',
      },
      lemonade: {
        name: 'Lemon & mint',
        desc: 'Blended lemonade with fresh mint. Very green, very cold.',
        tag: '',
      },
    },
    add: 'Add',
    added: 'Added',
    addAria: 'Add {name} to basket',
    qty: 'Quantity',
    dec: 'One less',
    inc: 'One more',
    inBasket: '{n} in your basket',
    currency: 'JOD',
    viewBasket: 'View basket',
    allergens:
      'Everything is made in one small kitchen with sesame, nuts, dairy and wheat. Ask us anything; we’ll tell you what’s in it.',
  },

  cart: {
    title: 'Your basket',
    close: 'Close basket',
    empty: 'Your basket is empty. The oven isn’t.',
    emptyCta: 'Browse the menu',
    remove: 'Remove {name}',
    subtotal: 'Subtotal',
    payNote: 'Pay at the counter when you collect, cash or card.',
    pickup: 'Pickup time',
    asap: 'As soon as it’s ready (~15 min)',
    today: 'Today',
    tomorrow: 'Tomorrow',
    closedNote: 'The oven is resting right now, so pick a time after we reopen.',
    name: 'Your name',
    namePh: 'e.g. Lina',
    phone: 'Mobile number',
    phonePh: '\u2066079\u00a0123\u00a04567\u2069',
    phoneHint: 'Jordanian mobile, so we can tell you when it’s out of the oven.',
    errName: 'We need a name to write on the bag.',
    errPhone: 'That doesn’t look like a Jordanian mobile number (07X XXX XXXX).',
    submit: 'Order on WhatsApp',
    modeLegend: 'How do you want it?',
    pickupMode: 'Pickup',
    deliveryMode: 'Delivery',
    area: 'Delivery area',
    address: 'Street and building',
    addressPh: 'e.g. Al-Bustan St., building 12, floor 2',
    errAddress: 'Add a street or building so the driver can find you.',
    deliveryTime: 'Delivery time',
    asapDelivery: 'As soon as it’s ready (~45 min)',
    fee: 'Delivery fee',
    total: 'Total',
    minNote: 'Delivery starts at {min}. You need {more} more.',
    placing: 'Sending…',
  },

  order: {
    noticeTitle: 'Your order is ready to send',
    noticeBody:
      'On the live site this button opens WhatsApp with the message below, addressed to the bakery’s phone. This is a demo, so nothing is sent and nobody will bake it (sorry).',
    greeting: 'Hi Furn Zaatar! New pickup order:',
    name: 'Name',
    phone: 'Phone',
    pickup: 'Pickup',
    subtotal: 'Subtotal',
    foot: 'I’ll pay at the counter. Thank you!',
  },

  options: {
    sizeLabel: 'Size',
    extrasLabel: 'Extras',
    qtyLabel: 'Quantity',
    addTo: 'Add · {price}',
    update: 'Price updates as you choose.',
    added: '{name} added to your basket.',
    sizeNames: { regular: 'Regular', large: 'Large', small: 'Small' },
    extraNames: { oil: 'Extra zaatar oil', cheese: 'Extra akkawi', muhammara: 'Muhammara', tomatoMint: 'Tomato and mint', labneh: 'Labneh', zaatarOil: 'Zaatar and oil dip' },
  },

  delivery: {
    areas: {
      weibdeh: 'Jabal Al-Weibdeh',
      jabalAmman: 'Jabal Amman',
      abdali: 'Abdali',
      shmeisani: 'Shmeisani',
      sweifieh: 'Sweifieh',
      abdoun: 'Abdoun',
      khalda: 'Khalda',
    },
    feeLine: 'Delivery to {area}: {fee}',
  },

  orderView: {
    kicker: 'Order status',
    title: 'Your order',
    lede: 'Follow your order from the oven to the bag. Nothing leaves the bakery until you send it on WhatsApp.',
    emptyTitle: 'No order yet',
    emptyBody: 'Once you send an order, its progress shows up here.',
    emptyCta: 'Browse the menu',
    code: 'Order {code}',
    placed: 'Placed at {t}',
    pickupAt: 'Pickup: {t}',
    deliveryAt: 'Delivery: {t}',
    modePickup: 'Pickup at the counter',
    modeDelivery: 'Delivery to {area}',
    stagesPickup: ['Received', 'In the oven', 'Ready for pickup', 'Collected'],
    stagesDelivery: ['Received', 'In the oven', 'On its way', 'Delivered'],
    left: 'About {m} min to go',
    done: 'All done. Thank you!',
    items: 'Your items',
    sendAgain: 'Send to WhatsApp',
    sendNote: 'This opens WhatsApp with your order ready. You press send there.',
    clear: 'Clear this order',
    clearConfirm: 'Tap again to clear',
  },

  notFound: {
    kicker: 'Error 404',
    title: 'This page didn’t come out of the oven.',
    body: 'We can’t find that page. Try the menu, or head back home.',
    home: 'Back to home',
    menu: 'See the menu',
  },

  story: {
    kicker: 'Our story',
    title: 'Three things',
    titleEm: 'and a fire.',
    lede: 'Furn Zaatar started as a neighbourhood oven: you brought your own dough and zaatar, and Abu Khalil baked it for a few piasters. Almost forty years later, the recipe for a good manousheh is still embarrassingly short.',
    steps: [
      {
        n: '01',
        title: 'The dough',
        time: 'Rests 18 hours',
        body: 'Flour from a mill in Irbid, water, salt and yesterday’s starter. It rests overnight in wooden trays so it stretches thin without tearing.',
      },
      {
        n: '02',
        title: 'The zaatar',
        time: 'Mixed every Sunday',
        body: 'Wild thyme picked near Ajloun and dried on the roof, ground with sumac and sesame we toast ourselves. Then olive oil. Rami’s rule: more than you think.',
      },
      {
        n: '03',
        title: 'The fire',
        time: '90 seconds at 400°',
        body: 'Olive and oak wood, lit at 4:30. The floor stone holds the heat and the dome throws it back down. Ninety seconds, and the edges blister.',
      },
    ],
    quote: '“A manousheh doesn’t need a secret. It needs good zaatar, a little patience and a fire you respect.”',
    quoteBy: 'Rami, third-generation baker',
    timelineTitle: 'Since 1987',
    timeline: [
      { y: '1987', t: 'Abu Khalil builds the oven by hand at the top of the Sumac Stairs.' },
      { y: '1996', t: 'Teta Najwa starts selling her ma’amoul from the window every Eid.' },
      { y: '2011', t: 'Rami takes over the 4:30 am shift (and the keys).' },
      { y: '2026', t: 'Ordering online, so the Friday queue moves a little faster.' },
    ],
    ctaTitle: 'Hungry yet?',
    cta: 'Taste the result',
  },

  visit: {
    kicker: 'Visit',
    title: 'Come say',
    titleEm: 'sabah al-khair.',
    lede: 'We’re a small shop with a big oven, four stools and a bench outside. Most people take their manakeesh to the stairs. We recommend it.',
    hoursTitle: 'Opening hours',
    todayChip: 'Today',
    hoursRows: [
      { day: 6, d: 'Saturday', h: '06:00 – 21:00' },
      { day: 0, d: 'Sunday', h: '06:00 – 21:00' },
      { day: 1, d: 'Monday', h: '06:00 – 21:00' },
      { day: 2, d: 'Tuesday', h: '06:00 – 21:00' },
      { day: 3, d: 'Wednesday', h: '06:00 – 21:00' },
      { day: 4, d: 'Thursday', h: '06:00 – 21:00' },
      { day: 5, d: 'Friday', h: '06:00 – 11:30 · 13:30 – 21:00' },
    ],
    hoursNote: 'Ka’ak is usually gone by 11. Sweets come out at 4 pm.',
    addressTitle: 'Address',
    addressLines: ['12 Sumac Stairs, off Al-Bustan Street', 'Jabal Al-Weibdeh, Amman', 'Two minutes from Paris Circle'],
    contactTitle: 'Contact',
    phoneLabel: 'Phone',
    phone: '\u2066+962\u00a06\u00a0555\u00a00142\u2069',
    waLabel: 'WhatsApp',
    whatsapp: '\u2066+962\u00a079\u00a0555\u00a00142\u2069',
    emailLabel: 'Email',
    email: 'hello@furnzaatar.jo',
    actions: { call: 'Call the bakery', whatsapp: 'Message on WhatsApp', directions: 'Get directions' },
    notices: {
      call: {
        t: 'Calling the bakery',
        b: 'On the live site this button dials the bakery straight from your phone. This is a demo, so nothing is dialled.',
        p: '',
      },
      whatsapp: {
        t: 'Opening WhatsApp',
        b: 'A real site would open a WhatsApp chat with the bakery, with this message ready to send:',
        p: 'Hi Furn Zaatar! Are you open this Friday after prayer?',
      },
      directions: {
        t: 'Directions',
        b: 'On the live site this opens your maps app with a pin on the bakery’s green door. In this demo, the map is an illustration.',
        p: '',
      },
    },
    map: {
      aria: 'Illustrated map of Jabal Al-Weibdeh showing the bakery a short walk from Paris Circle',
      circle: 'Paris Circle',
      stairs: 'Sumac Stairs',
      street: 'Al-Bustan St.',
      park: 'Garden',
      pin: 'Furn Zaatar',
      north: 'N',
    },
    gettingHere: 'Parking on the hill is hard. Taxi drivers know “the oven on the stairs”.',
    cateringTitle: 'Feeding a crowd?',
    cateringBody:
      'Trays of mini manakeesh, fatayer and ma’amoul for offices, aqiqas and long Friday lunches. Give us 48 hours.',
    form: {
      date: 'Date',
      guests: 'How many people?',
      guestOptions: ['10 – 20', '20 – 50', '50+'],
      message: 'Anything we should know?',
      messagePh: 'e.g. half vegan, no nuts',
      submit: 'Send request',
      errDate: 'Please pick a date.',
      noticeTitle: 'Request ready',
      noticeBody:
        'On the live site this request lands in the bakery’s WhatsApp and Rami replies with a quote. Nothing is sent from this demo.',
      head: 'Catering request: Furn Zaatar',
      guestsLabel: 'Guests',
      notesLabel: 'Notes',
    },
  },

  footer: {
    tagline: 'A wood-fired neighbourhood bakery on the stairs of Jabal Al-Weibdeh.',
    hoursTitle: 'Hours',
    findTitle: 'Find us',
    socialTitle: 'Follow the smoke',
    socials: ['Instagram', 'Facebook', 'TikTok'],
    legal: '© 2026 Furn Zaatar · A fictional bakery, designed as a concept.',
    backTop: 'Back to top',
    orderCta: 'Order for pickup',
  },
};

const ar: typeof en = {
  brand: 'فرن زعتر',
  brandSub: 'على الحطب · اللويبدة',
  homeAria: 'فرن زعتر، الصفحة الرئيسية',
  skip: 'تخطَّ إلى المحتوى',
  navLabel: 'التنقل الرئيسي',
  nav: { home: 'الرئيسية', menu: 'القائمة', story: 'حكايتنا', visit: 'زورونا' },
  menuToggle: 'القائمة',
  menuToggleClose: 'إغلاق',
  cartBtn: 'السلة',
  cartAria: 'السلة {n} — فتح',
  status: {
    open: 'الفرن شغّال',
    closed: 'الفرن مرتاح',
    until: 'حتى {t}',
    opens: 'يفتح {t}',
    opensTomorrow: 'يفتح غداً {t}',
    prayer: 'استراحة صلاة الجمعة · نعود {t}',
  },
  days: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],

  home: {
    eyebrow: 'على الحطب منذ 1987 · جبل اللويبدة، عمّان',
    titleA: 'زعتر وعجين',
    titleB: 'وفرنٌ',
    titleEm: 'لا يبرد.',
    lede: 'منذ السادسة صباحاً ونحن ندخل المناقيش إلى فرن حطب حرارته 400 درجة. اطلب مسبقاً، وتجاوز طابور الجمعة، واستلم طلبك وهو ما زال يطقطق من السخونة.',
    ctaPrimary: 'اطلب واستلم',
    ctaSecondary: 'كيف نخبز',
    heroAlt: 'رسم لفرن حطب بقبّة من الطوب والنار مشتعلة داخله، ومنقوشة زعتر على مطرحة خشبية',
    stamp: 'على الحطب • جبل اللويبدة • منذ 1987 • ',
    facts: [
      { n: '400°', l: 'حرارة أرضية الفرن' },
      { n: '90 ث', l: 'من المطرحة إلى الورق' },
      { n: '06:00', l: 'أول صينية، كل يوم' },
    ],
    ticker: ['زعتر وزيت', 'جبنة عكاوي', 'محمّرة', 'كعك بسمسم', 'كنافة نابلسية', 'شاي بالميرمية', 'معمول بالتمر'],
    specialsKicker: 'طالع من الفرن اليوم',
    specialsTitle: 'صواني اليوم',
    specialsNote: 'نخبز كميات صغيرة. إذا فرغت الصينية، فرغت.',
    specials: [
      { id: 'muhammara', note: 'اختيار رامي هذا الأسبوع' },
      { id: 'kaakEgg', note: 'ينفد غالباً قبل العاشرة' },
      { id: 'knafeh', note: 'تطلع سخنة الساعة 4 العصر' },
    ],
    allMenu: 'شاهد القائمة كاملة',
    ovenKicker: 'الفرن',
    ovenTitle: 'بُني باليد عام 1987، ولم يبرد تماماً منذ ذلك اليوم.',
    ovenBody:
      'رصّ أبو خليل طوبه واحدة واحدة بيديه، من طين معان، وكان يحلف أن هذه القبّة هي الشكل الصحيح للزعتر. واليوم يشعله حفيده رامي في الرابعة والنصف كل فجر، بحطب الزيتون والسنديان.',
    ovenStatN: '4:30',
    ovenStatL: 'موعد إشعال النار كل فجر',
    ovenLink: 'اقرأ الحكاية كاملة',
    hoursKicker: 'المواعيد',
    hoursTitle: 'من السادسة صباحاً، حتى يخلص العجين.',
    hoursLines: ['السبت – الخميس · 06:00 – 21:00', 'الجمعة · 06:00 – 11:30 و 13:30 – 21:00'],
    visitKicker: 'كيف تصلنا',
    visitTitle: 'اطلع درج السمّاق، واتبع رائحة الحطب.',
    visitBody: 'على بعد دقيقتين مشياً من دوّار باريس، حيث ينتهي الدرج عند شارع البستان. ابحث عن الباب الأخضر… وعن الطابور.',
    visitLink: 'خطّط لزيارتك',
  },

  menu: {
    kicker: 'اطلب واستلم',
    title: 'قائمة الفرن',
    lede: 'كل شيء يُخبز عند الطلب في فرن الحطب. اختر ما تحب، وحدّد وقت الاستلام، وسنلفّه لك بالورق قبل أن تصل.',
    tabsLabel: 'أقسام القائمة',
    cats: {
      manakeesh: 'مناقيش',
      kaak: 'كعك وخبز',
      pastries: 'معجّنات',
      sweets: 'حلويات',
      drinks: 'مشروبات',
    },
    catNotes: {
      manakeesh: 'تُفرد باليد، وتُخبز 90 ثانية على 400 درجة.',
      kaak: 'بالسمسم، من أول صينية الساعة السادسة.',
      pastries: 'مطويّة ومحشوّة ومحمّرة على الحطب.',
      sweets: 'من دفتر تيتا نجوى.',
      drinks: 'شيء ساخن (أو بارد) يرافقها.',
    },
    items: {
      zaatar: {
        name: 'منقوشة زعتر وزيت',
        desc: 'زعتر البيت من زعتر عجلون والسمّاق والسمسم المحمّص، مع زيت زيتون بلا بخل.',
        tag: 'الأكثر طلباً',
      },
      cheese: {
        name: 'منقوشة جبنة عكاوي',
        desc: 'منقوعة من الليل لتخفّ ملوحتها، ثم تُخبز حتى تتحمّر وتمطّ.',
        tag: '',
      },
      half: {
        name: 'نصّ ونصّ',
        desc: 'زعتر على جهة وجبنة على الجهة الثانية، لمن لا يستطيع أن يختار.',
        tag: '',
      },
      muhammara: {
        name: 'محمّرة بالجوز',
        desc: 'فلفل أحمر مشوي ودبس رمّان وجوز، مع قليل من الحرارة.',
        tag: 'حارّ',
      },
      kaak: {
        name: 'كعكة بسمسم',
        desc: 'كعكة طويلة على الطريقة المقدسية، مغطّاة بالسمسم، ومعها صرّة زعتر.',
        tag: '',
      },
      kaakEgg: {
        name: 'كعك وبيض وزعتر',
        desc: 'كعكة سخنة وبيضة مسلوقة وزعتر وشريحة بندورة. فطورك جاهز.',
        tag: 'فطور',
      },
      taboon: {
        name: 'رغيف طابون',
        desc: 'خبز منقّط يُخبز على حصى الوادي الساخن. مصنوع للتقطيع باليد.',
        tag: 'نباتي',
      },
      fatayer: {
        name: 'فطاير سبانخ (3 حبات)',
        desc: 'سبانخ بالليمون والبصل والسمّاق في مثلثات صغيرة مقروصة باليد.',
        tag: 'نباتي',
      },
      croissant: {
        name: 'كرواسون زعتر',
        desc: 'مورّق بالزبدة وزيت الزعتر. هشّ ويتفتّت قليلاً، لكنه يستاهل.',
        tag: 'جديد',
      },
      sambousek: {
        name: 'سمبوسك جبنة (4 حبات)',
        desc: 'أنصاف أقمار محشوّة بالجبنة البيضاء والبقدونس وحبّة البركة.',
        tag: '',
      },
      maamoul: {
        name: 'معمول تمر (6 حبات)',
        desc: 'عجينة سميد مضغوطة بقوالب تيتا الخشبية، محشوّة بتمر المجهول.',
        tag: '',
      },
      knafeh: {
        name: 'قطعة كنافة نابلسية',
        desc: 'جبنة نابلسية تمطّ تحت طبقة سميد مقرمشة، وقطر بماء الزهر وفستق حلبي.',
        tag: 'الأكثر طلباً',
      },
      baklava: {
        name: 'بقلاوة فستق (250 غ)',
        desc: 'أربعون طبقة وفستق حلبي، وحلاوتها معتدلة. في علبة جاهزة للبيت.',
        tag: 'علبة هدية',
      },
      tea: {
        name: 'شاي بالميرمية',
        desc: 'شاي أسود في كاسة صغيرة مع ميرمية طازجة من الجبل.',
        tag: '',
      },
      coffee: {
        name: 'قهوة بالهيل',
        desc: 'قهوة عربية بتحميص وسط، ورشّة هيل كريمة.',
        tag: '',
      },
      lemonade: {
        name: 'ليمون ونعنع',
        desc: 'ليموناضة مخفوقة بالنعنع الطازج. خضراء جداً وباردة جداً.',
        tag: '',
      },
    },
    add: 'أضف',
    added: 'أُضيف',
    addAria: 'أضف {name} إلى السلة',
    qty: 'الكمية',
    dec: 'أنقص واحدة',
    inc: 'زِد واحدة',
    inBasket: 'في سلتك: {n}',
    currency: 'د.أ',
    viewBasket: 'عرض السلة',
    allergens: 'كل شيء يُحضَّر في مطبخ واحد صغير فيه سمسم ومكسرات وحليب وقمح. اسألنا عن أي شيء وسنخبرك بما فيه.',
  },

  cart: {
    title: 'سلّتك',
    close: 'إغلاق السلة',
    empty: 'سلّتك فاضية، بس الفرن مش فاضي.',
    emptyCta: 'تصفّح القائمة',
    remove: 'حذف {name}',
    subtotal: 'المجموع',
    payNote: 'الدفع عند الاستلام، نقداً أو بالبطاقة.',
    pickup: 'وقت الاستلام',
    asap: 'بأسرع وقت (حوالي 15 دقيقة)',
    today: 'اليوم',
    tomorrow: 'غداً',
    closedNote: 'الفرن مرتاح الآن، فاختر وقتاً بعد أن نفتح.',
    name: 'الاسم',
    namePh: 'مثلاً: لينا',
    phone: 'رقم الموبايل',
    phonePh: '\u2066079\u00a0123\u00a04567\u2069',
    phoneHint: 'رقم أردني، لنخبرك حين يطلع طلبك من الفرن.',
    errName: 'نحتاج اسمك لنكتبه على الكيس.',
    errPhone: 'يبدو أن هذا ليس رقم موبايل أردنياً (07X XXX XXXX).',
    submit: 'اطلب عبر واتساب',
    modeLegend: 'كيف تحب تستلم طلبك؟',
    pickupMode: 'استلام من المخبز',
    deliveryMode: 'توصيل',
    area: 'منطقة التوصيل',
    address: 'الشارع والبناية',
    addressPh: 'مثلاً: شارع البستان، بناية 12، الطابق الثاني',
    errAddress: 'اكتب الشارع أو البناية حتى يجد السائق طريقك.',
    deliveryTime: 'وقت التوصيل',
    asapDelivery: 'بأسرع وقت (حوالي 45 دقيقة)',
    fee: 'رسوم التوصيل',
    total: 'المجموع النهائي',
    minNote: 'الحد الأدنى للتوصيل {min}. ينقصك {more}.',
    placing: 'جاري الإرسال…',
  },

  order: {
    noticeTitle: 'طلبك جاهز للإرسال',
    noticeBody:
      'في الموقع الحقيقي يفتح هذا الزر واتساب برسالة جاهزة إلى هاتف المخبز. هذا نموذج تجريبي، فلن يُرسل شيء ولن يخبزه أحد (للأسف).',
    greeting: 'مرحبا فرن زعتر! طلب استلام جديد:',
    name: 'الاسم',
    phone: 'الهاتف',
    pickup: 'الاستلام',
    subtotal: 'المجموع',
    foot: 'الدفع عند الاستلام. شكراً!',
  },

  options: {
    sizeLabel: 'الحجم',
    extrasLabel: 'إضافات',
    qtyLabel: 'الكمية',
    addTo: 'أضف · {price}',
    update: 'السعر يتغيّر حسب اختياراتك.',
    added: 'أُضيف {name} إلى سلتك.',
    sizeNames: { regular: 'عادي', large: 'كبير', small: 'صغير' },
    extraNames: { oil: 'زعتر وزيت إضافي', cheese: 'أكاوي إضافي', muhammara: 'محمّرة', tomatoMint: 'بندورة ونعناع', labneh: 'لبنة', zaatarOil: 'غموس زعتر وزيت' },
  },

  delivery: {
    areas: {
      weibdeh: 'جبل الويبدة',
      jabalAmman: 'جبل عمّان',
      abdali: 'العبدلي',
      shmeisani: 'الشميساني',
      sweifieh: 'الصويفية',
      abdoun: 'عبدون',
      khalda: 'خلدا',
    },
    feeLine: 'التوصيل إلى {area}: {fee}',
  },

  orderView: {
    kicker: 'حالة الطلب',
    title: 'طلبك',
    lede: 'تابع طلبك من الفرن حتى الكيس. لا شيء يخرج من المخبز قبل أن ترسله عبر واتساب.',
    emptyTitle: 'لا يوجد طلب بعد',
    emptyBody: 'بعد أن ترسل طلباً، ستظهر حالته هنا.',
    emptyCta: 'تصفّح القائمة',
    code: 'طلب {code}',
    placed: 'أُرسل {t}',
    pickupAt: 'الاستلام {t}',
    deliveryAt: 'التوصيل {t}',
    modePickup: 'استلام من المخبز',
    modeDelivery: 'توصيل إلى {area}',
    stagesPickup: ['تم الاستلام', 'في الفرن', 'جاهز للاستلام', 'تم الاستلام منك'],
    stagesDelivery: ['تم الاستلام', 'في الفرن', 'في الطريق إليك', 'تم التوصيل'],
    left: 'باقي حوالي {m} دقيقة',
    done: 'تم كل شيء. شكراً!',
    items: 'محتويات طلبك',
    sendAgain: 'أرسل عبر واتساب',
    sendNote: 'يفتح واتساب طلبك جاهزاً، وأنت من يضغط إرسال هناك.',
    clear: 'احذف هذا الطلب',
    clearConfirm: 'اضغط مرة أخرى للحذف',
  },

  notFound: {
    kicker: 'خطأ 404',
    title: 'هذه الصفحة لم تخرج من الفرن.',
    body: 'لم نجد هذه الصفحة. تفضّل بالقائمة، أو عُد إلى الرئيسية.',
    home: 'العودة للرئيسية',
    menu: 'شاهد القائمة',
  },

  story: {
    kicker: 'حكايتنا',
    title: 'ثلاثة أشياء',
    titleEm: 'ونار.',
    lede: 'بدأ فرن زعتر فرنَ حارة: تجيب عجينتك وزعترك، ويخبزها لك أبو خليل بقروش قليلة. وبعد قرابة أربعين سنة، ما زالت وصفة المنقوشة الطيبة قصيرة لدرجة محرجة.',
    steps: [
      {
        n: '01',
        title: 'العجين',
        time: 'يرتاح 18 ساعة',
        body: 'طحين من مطحنة في إربد، وماء وملح وخميرة الأمس. يرتاح طوال الليل في صوانٍ خشبية حتى ينفرد رقيقاً دون أن يتمزّق.',
      },
      {
        n: '02',
        title: 'الزعتر',
        time: 'يُخلط كل أحد',
        body: 'زعتر برّي يُقطف قرب عجلون ويُجفَّف على السطح، ثم يُطحن مع السمّاق والسمسم الذي نحمّصه بأنفسنا. وبعدها زيت الزيتون، وقاعدة رامي: أكثر مما تتوقع.',
      },
      {
        n: '03',
        title: 'النار',
        time: '90 ثانية على 400 درجة',
        body: 'حطب زيتون وسنديان يشتعل الساعة 4:30. حجر الأرضية يحفظ الحرارة، والقبّة تردّها إلى الأسفل. تسعون ثانية، وتتحمّر الأطراف.',
      },
    ],
    quote: '«المنقوشة ما بدها سرّ. بدها زعتر طيب، وشويّة صبر، ونار تحترمها.»',
    quoteBy: 'رامي، خبّاز من الجيل الثالث',
    timelineTitle: 'منذ 1987',
    timeline: [
      { y: '1987', t: 'أبو خليل يبني الفرن بيديه في أعلى درج السمّاق.' },
      { y: '1996', t: 'تيتا نجوى تبدأ ببيع معمولها من الشبّاك في كل عيد.' },
      { y: '2011', t: 'رامي يستلم وردية الرابعة والنصف فجراً (والمفاتيح).' },
      { y: '2026', t: 'الطلب أونلاين، حتى يمشي طابور الجمعة أسرع قليلاً.' },
    ],
    ctaTitle: 'جعت؟',
    cta: 'ذُق النتيجة',
  },

  visit: {
    kicker: 'زورونا',
    title: 'تعالوا قولوا',
    titleEm: 'صباح الخير.',
    lede: 'نحن محل صغير بفرن كبير، وأربعة كراسي ومقعد في الخارج. معظم الناس يأخذون مناقيشهم ويجلسون على الدرج، وننصحك بذلك.',
    hoursTitle: 'ساعات العمل',
    todayChip: 'اليوم',
    hoursRows: [
      { day: 6, d: 'السبت', h: '06:00 – 21:00' },
      { day: 0, d: 'الأحد', h: '06:00 – 21:00' },
      { day: 1, d: 'الإثنين', h: '06:00 – 21:00' },
      { day: 2, d: 'الثلاثاء', h: '06:00 – 21:00' },
      { day: 3, d: 'الأربعاء', h: '06:00 – 21:00' },
      { day: 4, d: 'الخميس', h: '06:00 – 21:00' },
      { day: 5, d: 'الجمعة', h: '06:00 – 11:30 · 13:30 – 21:00' },
    ],
    hoursNote: 'الكعك ينفد عادةً قبل الحادية عشرة. والحلويات تطلع الساعة 4 العصر.',
    addressTitle: 'العنوان',
    addressLines: ['12 درج السمّاق، متفرّع من شارع البستان', 'جبل اللويبدة، عمّان', 'على بعد دقيقتين من دوّار باريس'],
    contactTitle: 'تواصل معنا',
    phoneLabel: 'هاتف',
    phone: '\u2066+962\u00a06\u00a0555\u00a00142\u2069',
    waLabel: 'واتساب',
    whatsapp: '\u2066+962\u00a079\u00a0555\u00a00142\u2069',
    emailLabel: 'بريد',
    email: 'hello@furnzaatar.jo',
    actions: { call: 'اتصل بالمخبز', whatsapp: 'راسلنا على واتساب', directions: 'الاتجاهات' },
    notices: {
      call: {
        t: 'الاتصال بالمخبز',
        b: 'في الموقع الحقيقي يتصل هذا الزر بالمخبز مباشرة من هاتفك. هذا نموذج تجريبي، فلن يتم أي اتصال.',
        p: '',
      },
      whatsapp: {
        t: 'فتح واتساب',
        b: 'الموقع الحقيقي يفتح محادثة واتساب مع المخبز، وهذه الرسالة جاهزة للإرسال:',
        p: 'مرحبا فرن زعتر! هل أنتم فاتحين يوم الجمعة بعد الصلاة؟',
      },
      directions: {
        t: 'الاتجاهات',
        b: 'في الموقع الحقيقي يفتح هذا الزر تطبيق الخرائط على باب المخبز الأخضر تماماً. في هذا النموذج، الخريطة رسم توضيحي.',
        p: '',
      },
    },
    map: {
      aria: 'خريطة مرسومة لجبل اللويبدة تُظهر المخبز على بعد خطوات من دوّار باريس',
      circle: 'دوّار باريس',
      stairs: 'درج السمّاق',
      street: 'شارع البستان',
      park: 'حديقة',
      pin: 'فرن زعتر',
      north: 'ش',
    },
    gettingHere: 'الصفّ صعب على الجبل. سائقو التكسي يعرفون «الفرن اللي على الدرج».',
    cateringTitle: 'عندك عزومة؟',
    cateringBody: 'صواني مناقيش صغيرة وفطاير ومعمول للمكاتب والعقيقة وغداء الجمعة الطويل. أعطنا 48 ساعة.',
    form: {
      date: 'التاريخ',
      guests: 'كم شخص؟',
      guestOptions: ['10 – 20', '20 – 50', '+50'],
      message: 'أي ملاحظات؟',
      messagePh: 'مثلاً: نصفها نباتي، بدون مكسرات',
      submit: 'أرسل الطلب',
      errDate: 'اختر تاريخاً من فضلك.',
      noticeTitle: 'الطلب جاهز',
      noticeBody: 'في الموقع الحقيقي يصل هذا الطلب إلى واتساب المخبز ويردّ رامي بعرض سعر. لا يُرسل شيء من هذا النموذج.',
      head: 'طلب ضيافة: فرن زعتر',
      guestsLabel: 'عدد الأشخاص',
      notesLabel: 'ملاحظات',
    },
  },

  footer: {
    tagline: 'فرن حطب للحارة، على درج جبل اللويبدة.',
    hoursTitle: 'المواعيد',
    findTitle: 'كيف تصلنا',
    socialTitle: 'تابع الدخان',
    socials: ['إنستغرام', 'فيسبوك', 'تيك توك'],
    legal: '© 2026 فرن زعتر · مخبز خيالي ضمن نموذج تصوّري.',
    backTop: 'للأعلى',
    orderCta: 'اطلب واستلم',
  },
};

export const content = { en, ar };
export type Copy = typeof en;
