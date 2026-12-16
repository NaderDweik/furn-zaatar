// Copy for the bread clock. `ar` has the same shape as `en`.

export const en = {
  kicker: 'Fresh from the oven',
  title: 'What is on the peel right now',
  lede: 'The wood oven bakes in batches through the day. Here is what comes out this hour, and what is next.',
  now: 'Coming out now',
  nowNone: 'Nothing on the peel this hour. The oven is between batches.',
  closed: 'The oven is closed right now.',
  next: 'Next batch at {time}: {items}',
  lastToday: 'That was the last batch today.',
  tomorrow: 'The first batch tomorrow is at {time}.',
  clockLabel: 'Amman time {time}',
  planTitle: 'Today’s batches',
  listSep: ', ',
  done: 'Out',
  nowMark: 'Now',
  upcoming: 'Next',
};

export const ar: typeof en = {
  kicker: 'طازج من الفرن',
  title: 'ما الذي يخرج من الفرن الآن',
  lede: 'فرن الحطب يخبز على دفعات طوال النهار. هذا ما يخرج في هذه الساعة، وما يأتي بعدها.',
  now: 'يخرج الآن',
  nowNone: 'لا شيء يخرج من الفرن هذه الساعة. الفرن بين دفعتين.',
  closed: 'الفرن مغلق الآن.',
  next: 'الدفعة التالية الساعة {time}: {items}',
  lastToday: 'كانت هذه آخر دفعة لليوم.',
  tomorrow: 'أول دفعة غداً الساعة {time}.',
  clockLabel: 'توقيت عمّان {time}',
  planTitle: 'دفعات اليوم',
  listSep: '، ',
  done: 'خرجت',
  nowMark: 'الآن',
  upcoming: 'قادمة',
};

export const strings = { en, ar };
