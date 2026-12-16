// Copy for nutrition facts and menu filters. `ar` has the same shape as `en`.

export const en = {
  factsLabel: 'Per serving',
  energy: 'kcal',
  protein: 'g protein',
  contains: 'Contains',
  noneListed: 'No listed allergens',
  filterLegend: 'Leave out',
  filterKicker: 'Filter the menu',
  light: 'Under 300 kcal',
  allergen: {
    dairy: 'Dairy',
    nuts: 'Nuts',
    sesame: 'Sesame',
    egg: 'Egg',
    gluten: 'Gluten',
  },
  without: 'Without {name}',
  showing: 'Showing {shown} of {total} items',
  empty: 'Nothing matches these filters.',
  clear: 'Show everything',
  disclaimer:
    'Figures are estimates for this demo, not lab tested. Everything bakes in the same oven, so traces can cross over. Filters help you choose, but they are not a guarantee. If you have an allergy, ask us before you order.',
  listSep: ', ',
};

export const ar: typeof en = {
  factsLabel: 'للحصة الواحدة',
  energy: 'سعرة',
  protein: 'غ بروتين',
  contains: 'يحتوي على',
  noneListed: 'لا يحتوي على مسببات حساسية مذكورة',
  filterLegend: 'استبعد',
  filterKicker: 'صفِّ القائمة',
  light: 'أقل من 300 سعرة',
  allergen: {
    dairy: 'ألبان',
    nuts: 'مكسرات',
    sesame: 'سمسم',
    egg: 'بيض',
    gluten: 'قمح (غلوتين)',
  },
  without: 'بدون {name}',
  showing: 'تعرض {shown} من {total} صنفاً',
  empty: 'لا يوجد صنف يطابق هذه التصفية.',
  clear: 'اعرض الكل',
  disclaimer:
    'الأرقام تقديرية لهذا العرض وليست مُختبرة في مختبر. كل شيء يُخبز في الفرن نفسه، فقد تنتقل آثار المكوّنات بين الأصناف. التصفية تساعدك على الاختيار لكنها ليست ضماناً. إذا كان عندك حساسية، اسألنا قبل الطلب.',
  listSep: '، ',
};

export const strings = { en, ar };
