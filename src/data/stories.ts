import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'sparkles'
  | 'cardigan'
  | 'hoodie'
  | 'dors'
  | 'winter'
  | 'sporty'
  | 'palette'
  | 'scarf';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-autumn',
    title: 'کالکشن پاییز',
    icon: 'sparkles',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'کالکشن پاییز و زمستان وِردآ رسید',
        caption: 'بافت‌های گیس‌بافت، رنگ‌های ملایم و برش‌های آزاد برای استایل‌های پینترستی روزمره.',
        accentLabel: 'معرفی کالکشن',
        targetProductId: 'verda-chunky-cardigan',
        gradientClass: 'from-[#8eb887] via-[#add0a6] to-[#d9ecd5]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب آسان رنگ و سایز',
        caption: 'در صفحه هر لباس می‌توانید تنوع رنگ، سایزبندی نمونه و جزئیات جنس پارچه را بررسی کنید.',
        accentLabel: 'راهنمای خرید',
        targetProductId: 'verda-chunky-cardigan',
        gradientClass: 'from-[#9ac393] via-[#b8d8b2] to-[#e4f2e1]',
      },
    ],
  },
  {
    id: 'story-cardigan',
    title: 'کاردیگن بافت',
    icon: 'cardigan',
    badge: 'ترند',
    slides: [
      {
        id: 'st-2-1',
        headline: 'کاردیگن کراپ دکمه‌دار Verda Sage',
        caption: 'هماهنگ با شلوار جین فاق بلند و استایل‌های دخترانه کژوال.',
        accentLabel: 'ژاکت و کاردیگن',
        targetProductId: 'verda-cropped-cardigan',
        gradientClass: 'from-[#8cb685] via-[#add0a6] to-[#dff0db]',
      },
    ],
  },
  {
    id: 'story-hoodie',
    title: 'هودی اورسایز',
    icon: 'hoodie',
    slides: [
      {
        id: 'st-3-1',
        headline: 'هودی توکرکی Sage Cozy',
        caption: 'پارچه دورس ضخیم، کلاه دولایه و رنگ سبز مریم‌گلی الهام‌گرفته از هویت وِردآ.',
        accentLabel: 'استایل کژوال',
        targetProductId: 'verda-sage-hoodie',
        gradientClass: 'from-[#88b181] via-[#a7cba0] to-[#d8ebd4]',
      },
    ],
  },
  {
    id: 'story-dors',
    title: 'دورس باکسی',
    icon: 'dors',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-4-1',
        headline: 'دورس موکا با برش باکسی',
        caption: 'انتخابی سبک و خوش‌فرم برای لایه‌سازی روی شومیز سفید و استایل دانشگاهی.',
        accentLabel: 'دورس روزمره',
        targetProductId: 'verda-mocha-dors',
        gradientClass: 'from-[#d7c6b6] via-[#e7dcd0] to-[#f4efe9]',
      },
    ],
  },
  {
    id: 'story-knit',
    title: 'بافت یقه اسکی',
    icon: 'winter',
    slides: [
      {
        id: 'st-5-1',
        headline: 'پلیور کشباف Dusty Rose',
        caption: 'بافت عمودی نرم با گرمای دلپذیر برای پوشیدن زیر پالتو و کت.',
        accentLabel: 'پلیور زمستانه',
        targetProductId: 'verda-ribbed-turtleneck',
        gradientClass: 'from-[#d8bec2] via-[#e9d7da] to-[#f6eff0]',
      },
    ],
  },
  {
    id: 'story-sporty',
    title: 'ست اسپرت',
    icon: 'sporty',
    slides: [
      {
        id: 'st-6-1',
        headline: 'ست نیم‌زیپ و شلوار واید ذغالی',
        caption: 'ترکیب راحتی و مرتب‌بودن برای پیاده‌روی، سفر و روزهای پرجنب‌وجوش.',
        accentLabel: 'ست کژوال اسپرت',
        targetProductId: 'verda-athleisure-set',
        gradientClass: 'from-[#b5c7b4] via-[#d3dfd3] to-[#ebf2eb]',
      },
    ],
  },
  {
    id: 'story-stripe',
    title: 'بافت راه‌راه',
    icon: 'palette',
    slides: [
      {
        id: 'st-7-1',
        headline: 'پلیور راه‌راه پینترستی Breton',
        caption: 'کلاسیکِ همیشه ترند با ترکیب کرم و سبز جنگلی تیره.',
        accentLabel: 'استایل مینیمال',
        targetProductId: 'verda-striped-knit',
        gradientClass: 'from-[#9bc494] via-[#bedbb9] to-[#e7f3e4]',
      },
    ],
  },
  {
    id: 'story-scarf',
    title: 'شال و کلاه',
    icon: 'scarf',
    slides: [
      {
        id: 'st-8-1',
        headline: 'ست شال‌گردن و کلاه Cozy Duo',
        caption: 'تکمیل‌کننده گرم پالت رنگی وِردآ برای روزهای سرد زمستان.',
        accentLabel: 'اکسسوری زمستانه',
        targetProductId: 'verda-scarf-beanie',
        gradientClass: 'from-[#94be8d] via-[#b7d7b1] to-[#e4f2e1]',
      },
    ],
  },
];
