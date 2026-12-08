export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  accent: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'verda-outfit',
  persianName: 'وِردآ',
  latinName: 'Verda Outfit',
  domainTitle: 'پوشاک ترند زنانه و دخترانه',
  slogan: 'استایل راحت، شیک و متفاوت برای هر روز',
  description:
    'پیش‌نمایش فروشگاه اینترنتی وِردآ برای عرضه انواع پوشاک زنانه و دخترانه شامل لباس بافت، کاردیگن، دورس و هودی با تمرکز بر استایل‌های کژوال، اسپرت، پینترستی و کالکشن‌های پاییزه و زمستانه.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها، سایزبندی و موجودی این صفحه نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/764954111_18147159010525399_1411503085122110884_n_4ea178f8.jpg`,
  palette: {
    primary: '#52844b',
    primaryHover: '#426e3c',
    primarySoft: 'rgba(173, 208, 166, 0.36)',
    accent: '#add0a6',
    secondary: '#3f7348',
    background: '#f9fcf8',
    surface: '#ffffff',
    surfaceAlt: '#edf5eb',
    text: '#1b2d1a',
    muted: '#536952',
    border: '#d7e6d4',
    dark: '#add0a6',
    darkElevated: '#e8f3e5',
  },
  searchKeywords: [
    'کاردیگن بافت',
    'هودی اورسایز',
    'دورس کژوال',
    'پلیور یقه اسکی',
    'ست اسپرت پاییزه',
    'شال و کلاه بافت',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-accent', palette.accent);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
