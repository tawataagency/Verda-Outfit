import type { CategoryId } from './categories';

import heroVerdaLookbookImg from '../assets/images/hero_verda_autumn_collection_1796735666750.jpg';
import chunkyCardiganImg from '../assets/images/product_chunky_cardigan_1796735666822.jpg';
import oversizedHoodieImg from '../assets/images/product_oversized_hoodie_1796735666531.jpg';
import crewneckDorsImg from '../assets/images/product_crewneck_dors_1796735666692.jpg';
import cableKnitSweaterImg from '../assets/images/product_cable_knit_sweater_1796735667046.jpg';
import sportyFleeceSetImg from '../assets/images/product_sporty_fleece_set_1796735667228.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface StyleCapsule {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-autumn-edit',
    eyebrow: 'کالکشن پاییز و زمستان وِردآ',
    title: 'استایل پینترستی با بافت و کاردیگن',
    subtitle:
      'لایه‌سازی گرم، قواره‌های آزاد و رنگ‌های ملایم برای استایل‌های کژوال و دخترانه روزمره',
    ctaLabel: 'مشاهده کاردیگن بافت',
    targetProductId: 'verda-chunky-cardigan',
    image: heroVerdaLookbookImg,
    gradientBg: 'from-[#cfe5ca] via-[#dcecd8] to-[#eef6ec]',
  },
  {
    id: 'slide-hoodie-cozy',
    eyebrow: 'راحتی هر روز در هوای خنک',
    title: 'هودی‌های اورسایز دورس توکرکی',
    subtitle:
      'دوخت تمیز، کلاه دولایه و پارچه پنبه لطیف — مناسب استایل‌های اسپرت و دانشگاهی',
    ctaLabel: 'بررسی هودی Sage',
    targetProductId: 'verda-sage-hoodie',
    image: oversizedHoodieImg,
    gradientBg: 'from-[#c5dfc0] via-[#d8ead3] to-[#eef6ec]',
  },
  {
    id: 'slide-knitwear',
    eyebrow: 'بافت‌های گرم و مینیمال',
    title: 'پلیور، وست و ژاکت‌های دکمه‌دار',
    subtitle:
      'ترکیب لطافت بافت و رنگ‌های طبیعی برای ساخت کمد کپسولی پاییزه و زمستانه شما',
    ctaLabel: 'دیدن همه بافت‌ها',
    targetCategory: 'knitwear',
    image: chunkyCardiganImg,
    gradientBg: 'from-[#d7e8d3] via-[#e7f2e4] to-[#f4f9f2]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-cardigans',
    tag: 'لایه‌سازی پاییزی',
    title: 'ژاکت و کاردیگن بافت',
    subtitle: 'گیس‌بافت و کراپ دکمه‌دار',
    categoryId: 'cardigans',
    image: chunkyCardiganImg,
    surfaceGradient: 'from-[#c5dfc0] via-[#daebd6] to-[#f1f7ef]',
  },
  {
    id: 'quad-hoodies',
    tag: 'استایل کژوال',
    title: 'هودی‌های اورسایز',
    subtitle: 'دورس ضخیم و توکرکی',
    categoryId: 'hoodies',
    image: oversizedHoodieImg,
    surfaceGradient: 'from-[#b8d8b2] via-[#d2e7ce] to-[#eef6ec]',
  },
  {
    id: 'quad-dors',
    tag: 'روزمره و راحت',
    title: 'دورس و سوئیشرت باکسی',
    subtitle: 'رنگ‌های خنثی و پینترستی',
    categoryId: 'dors',
    image: crewneckDorsImg,
    surfaceGradient: 'from-[#ebe3d7] via-[#f3ede5] to-[#faf7f2]',
  },
  {
    id: 'quad-sporty',
    tag: 'اسپرت و سفر',
    title: 'ست‌های دورس و شلوار واید',
    subtitle: 'نیم‌زیپ مدرن و راحت',
    categoryId: 'sporty-sets',
    image: sportyFleeceSetImg,
    surfaceGradient: 'from-[#d7e5d6] via-[#e6efe5] to-[#f5f9f4]',
  },
];

export const STYLE_CAPSULES_ROW_1: StyleCapsule[] = [
  { id: 'st-pinterest', name: 'Pinterest Mood', subtitle: 'الهام استایل‌های روز دنیا' },
  { id: 'st-knit', name: 'Cozy Knit', subtitle: 'بافت‌های نرم و دکمه‌دار' },
  { id: 'st-dors', name: 'Daily Dors', subtitle: 'دورس‌های باکسی روزمره' },
  { id: 'st-layer', name: 'Autumn Layer', subtitle: 'لایه‌سازی خنک و پاییزی' },
  { id: 'st-fleece', name: 'Soft Fleece', subtitle: 'پارچه سه‌نخ توکرکی' },
  { id: 'st-minimal', name: 'Minimal Chic', subtitle: 'پالت رنگی خنثی و سبز' },
];

export const STYLE_CAPSULES_ROW_2: StyleCapsule[] = [
  { id: 'st-casual', name: 'Street Casual', subtitle: 'ترندهای کژوال دخترانه' },
  { id: 'st-sage', name: 'Pastel Sage', subtitle: 'هویت رنگی خاص وِردآ' },
  { id: 'st-sporty', name: 'Sporty Fit', subtitle: 'ست‌های راحت و اسپرت' },
  { id: 'st-winter', name: 'Winter Warmth', subtitle: 'یقه اسکی و اکسسوری گرم' },
  { id: 'st-oversize', name: 'Oversize Cut', subtitle: 'تن‌خور آزاد و امروزی' },
  { id: 'st-capsule', name: 'Capsule Edit', subtitle: 'کمد کپسولی کاربردی' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-knitwear',
    title: 'پلیور و بافت‌های یقه اسکی',
    subtitle: 'مدل‌های ریب‌دوزی و بافت راه‌راه پینترستی',
    categoryId: 'knitwear',
    image: cableKnitSweaterImg,
  },
  {
    id: 'spot-dors-hoodie',
    title: 'دورس و هودی‌های کژوال پاییزه',
    subtitle: 'تن‌خور آزاد برای استایل دانشگاهی و روزمره',
    categoryId: 'dors',
    image: crewneckDorsImg,
  },
];
