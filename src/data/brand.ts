export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  blush: string;
  blushSoft: string;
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
  orderMethodNote: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'trendstyles',
  persianName: 'ترند استایل',
  latinName: 'Trend.Shop',
  domainTitle: 'پوشاک زنانه و دخترانه',
  slogan: 'استایل ترند، دوخت تمیز و قیمت منصفانه',
  description:
    'ترند استایل (Trend.Shop) فروشگاه آنلاین پوشاک زنانه و دخترانه با تمرکز بر مانتو، کت، شومیز، کراپ و ست‌های مدرن و کژوال است؛ ترکیبی از مدل‌های مطابق ترند روز، کیفیت دوخت قابل اعتماد و قیمت اقتصادی.',
  orderMethodNote: 'ثبت سفارش در نسخه اصلی این فروشگاه از طریق دایرکت اینستاگرام انجام می‌شود.',
  previewNotice:
    'پیش‌نمایش طراحی فروشگاه؛ محصولات، قیمت‌ها، موجودی و مشخصات نمایشی هستند. ثبت سفارش اصلی از طریق دایرکت اینستاگرام انجام می‌شود.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/710831088_18105918838788875_6790776585559534036_n_0004d72a.jpg`,
  palette: {
    primary: '#9e5a68',
    primaryHover: '#854654',
    primarySoft: 'rgba(158, 90, 104, 0.12)',
    blush: '#f7dadf',
    blushSoft: '#fcf1f3',
    secondary: '#4f6d5e',
    background: '#fdf9fa',
    surface: '#ffffff',
    surfaceAlt: '#f8ecef',
    text: '#2c2124',
    muted: '#705a60',
    border: '#ebd7dc',
    dark: '#2c2124',
    darkElevated: '#ffffff',
  },
  searchKeywords: [
    'مانتو لینن',
    'کت بلیزر',
    'شومیز ساتن',
    'کراپ بافت',
    'ست دخترانه',
    'شلوار بگ',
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
  root.style.setProperty('--brand-blush', palette.blush);
  root.style.setProperty('--brand-blush-soft', palette.blushSoft);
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
