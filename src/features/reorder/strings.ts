// Copy for favourites and past orders. `ar` has the same shape as `en`.

export const en = {
  kicker: 'Your usual',
  title: 'Favourites and past orders',
  favsLabel: 'Favourites',
  noFavs: 'Tap the heart on any item to keep it here.',
  pastLabel: 'Past orders',
  noPast: 'Orders you place on this device will show here, so you can order them again in one tap.',
  orderedOn: 'Ordered {date}',
  orderAgain: 'Order again',
  orderAgainAria: 'Order again: {summary}',
  addFav: 'Add one {name}',
  fav: 'Save {name} as a favourite',
  unfav: 'Remove {name} from favourites',
  added: 'Added to your basket',
  itemSep: ', ',
  dateLocale: 'en-GB',
};

export const ar: typeof en = {
  kicker: 'المعتاد عندك',
  title: 'المفضّلة والطلبات السابقة',
  favsLabel: 'المفضّلة',
  noFavs: 'اضغط على القلب بجانب أي صنف ليبقى هنا.',
  pastLabel: 'الطلبات السابقة',
  noPast: 'الطلبات التي تضعها من هذا الجهاز تظهر هنا، لتعيد طلبها بضغطة واحدة.',
  orderedOn: 'طُلب بتاريخ {date}',
  orderAgain: 'اطلب مرة أخرى',
  orderAgainAria: 'اطلب مرة أخرى: {summary}',
  addFav: 'أضف صنفاً من {name}',
  fav: 'احفظ {name} في المفضّلة',
  unfav: 'احذف {name} من المفضّلة',
  added: 'أُضيف إلى سلتك',
  itemSep: '، ',
  dateLocale: 'ar-JO-u-nu-latn',
};

export const strings = { en, ar };
