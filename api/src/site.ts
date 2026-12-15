// What can be booked here, when, for how many people and for how much.
export interface Item {
  id: string;
  name: { en: string; ar: string };
  about: { en: string; ar: string };
  minutes: number;
  /** people per session */
  places: number;
  /** price for one person, in fils (1000 fils = 1 JOD) */
  fils: number;
  /** 0 is Sunday */
  weekdays: number[];
  /** start times in Amman, HH:MM */
  times: string[];
}
export interface Site {
  /** first letters of every booking code */
  code: string;
  /** where the demo keeps its data in the browser */
  store: string;
  name: { en: string; ar: string };
  desk: { en: string; ar: string };
  items: Item[];
}
export const site: Site = {
  code: 'FZ',
  store: 'furn-zaatar:api:',
  name: { en: 'Furn Zaatar', ar: 'فرن زعتر' },
  desk: { en: 'Bakery desk', ar: 'مكتب الفرن' },
  items: [
    {
      id: 'manakish',
      name: { en: 'Manakish class', ar: 'درس المناقيش' },
      about: { en: 'Stretch, top and bake four manakish, from zaatar to cheese.', ar: 'فرد العجين وتحضير أربع مناقيش، من الزعتر إلى الجبنة.' },
      minutes: 75,
      places: 8,
      fils: 9000,
      weekdays: [1, 3, 6],
      times: ['10:00', '16:00'],
    },
    {
      id: 'dawn',
      name: { en: 'Dawn at the oven', ar: 'الفجر عند الفرن' },
      about: { en: 'Watch the first bread come out, then have breakfast with the bakers.', ar: 'مشاهدة أول خبز يخرج من الفرن، ثم فطور مع الخبّازين.' },
      minutes: 60,
      places: 5,
      fils: 7000,
      weekdays: [0, 2, 4],
      times: ['05:30', '06:30'],
    },
    {
      id: 'little-bakers',
      name: { en: 'Little bakers', ar: 'الخبّازون الصغار' },
      about: { en: 'Children aged 5 to 11 shape their own bread. A parent stays along.', ar: 'للأطفال من 5 إلى 11 سنة: تشكيل خبزهم الخاص برفقة أحد الوالدين.' },
      minutes: 50,
      places: 10,
      fils: 5000,
      weekdays: [6],
      times: ['11:00', '12:30'],
    },
  ],
};
