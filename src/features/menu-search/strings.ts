// Copy for the menu search. `ar` has the same shape as `en`.

export const en = {
  footerLink: 'Search the menu',
  kicker: 'Search the menu',
  title: 'Find a dish, even if you misspell it',
  lede: 'Type in English or Arabic. Small slips such as zaatr or kanafe still find the dish.',
  label: 'Dish name',
  placeholder: 'For example zaatar or زعتر',
  hint: 'Type a dish name to start.',
  results: 'Results: {n}',
  none: 'No dish matches that. Try a shorter word, or browse the categories below.',
  errLong: 'Keep the search under {max} letters.',
  add: 'Add',
  addAria: 'Add {name} to your basket',
  added: '{name} added to your basket.',
};

export const ar: typeof en = {
  footerLink: 'ابحث في القائمة',
  kicker: 'ابحث في القائمة',
  title: 'ابحث عن صنف حتى لو أخطأت في كتابته',
  lede: 'اكتب بالإنجليزية أو بالعربية. الأخطاء الصغيرة مثل زعتير أو كنافه ما زالت تجد الصنف.',
  label: 'اسم الصنف',
  placeholder: 'مثلاً زعتر أو zaatar',
  hint: 'اكتب اسم الصنف لتبدأ.',
  results: 'النتائج: {n}',
  none: 'لا يوجد صنف يطابق ذلك. جرّب كلمة أقصر، أو تصفّح الأقسام أدناه.',
  errLong: 'اجعل البحث {max} حرفاً على الأكثر.',
  add: 'أضف',
  addAria: 'أضف {name} إلى سلتك',
  added: 'أُضيف {name} إلى سلتك.',
};

export const strings = { en, ar };
