// Copy for the za'atar mix. `ar` has the same shape as `en`.

export const en = {
  footerLink: 'Build your own za’atar mix',
  kicker: 'Make the mix',
  title: 'Taste the za’atar, one ingredient at a time',
  lede: 'Switch the ingredients on and off. The notes under each one say what it adds, and the summary tells you how the mix tastes.',
  yourMix: 'Your mix',
  empty: 'Switch on at least one ingredient to taste your mix.',
  tastes: 'It tastes {list}.',
  comma: ', ',
  and: ' and ',
  on: 'On',
  off: 'Off',
  items: {
    thyme: { name: 'Thyme', desc: 'Dried wild thyme gives the mix its green, earthy base. It is the first thing you smell.' },
    sumac: { name: 'Sumac', desc: 'Ground sumac brings a sour, lemony edge that cuts through the oil and the dough.' },
    sesame: { name: 'Toasted sesame', desc: 'Toasted sesame adds a nutty taste and a light crunch on the bread.' },
    salt: { name: 'Salt', desc: 'A small pinch lifts every other flavour. Add it lightly, then taste.' },
    marjoram: { name: 'Marjoram (optional)', desc: 'Sweeter and softer than oregano, with a floral note. Leave it out if you like a sharper mix.' },
  },
  tags: { herb: 'herby', floral: 'floral', sour: 'sour', nutty: 'nutty', salty: 'savoury' },
  allergy: 'Sesame is a common allergen. If anyone eating has an allergy, tell us when you order. The za’atar on our bread usually contains sesame.',
  orderCta: 'Taste it on the bread: order a za’atar manousheh',
};

export const ar: typeof en = {
  footerLink: 'اصنع خلطة الزعتر بنفسك',
  kicker: 'اصنع الخلطة',
  title: 'تذوّق الزعتر مكوّناً بعد مكوّن',
  lede: 'شغّل المكوّنات وأطفئها. الملاحظة تحت كل مكوّن تشرح ما يضيفه، والملخص يخبرك بطعم خلطتك.',
  yourMix: 'خلطتك',
  empty: 'شغّل مكوّناً واحداً على الأقل لتتذوّق خلطتك.',
  tastes: 'طعمها {list}.',
  comma: '، ',
  and: ' و',
  on: 'مفعّل',
  off: 'مُطفأ',
  items: {
    thyme: { name: 'الزعتر البري', desc: 'الزعتر البري المجفف يعطي الخلطة قاعدتها الخضراء الترابية، وهو أول ما تشمّه.' },
    sumac: { name: 'السماق', desc: 'السماق المطحون يضيف حموضة ليمونية تقطع دسم الزيت والعجين.' },
    sesame: { name: 'السمسم المحمّص', desc: 'السمسم المحمّص يعطي طعماً مكسّراً خفيفاً وقرمشة على الخبز.' },
    salt: { name: 'الملح', desc: 'ملح قليل يرفع بقية النكهات. أضفه بخفة ثم ذُق.' },
    marjoram: { name: 'المرزنجوش (اختياري)', desc: 'أحلى وألطف من الأوريجانو، وفيه نفحة زهرية. اتركه إن أحببت خلطة أحدّ.' },
  },
  tags: { herb: 'عشبي', floral: 'زهري', sour: 'حامض', nutty: 'مكسّر', salty: 'مالح' },
  allergy: 'السمسم من مسببات الحساسية الشائعة. إن كان لدى أحد ممن سيأكل حساسية، أخبرنا عند الطلب. الزعتر على خبزنا يحتوي عادةً على السمسم.',
  orderCta: 'جرّبه على الخبز: اطلب مناقيش بالزعتر',
};

export const strings = { en, ar };
