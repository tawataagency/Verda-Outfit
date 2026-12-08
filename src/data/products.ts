import type { CategoryId } from './categories';

import chunkyCardiganImg from '../assets/images/product_chunky_cardigan_1796735666822.jpg';
import oversizedHoodieImg from '../assets/images/product_oversized_hoodie_1796735666531.jpg';
import crewneckDorsImg from '../assets/images/product_crewneck_dors_1796735666692.jpg';
import cableKnitSweaterImg from '../assets/images/product_cable_knit_sweater_1796735667046.jpg';
import sportyFleeceSetImg from '../assets/images/product_sporty_fleece_set_1796735667228.jpg';
import croppedCardiganSvg from '../assets/images/product_cropped_cardigan.svg';
import zipHoodieSvg from '../assets/images/product_zip_hoodie.svg';
import stripedKnitSvg from '../assets/images/product_striped_knit.svg';
import knitVestSvg from '../assets/images/product_knit_vest.svg';
import scarfBeanieSvg from '../assets/images/product_winter_scarf_beanie.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'verda-chunky-cardigan',
    title: 'کاردیگن بافت گیس‌بافت وِردآ مدل Oat Cable',
    englishModel: 'Verda Oat Cable Cardigan',
    brandName: 'Verda Outfit',
    categoryId: 'cardigans',
    categoryLabel: 'ژاکت و کاردیگن',
    image: chunkyCardiganImg,
    gallery: [chunkyCardiganImg, croppedCardiganSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'ترند پاییزی',
    bestSellerRank: 1,
    shortDescription:
      'کاردیگن دکمه‌دار با بافت درشت گیس‌بافت، دکمه‌های طرح چوب و تن‌خور آزاد پینترستی برای لایه‌سازی روزمره.',
    fullDescription:
      'کاردیگن نمونه Oat Cable از کالکشن پاییزه و زمستانه وِردآ، برای ست شدن روی تیشرت نخی، شومیز یا بافت‌های زیرین طراحی شده است. بافت برجسته و قواره راحت آن استایلی گرم، مینیمال و کژوال می‌سازد. مشخصات و موجودی نمایشی هستند.',
    variants: [
      {
        id: 'cardigan-oat-m',
        label: 'کرم جو دوسر · سایز M (۳۶ تا ۴۰)',
        colorName: 'کرم جو دوسر',
        colorHex: '#E5DEC9',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'سایز M (مناسب ۳۶ تا ۴۰)',
        price: 1680000,
        originalPrice: 1920000,
        stock: 8,
        image: chunkyCardiganImg,
      },
      {
        id: 'cardigan-sage-m',
        label: 'سبز مریم‌گلی · سایز M (۳۶ تا ۴۰)',
        colorName: 'سبز مریم‌گلی',
        colorHex: '#9EB896',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'سایز M (مناسب ۳۶ تا ۴۰)',
        price: 1680000,
        originalPrice: 1920000,
        stock: 6,
        image: chunkyCardiganImg,
      },
      {
        id: 'cardigan-mocha-l',
        label: 'قهوه‌ای موکا · سایز L (۴۲ تا ۴۶)',
        colorName: 'قهوه‌ای موکا',
        colorHex: '#7B5E4B',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'سایز L (مناسب ۴۲ تا ۴۶)',
        price: 1750000,
        stock: 0,
        image: chunkyCardiganImg,
      },
    ],
    specs: [
      { label: 'جنس بافت (نمونه)', value: 'ترکیب اکریلیک لطیف و الیاف گرم ضدخارش' },
      { label: 'تن‌خور و قواره', value: 'آزاد و کمی اورسایز (Relaxed Fit)' },
      { label: 'قد کار', value: 'حدود ۶۴ سانتی‌متر' },
      { label: 'جزئیات بسته شدن', value: '۴ دکمه جلو طرح چوب + یقه هفت کشباف' },
      { label: 'فصل مناسب', value: 'پاییز و زمستان' },
    ],
    faqs: [
      {
        question: 'این کاردیگن با چه شلواری استایل پینترستی‌تری می‌سازد؟',
        answer: 'ترکیب این کاردیگن روی تیشرت سفید با شلوار جین واید یا شلوار پارچه‌ای راسته و کتانی سفید بسیار هماهنگ و کاربردی است.',
      },
      {
        question: 'بهترین روش شست‌وشوی کاردیگن بافت چیست؟',
        answer: 'شست‌وشوی ملایم با آب سرد و خشک‌کردن روی سطح صاف بدون آویزان‌کردن، از کش‌آمدن بافت جلوگیری می‌کند.',
      },
    ],
  },
  {
    id: 'verda-sage-hoodie',
    title: 'هودی اورسایز دورس توکرکی وِردآ مدل Sage Cozy',
    englishModel: 'Verda Sage Cozy Hoodie',
    brandName: 'Verda Outfit',
    categoryId: 'hoodies',
    categoryLabel: 'هودی',
    image: oversizedHoodieImg,
    gallery: [oversizedHoodieImg, zipHoodieSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پرفروش کژوال',
    bestSellerRank: 2,
    shortDescription:
      'هودی سنگین‌وزن با کلاه دولایه، جیب کانگورویی و سرشانه افتاده مناسب استایل‌های اسپرت و روزمره.',
    fullDescription:
      'هودی Sage Cozy برای روزهای خنک پاییز و زمستان طراحی شده و با پارچه دورس ضخیم و توکرکی، حس راحتی و گرمای دلپذیری دارد. مچ‌های کشباف منسجم و کلاه خوش‌ایست فرم کار را مرتب نگه می‌دارند. (اطلاعات و سایز نمونه)',
    variants: [
      {
        id: 'hoodie-sage-free',
        label: 'سبز مریم‌گلی · Free Size (۳۶ تا ۴۴)',
        colorName: 'سبز مریم‌گلی',
        colorHex: '#93AA8B',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'Free Size (مناسب ۳۶ تا ۴۴)',
        price: 1450000,
        originalPrice: 1690000,
        stock: 14,
        image: oversizedHoodieImg,
      },
      {
        id: 'hoodie-charcoal-free',
        label: 'ذغالی مات · Free Size (۳۶ تا ۴۴)',
        colorName: 'ذغالی مات',
        colorHex: '#333638',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'Free Size (مناسب ۳۶ تا ۴۴)',
        price: 1450000,
        stock: 9,
        image: oversizedHoodieImg,
      },
      {
        id: 'hoodie-sage-xl',
        label: 'سبز مریم‌گلی · سایز XL (۴۴ تا ۴۸)',
        colorName: 'سبز مریم‌گلی',
        colorHex: '#93AA8B',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'XL (قواره بزرگ‌تر ۴۴ تا ۴۸)',
        price: 1520000,
        stock: 5,
        image: oversizedHoodieImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'دورس سه‌نخ پنبه توکرکی با ایستایی بالا' },
      { label: 'قواره', value: 'اورسایز با سرشانه افتاده' },
      { label: 'کلاه', value: 'دولایه بدون بند با دوخت تمیز' },
      { label: 'قد هودی', value: 'حدود ۶۸ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا دورس این مدل برای هوای سرد زمستانی گرم است؟',
        answer: 'در نمونه تعریف‌شده، جنس سه‌نخ توکرکی برای پاییز و روی لایه اول در زمستان گرمای مناسبی ایجاد می‌کند.',
      },
    ],
  },
  {
    id: 'verda-mocha-dors',
    title: 'دورس باکسی یقه گرد وِردآ مدل Mocha Daily',
    englishModel: 'Verda Mocha Boxy Dors',
    brandName: 'Verda Outfit',
    categoryId: 'dors',
    categoryLabel: 'دورس و سوئیشرت',
    image: crewneckDorsImg,
    gallery: [crewneckDorsImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'سوئیشرت دورس بدون کلاه با برش باکسی ترند، رنگ خنثی گرم و کشباف مقاوم در یقه و مچ.',
    fullDescription:
      'دورس Mocha Daily یکی از آیتم‌های پایه کمد کپسولی پاییزه است که به‌راحتی زیر پالتو، وست پافر یا روی شومیز سفید استایل می‌شود و برای دانشگاه، کافه و استفاده روزانه انتخابی سبک و شیک است.',
    variants: [
      {
        id: 'dors-mocha-sm',
        label: 'موکا لاته · سایز S / M',
        colorName: 'موکا لاته',
        colorHex: '#8E674E',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'S / M (دور سینه ۱۱۶ سانتی‌متر)',
        price: 1180000,
        originalPrice: 1360000,
        stock: 12,
        image: crewneckDorsImg,
      },
      {
        id: 'dors-cream-lxl',
        label: 'کرم وانیلی · سایز L / XL',
        colorName: 'کرم وانیلی',
        colorHex: '#ECE6DA',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'L / XL (دور سینه ۱۲۴ سانتی‌متر)',
        price: 1220000,
        stock: 7,
        image: crewneckDorsImg,
      },
    ],
    specs: [
      { label: 'نوع پارچه (نمونه)', value: 'دورس پنبه با درصد کم پلی‌استر جهت حفظ فرم' },
      { label: 'مدل یقه', value: 'یقه گرد کشباف ریب ضخیم' },
      { label: 'برش', value: 'باکسی آزاد (Boxy Casual)' },
      { label: 'راهنمای شست‌وشو', value: 'پشت و رو با آب ۳۰ درجه و بدون سفیدکننده' },
    ],
    faqs: [
      {
        question: 'آیا می‌توان زیر این دورس شومیز یا تیشرت یقه بلند پوشید؟',
        answer: 'بله، یقه گرد باز و برش باکسی آن برای لایه‌سازی روی شومیز سفید یا یقه اسکی بسیار مناسب است.',
      },
    ],
  },
  {
    id: 'verda-ribbed-turtleneck',
    title: 'پلیور بافت یقه اسکی کشباف وِردآ مدل Dusty Rose',
    englishModel: 'Verda Ribbed Knit Pullover',
    brandName: 'Verda Outfit',
    categoryId: 'knitwear',
    categoryLabel: 'بافت و پلیور',
    image: cableKnitSweaterImg,
    gallery: [cableKnitSweaterImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'پلیور بافت عمودی با یقه اسکی نرم، گرمای متعادل و رنگ رز خاکی لطیف مناسب استایل نیمه‌رسمی و روزمره.',
    fullDescription:
      'پلیور Dusty Rose با خطوط عمودی ریب‌دوزی‌شده قد بالاتنه را کشیده‌تر نشان می‌دهد و به دلیل لطافت نخ، بدون ایجاد حساسیت روی پوست، زیر کت یا پالتو قرار می‌گیرد.',
    variants: [
      {
        id: 'knit-rose-m',
        label: 'رز خاکی · سایز M',
        colorName: 'رز خاکی',
        colorHex: '#B68F94',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'M (مناسب ۳۶ تا ۴۲)',
        price: 1390000,
        originalPrice: 1580000,
        stock: 11,
        image: cableKnitSweaterImg,
      },
      {
        id: 'knit-ivory-l',
        label: 'شیری نباتی · سایز L',
        colorName: 'شیری نباتی',
        colorHex: '#F2EDE2',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'L (مناسب ۴۲ تا ۴۶)',
        price: 1420000,
        stock: 6,
        image: cableKnitSweaterImg,
      },
    ],
    specs: [
      { label: 'نوع بافت (نمونه)', value: 'بافت کشباف عمودی (Ribbed Knit)' },
      { label: 'یقه', value: 'یقه اسکی تاشو نرم' },
      { label: 'کشسانی', value: 'بالا — سازگار با چند سایز' },
    ],
    faqs: [
      {
        question: 'آیا یقه اسکی این پلیور به گردن فشار می‌آورد؟',
        answer: 'بافت ریب نرم و کشسان آن طوری طراحی شده که بدون سفتی و فشار، روی گردن فرم می‌گیرد.',
      },
    ],
  },
  {
    id: 'verda-athleisure-set',
    title: 'ست دورس نیم‌زیپ و شلوار واید اسپرت وِردآ مدل Charcoal Move',
    englishModel: 'Verda Half-Zip Lounge Set',
    brandName: 'Verda Outfit',
    categoryId: 'sporty-sets',
    categoryLabel: 'ست اسپرت و کژوال',
    image: sportyFleeceSetImg,
    gallery: [sportyFleeceSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'ست دو تکه شامل سوئیشرت یقه ایستاده نیم‌زیپ و شلوار کمرکش واید مناسب پیاده‌روی، سفر و استایل اسپرت.',
    fullDescription:
      'ست Charcoal Move ترکیب راحتی استایل اسپرت و ظاهر منظم روزمره است. یقه ایستاده با زیپ فلزی و شلوار راسته گشاد با بند تنظیم کمر، آن را به یک انتخاب کامل برای پاییز و زمستان تبدیل می‌کند.',
    variants: [
      {
        id: 'set-charcoal-sm',
        label: 'ذغالی تیره · سایز S / M',
        colorName: 'ذغالی تیره',
        colorHex: '#3B3D40',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'S / M (قد شلوار ۱۰۲ سانتی‌متر)',
        price: 2290000,
        originalPrice: 2590000,
        stock: 9,
        image: sportyFleeceSetImg,
      },
      {
        id: 'set-melange-lxl',
        label: 'طوسی ملانژ · سایز L / XL',
        colorName: 'طوسی ملانژ',
        colorHex: '#8B9095',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'L / XL (قد شلوار ۱۰۵ سانتی‌متر)',
        price: 2350000,
        stock: 5,
        image: sportyFleeceSetImg,
      },
    ],
    specs: [
      { label: 'اجزای ست', value: 'سوئیشرت نیم‌زیپ یقه ایستاده + شلوار واید کمرکش' },
      { label: 'پارچه (نمونه)', value: 'دورس توکرکی گرم و ضدچروک' },
      { label: 'جیب شلوار', value: 'دو جیب کاربردی طرفین' },
      { label: 'کاربرد', value: 'استایل اسپرت، سفر و استفاده روزمره' },
    ],
    faqs: [
      {
        question: 'آیا شلوار این ست به تنهایی قابل ست شدن با هودی‌های دیگر است؟',
        answer: 'بله، رنگ ذغالی و برش واید شلوار به‌راحتی با هودی‌های رنگی یا تیشرت‌های کژوال ست می‌شود.',
      },
    ],
  },
  {
    id: 'verda-cropped-cardigan',
    title: 'ژاکت کاردیگن کراپ دکمه‌دار وِردآ مدل Verda Sage',
    englishModel: 'Verda Pastel Cropped Cardigan',
    brandName: 'Verda Outfit',
    categoryId: 'cardigans',
    categoryLabel: 'ژاکت و کاردیگن',
    image: croppedCardiganSvg,
    gallery: [croppedCardiganSvg, chunkyCardiganImg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'کاردیگن کوتاه یقه هفت با دو جیب روکار و رنگ سبز پاستلی هماهنگ با شلوارهای فاق بلند.',
    fullDescription:
      'کاردیگن کراپ Verda Sage با الهام از پالت اختصاصی وِردآ، قد کوتاه‌تری دارد که همراه با شلوار جین مام‌استایل یا دامن میدی تعادل زیبایی در استایل دخترانه ایجاد می‌کند.',
    variants: [
      {
        id: 'crop-sage-free',
        label: 'سبز پاستلی · Free Size',
        colorName: 'سبز پاستلی',
        colorHex: '#9BB894',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'Free Size (قد ۵۲ سانتی‌متر)',
        price: 1320000,
        originalPrice: 1490000,
        stock: 10,
        image: croppedCardiganSvg,
      },
      {
        id: 'crop-cream-free',
        label: 'کرم استخوانی · Free Size',
        colorName: 'کرم استخوانی',
        colorHex: '#EFEBE2',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'Free Size (قد ۵۲ سانتی‌متر)',
        price: 1320000,
        stock: 4,
        image: croppedCardiganSvg,
      },
    ],
    specs: [
      { label: 'قد لباس (نمونه)', value: '۵۲ سانتی‌متر (کراپ متناسب با کمر بلند)' },
      { label: 'مدل جیب', value: 'دو جیب مربعی روکار در جلو' },
      { label: 'نوع دکمه', value: '۴ دکمه چوبی مات' },
    ],
    faqs: [
      {
        question: 'آیا این مدل برای قد ۱۶۰ تا ۱۷۰ سانتی‌متر مناسب است؟',
        answer: 'در قواره نمونه، قد ۵۲ سانتی‌متری روی خط کمر شلوارهای فاق‌بلند می‌نشیند.',
      },
    ],
  },
  {
    id: 'verda-zip-hoodie',
    title: 'هودی زیپ‌دار اورسایز پاییزه وِردآ مدل Vanilla Zip',
    englishModel: 'Verda Vanilla Zip Hoodie',
    brandName: 'Verda Outfit',
    categoryId: 'hoodies',
    categoryLabel: 'هودی',
    image: zipHoodieSvg,
    gallery: [zipHoodieSvg, oversizedHoodieImg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'سوئیشرت هودی زیپ‌دار با جیب دوتیکه جلو و بند کلاه هم‌رنگ برای استایل لایه‌ای پاییز.',
    fullDescription:
      'Vanilla Zip برای افرادی که امکان باز و بسته کردن راحت لباس روی تیشرت یا نیم‌تنه را ترجیح می‌دهند ساخته شده و در استایل‌های اسپرت و کژوال کاربرد فراوانی دارد.',
    variants: [
      {
        id: 'zip-vanilla-free',
        label: 'شیری وانیلی · Free Size',
        colorName: 'شیری وانیلی',
        colorHex: '#EAE4DA',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'Free Size (۳۶ تا ۴۴)',
        price: 1490000,
        originalPrice: 1720000,
        stock: 15,
        image: zipHoodieSvg,
      },
    ],
    specs: [
      { label: 'نوع بسته شدن', value: 'زیپ فلزی تمام‌قد جلو' },
      { label: 'جنس پارچه (نمونه)', value: 'دورس توکرکی گرم بالا' },
      { label: 'تعداد جیب', value: '۲ جیب جلو با دوخت تقویتی' },
    ],
    faqs: [
      {
        question: 'آیا زیپ لباس پس از شست‌وشو تغییر رنگ می‌دهد؟',
        answer: 'در نمونه طراحی‌شده از زیپ فلزی دنده‌نرم با شست‌وشوی آب سرد استفاده شده است.',
      },
    ],
  },
  {
    id: 'verda-striped-knit',
    title: 'پلیور بافت راه‌راه پینترستی وِردآ مدل Breton Mood',
    englishModel: 'Verda Breton Striped Knit',
    brandName: 'Verda Outfit',
    categoryId: 'knitwear',
    categoryLabel: 'بافت و پلیور',
    image: stripedKnitSvg,
    gallery: [stripedKnitSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'پلیور بافت افقی کرم و سبز جنگلی تیره با یقه گرد کلاسیک و آستین آزاد.',
    fullDescription:
      'طرح راه‌راه همیشه یکی از محبوب‌ترین آیتم‌های استایل پینترستی است. ترکیب رنگ کرم گرم و سبز تیره خزه‌ای در Breton Mood ظاهری تمیز، فرانسوی و امروزی خلق می‌کند.',
    variants: [
      {
        id: 'breton-std',
        label: 'کرم / سبز خزه‌ای · Free Size',
        colorName: 'کرم و سبز تیره',
        colorHex: '#2F3B33',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'Free Size (۳۶ تا ۴۲)',
        price: 1290000,
        stock: 11,
        image: stripedKnitSvg,
      },
    ],
    specs: [
      { label: 'طرح بافت', value: 'راه‌راه افقی کرم و سبز جنگلی' },
      { label: 'یقه', value: 'یقه گرد کشباف با حاشیه تیره' },
      { label: 'تن‌خور', value: 'راحت و روزمره' },
    ],
    faqs: [
      {
        question: 'راه‌راه‌های افقی این مدل چطور باید ست شوند؟',
        answer: 'با شلوار تک‌رنگ جین تیره، مشکی یا کرم و کیف دوشی مینیمال بسیار متعادل دیده می‌شود.',
      },
    ],
  },
  {
    id: 'verda-cable-vest',
    title: 'جلیقه بافت یقه هفت لایه‌سازی وِردآ مدل Caramel Layer',
    englishModel: 'Verda Knit Vest',
    brandName: 'Verda Outfit',
    categoryId: 'knitwear',
    categoryLabel: 'بافت و پلیور',
    image: knitVestSvg,
    gallery: [knitVestSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'وست بافت بدون آستین با یقه هفت عمیق و حاشیه کشباف مناسب پوشیدن روی شومیز و تیشرت.',
    fullDescription:
      'جلیقه بافت Caramel Layer یک قطعه کلیدی برای پاییزهای معتدل است که بدون ایجاد حجم اضافه در آستین، به استایل دانشجویی و کژوال شما گرما و عمق می‌دهد.',
    variants: [
      {
        id: 'vest-caramel-free',
        label: 'کاراملی ملایم · Free Size',
        colorName: 'کاراملی ملایم',
        colorHex: '#C9A88C',
        optionGroupLabel: 'سایز و تن‌خور',
        optionValue: 'Free Size (۳۶ تا ۴۴)',
        price: 940000,
        originalPrice: 1120000,
        stock: 18,
        image: knitVestSvg,
      },
    ],
    specs: [
      { label: 'مدل یقه', value: 'یقه هفت (V-Neck) کشباف' },
      { label: 'حلقه آستین', value: 'آزاد برای پوشیدن روی شومیز' },
      { label: 'بافت (نمونه)', value: 'بافت پیچ عمودی ظریف' },
    ],
    faqs: [
      {
        question: 'روی شومیزهای آستین پفی هم قرار می‌گیرد؟',
        answer: 'بله، حلقه آستین باز این وست برای پوشیدن روی شومیزهای آزاد طراحی شده است.',
      },
    ],
  },
  {
    id: 'verda-scarf-beanie',
    title: 'ست شال‌گردن و کلاه بافتنی زمستانه وِردآ مدل Cozy Duo',
    englishModel: 'Verda Winter Scarf & Beanie',
    brandName: 'Verda Outfit',
    categoryId: 'accessories',
    categoryLabel: 'شال و اکسسوری زمستانه',
    image: scarfBeanieSvg,
    gallery: [scarfBeanieSvg],
    hasVariants: false,
    shortDescription:
      'ست شال‌گردن ریشه‌دار سبز مریم‌گلی و کلاه بافتنی کرم لبه تاشو نرم و ضدحساسیت.',
    fullDescription:
      'اکسسوری گرم Cozy Duo برای تکمیل استایل پاییزه و زمستانه شما با پالت رنگ اختصاصی وِردآ طراحی شده و به دلیل لطافت بافت، گرمای دلپذیری در روزهای بادی ایجاد می‌کند.',
    variants: [
      {
        id: 'scarf-set-std',
        label: 'سبز مریم‌گلی و کرم · تک‌سایز',
        colorName: 'سبز مریم‌گلی و کرم',
        colorHex: '#A5C09F',
        optionGroupLabel: 'سایز',
        optionValue: 'تک‌سایز استاندارد زنانه و دخترانه',
        price: 780000,
        stock: 20,
        image: scarfBeanieSvg,
      },
    ],
    specs: [
      { label: 'اقلام ست', value: '۱ عدد شال‌گردن بافت ریشه‌دار + ۱ عدد کلاه کشباف' },
      { label: 'ابعاد شال (نمونه)', value: '۱۸۵ × ۳۲ سانتی‌متر' },
      { label: 'لطافت نخ', value: 'نرم و بدون پرزدهی آزاردهنده' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
