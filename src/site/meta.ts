import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  slug: 'furn-zaatar',
  domain: 'furnzaatar.jo',
  name: { en: 'Furn Zaatar', ar: 'فرن زعتر' },
  type: { en: 'Wood-fired bakery', ar: 'مخبز على الحطب' },
  tagline: {
    en: 'Manakeesh from a 1987 wood oven, ordered ahead and picked up hot.',
    ar: 'مناقيش من فرن حطب عمره من 1987، تطلبها مسبقاً وتستلمها سخنة.',
  },
  brief: {
    en: 'A much-loved neighbourhood bakery with a Friday queue around the corner, and orders arriving as scattered phone calls and Instagram messages.',
    ar: 'مخبز محبوب في الحارة، طابور الجمعة فيه يلفّ الزاوية، والطلبات تصل مبعثرة بين مكالمات ورسائل إنستغرام.',
  },
  solution: {
    en: 'A warm, bilingual site with a tap-to-order menu that turns a basket into a tidy WhatsApp order with a pickup time: no app, no commission.',
    ar: 'موقع دافئ بلغتين، فيه قائمة طلب بلمسة تحوّل السلة إلى طلب واتساب مرتّب مع وقت الاستلام، بلا تطبيق ولا عمولة.',
  },
  features: {
    en: [
      'Illustrated menu with sticky categories',
      'Build-your-own manousheh with a live picture and price',
      'Group order: add names, each picks, split the bill',
      'Breakfast roulette: a spread that fits your budget',
      'Party tray planner: guests in, trays and price out',
      'Basket that remembers your order',
      'Pickup slots based on real opening hours',
      'Order sent as a formatted WhatsApp message',
      'Item options with live pricing (size, extras, quantity)',
      'Delivery by Amman area with a minimum order',
      'Order status timeline that follows your order',
      'Live “oven open” status in Amman time',
      'Full Arabic version, right to left',
    ],
    ar: [
      'قائمة مرسومة بأقسام ثابتة أثناء التصفح',
      'منقوشة على ذوقك: صورة وسعر يتغيّران مع اختيارك',
      'طلب جماعي: أضف الأسماء، يختار كل واحد، ونقسّم الفاتورة',
      'روليت الفطور: تشكيلة تناسب ميزانيتك',
      'مخطط صواني الحفلات: عدد الضيوف والصواني والسعر',
      'سلة تتذكّر طلبك',
      'مواعيد استلام مبنية على ساعات العمل الفعلية',
      'إرسال الطلب كرسالة واتساب مرتّبة',
      'خيارات الصنف مع سعر محدّث (حجم، إضافات، كمية)',
      'توصيل حسب منطقة في عمّان مع حد أدنى للطلب',
      'متابعة حالة الطلب خطوة بخطوة',
      'حالة الفرن (مفتوح/مغلق) بتوقيت عمّان',
      'نسخة عربية كاملة من اليمين لليسار',
    ],
  },
  views: ['', 'menu', 'story', 'visit', 'order', 'group', 'feast'],
  pages: {
    en: ['Home', 'Menu', 'Our story', 'Visit', 'Group order', 'Party trays'],
    ar: ['الرئيسية', 'القائمة', 'حكايتنا', 'زورونا', 'طلب جماعي', 'صواني الحفلات'],
  },
  palette: [
    { name: { en: 'Oven brick', ar: 'طوب الفرن' }, hex: '#8c2f1b' },
    { name: { en: 'Zaatar', ar: 'زعتر' }, hex: '#5b6b2f' },
    { name: { en: 'Flour', ar: 'طحين' }, hex: '#f6ead2' },
    { name: { en: 'Sesame', ar: 'سمسم' }, hex: '#d9a441' },
    { name: { en: 'Charcoal', ar: 'فحم' }, hex: '#231f1a' },
  ],
  fonts: [
    { role: { en: 'Headings', ar: 'العناوين' }, family: 'Fraunces' },
    { role: { en: 'Body', ar: 'النصوص' }, family: 'DM Sans' },
    { role: { en: 'Arabic headings', ar: 'العناوين العربية' }, family: 'Reem Kufi' },
    { role: { en: 'Arabic body', ar: 'النصوص العربية' }, family: 'Tajawal' },
  ],
  fontsUrl:
    'https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500;1,9..144,600&family=Reem+Kufi:wght@500;600;700&family=Tajawal:wght@400;500;700&display=swap',
  themeColor: '#f6ead2',
};
