export type CategoryId =
  | 'all'
  | 'cardigans'
  | 'knitwear'
  | 'dors'
  | 'hoodies'
  | 'sporty-sets'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام پوشاک ترند زنانه و دخترانه در پیش‌نمایش فروشگاه وِردآ',
  },
  {
    id: 'cardigans',
    title: 'ژاکت و کاردیگن',
    shortTitle: 'کاردیگن',
    description: 'کاردیگن‌های دکمه‌دار گیس‌بافت و مدل‌های کراپ مناسب لایه‌سازی پاییزه',
  },
  {
    id: 'knitwear',
    title: 'بافت و پلیور',
    shortTitle: 'بافت',
    description: 'پلیورهای یقه اسکی، بافت راه‌راه پینترستی و جلیقه‌های گرم زمستانه',
  },
  {
    id: 'dors',
    title: 'دورس و سوئیشرت',
    shortTitle: 'دورس',
    description: 'دورس‌های باکسی و روزمره با پارچه پنبه توکرکی لطیف',
  },
  {
    id: 'hoodies',
    title: 'هودی',
    shortTitle: 'هودی',
    description: 'هودی‌های اورسایز و زیپ‌دار با تن‌خور آزاد و استایل کژوال',
  },
  {
    id: 'sporty-sets',
    title: 'ست اسپرت و کژوال',
    shortTitle: 'ست اسپرت',
    description: 'ست‌های دو تکه دورس نیم‌زیپ و شلوار واید برای استایل راحت روزانه',
  },
  {
    id: 'accessories',
    title: 'شال و اکسسوری زمستانه',
    shortTitle: 'اکسسوری',
    description: 'شال‌گردن، کلاه بافتنی و اکسسوری‌های مکمل کالکشن سرد',
  },
];
