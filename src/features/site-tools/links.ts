// Links in the tools row of the footer. Each tool adds one line.
export interface ToolLink { hash: string; en: string; ar: string }

export const toolLinks: ToolLink[] = [
  { hash: '#/comfort', en: 'Comfort settings', ar: 'إعدادات الراحة' },
  { hash: '#/offline', en: 'Use offline', ar: 'الاستخدام دون إنترنت' },
  { hash: '#/privacy', en: 'Your data', ar: 'بياناتك' },
  { hash: '#/share', en: 'Share your basket', ar: 'شارك سلتك' },
  { hash: '#/standing', en: 'Standing order', ar: 'الطلب الثابت' },
  { hash: '#/year', en: 'Your bread year', ar: 'سنة خبزك' },
  { hash: '#/sessions', en: 'Baking sessions', ar: 'جلسات الخَبز' },
  { hash: '#/manage', en: 'My session booking', ar: 'حجز الجلسة' },
  { hash: '#/desk', en: 'Team sign-in', ar: 'دخول الفريق' },
];
