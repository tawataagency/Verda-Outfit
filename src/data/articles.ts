import heroVerdaLookbookImg from '../assets/images/hero_verda_autumn_collection_1796735666750.jpg';
import chunkyCardiganImg from '../assets/images/product_chunky_cardigan_1796735666822.jpg';
import oversizedHoodieImg from '../assets/images/product_oversized_hoodie_1796735666531.jpg';
import crewneckDorsImg from '../assets/images/product_crewneck_dors_1796735666692.jpg';

export interface MagazineArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  dateLabel: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export const MAGAZINE_ARTICLES: MagazineArticle[] = [
  {
    id: 'art-layering-guide',
    title: 'راهنمای لایه‌سازی پینترستی در پاییز: چطور کاردیگن بافت را ست کنیم؟',
    excerpt:
      'ایده‌های کاربردی برای ترکیب کاردیگن‌های دکمه‌دار با تیشرت پایه، شلوار واید و رنگ‌های خنثی.',
    content: [
      'راز استایل‌های پینترستی پاییزه در بازی هوشمندانه با لایه‌ها و بافت‌های متفاوت است؛ یعنی کنار هم قرار دادن یک پارچه نخی صاف در زیر و یک بافت درشت یا کاردیگن روی آن.',
      'اگر کاردیگن قواره آزاد و گیس‌بافت دارید، بستن فقط دو دکمه میانی و پوشیدن یک شلوار راسته یا واید فاق‌بلند باعث می‌شود تناسب قد و فرم اندام حفظ شود.',
      'انتخاب پالت رنگی نزدیک به طبیعت مثل کرم جو دوسر، سبز مریم‌گلی و موکا هماهنگی چشم‌نوازی ایجاد می‌کند که به‌سادگی با کیف و کفش‌های روزمره ست می‌شود.',
    ],
    author: 'تحریریه مد وِردآ',
    dateLabel: 'آذر ۱۴۰۵',
    readTime: '۵ دقیقه',
    image: heroVerdaLookbookImg,
    featured: true,
  },
  {
    id: 'art-dors-fabric',
    title: 'دورس سه‌نخ توکرکی یا دونخ؟ راهنمای انتخاب هودی و سوئیشرت راحت',
    excerpt: 'شناخت ضخامت پارچه، ایستایی کلاه و میزان گرمای مدل‌های کژوال و اسپرت.',
    content: [
      'پارچه دورس سه‌نخ توکرکی به دلیل لایه نرم داخلی، برای روزهای سرد پاییز و زمستان گرمای بیشتر و ایستایی محکم‌تری در تن‌خور اورسایز دارد.',
      'در مقابل، مدل‌های سبک‌تر برای هوای معتدل اوایل پاییز یا پوشیدن زیر کت‌های پاییزی آزادی حرکت بیشتری می‌دهند.',
    ],
    author: 'استایل‌بوک وِردآ',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: oversizedHoodieImg,
  },
  {
    id: 'art-knitwear-care',
    title: 'نکات شست‌وشو و نگهداری لباس‌های بافتنی تا بدون پرزدهی بمانند',
    excerpt: 'روش صحیح شستن، آبکشی و خشک‌کردن پلیور و کاردیگن برای حفظ فرم اولیه.',
    content: [
      'برای اینکه بافت مورد علاقه‌تان دفرمه نشود، آن را با آب سرد و شوینده ملایم به‌صورت دستی یا با برنامه شست‌وشوی پشمی بشویید و هرگز از چوب‌لباسی آویزان نکنید.',
      'خشک کردن لباس بافت به‌صورت افقی روی حوله تمیز و تا کردن آن در کمد، عمر بافت را چندین فصل افزایش می‌دهد.',
    ],
    author: 'تحریریه مد وِردآ',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: chunkyCardiganImg,
  },
  {
    id: 'art-capsule-wardrobe',
    title: 'ساخت کمد کپسولی پاییز و زمستان با ۵ آیتم کاربردی و ماندگار',
    excerpt: 'چطور با چند دورس، پلیور و کاردیگن خنثی ده‌ها ترکیب متفاوت بسازیم؟',
    content: [
      'داشتن یک کاردیگن کرم، یک هودی سبز مریم‌گلی، یک دورس موکا، یک پلیور یقه اسکی و یک ست اسپرت ذغالی، پایه ساخت استایل‌های متعدد برای دانشگاه، خرید و دورهمی‌هاست.',
    ],
    author: 'تحریریه مد وِردآ',
    dateLabel: 'مهر ۱۴۰۵',
    readTime: '۳ دقیقه',
    image: crewneckDorsImg,
  },
];
