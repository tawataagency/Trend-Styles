import type { CategoryId } from './categories';

import heroFashionImg from '../assets/images/hero_trend_fashion_1797687905574.jpg';
import mantoLinenImg from '../assets/images/product_manto_linen_1797687905364.jpg';
import blazerOversizeImg from '../assets/images/product_blazer_oversize_1797687905282.jpg';
import shomizSatinImg from '../assets/images/product_shomiz_satin_1797687905366.jpg';
import cropTopImg from '../assets/images/product_crop_top_1797687906427.jpg';
import girlSetImg from '../assets/images/product_girl_set_1797687906706.jpg';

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
  imageObjectClass?: string;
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

export interface StyleHighlightItem {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-new-collection',
    eyebrow: 'کالکشن جدید ترند استایل',
    title: 'استایل مدرن، شیک و اقتصادی',
    subtitle:
      'مانتوهای لینن، کت‌های بلیزر و شومیزهای لطیف مطابق با ترندهای روز — دوخت تمیز و قیمت منصفانه',
    ctaLabel: 'مشاهده مانتو لینن',
    targetProductId: 'ts-manto-linen',
    image: heroFashionImg,
    gradientBg: 'from-[#f7dadf] via-[#fae6ea] to-[#f8eff1]',
    imageObjectClass: 'w-full h-full object-cover object-left',
  },
  {
    id: 'slide-blazer-edit',
    eyebrow: 'پیشنهاد ویژه استایل کژوال',
    title: 'کت بلیزر دابل‌برست کالباسی',
    subtitle:
      'فرم اورسایز خوش‌ایست برای ست‌کردن روی شومیز ساتن یا کراپ ساده در دورهمی و استفاده روزمره',
    ctaLabel: 'مشاهده کت بلیزر',
    targetProductId: 'ts-blazer-oversize',
    image: blazerOversizeImg,
    gradientBg: 'from-[#f7dadf] via-[#f9e5e9] to-[#fcf2f4]',
    imageObjectClass: 'w-full sm:w-[52%] h-full object-contain bg-[#f7f3f4]',
  },
  {
    id: 'slide-girl-sets',
    eyebrow: 'ترکیب هماهنگ دخترانه و زنانه',
    title: 'ست‌های دوتکه کتان ترند',
    subtitle:
      'انتخابی راحت، جوان‌پسند و به‌روز؛ مناسب استایل روزمره با امکان ست‌کردن جداگانه هر آیتم',
    ctaLabel: 'مشاهده ست‌های دخترانه',
    targetCategory: 'sets',
    image: girlSetImg,
    gradientBg: 'from-[#f7dce0] via-[#fae8ec] to-[#f9f1ef]',
    imageObjectClass: 'w-full sm:w-[52%] h-full object-contain bg-[#f7f3f4]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-manto',
    tag: 'استایل روزمره',
    title: 'مانتوهای لینن و خنک',
    subtitle: 'برش مینیمال و راحت',
    categoryId: 'manto',
    image: mantoLinenImg,
    surfaceGradient: 'from-[#f7dadf] via-[#fae9ec] to-[#fcf4f5]',
  },
  {
    id: 'quad-blazer',
    tag: 'شیک و امروزی',
    title: 'کت و بلیزر زنانه',
    subtitle: 'اورسایز و مجلسی',
    categoryId: 'blazer',
    image: blazerOversizeImg,
    surfaceGradient: 'from-[#f4ced6] via-[#f9e2e7] to-[#fcf1f3]',
  },
  {
    id: 'quad-shomiz',
    tag: 'لطیف و ترند',
    title: 'شومیزهای ساتن و نخی',
    subtitle: 'مناسب زیر کت و تکی',
    categoryId: 'shomiz',
    image: shomizSatinImg,
    surfaceGradient: 'from-[#f7e7e4] via-[#fbf0ee] to-[#fdf8f7]',
  },
  {
    id: 'quad-crop',
    tag: 'دخترانه و جوان‌پسند',
    title: 'کراپ و تاپ بافت',
    subtitle: 'رنگ‌های نود و خاص',
    categoryId: 'crop',
    image: cropTopImg,
    surfaceGradient: 'from-[#f5d5db] via-[#fae6ea] to-[#fcf3f4]',
  },
];

export const STYLE_PILLARS_ROW_1: StyleHighlightItem[] = [
  { id: 'sp-1', name: 'Minimal Chic', subtitle: 'استایل مینیمال و ساده' },
  { id: 'sp-2', name: 'Daily Casual', subtitle: 'راحت و روزمره' },
  { id: 'sp-3', name: 'Soft Blush', subtitle: 'رنگ‌های ملایم و دخترانه' },
  { id: 'sp-4', name: 'Clean Stitch', subtitle: 'تمرکز بر کیفیت دوخت' },
  { id: 'sp-5', name: 'Smart Price', subtitle: 'قیمت اقتصادی و منصفانه' },
  { id: 'sp-6', name: 'Layered Look', subtitle: 'مناسب ست‌های لایه‌ای' },
];

export const STYLE_PILLARS_ROW_2: StyleHighlightItem[] = [
  { id: 'sp-7', name: 'Linen Season', subtitle: 'پارچه‌های خنک و سبک' },
  { id: 'sp-8', name: 'Blazer Edit', subtitle: 'کت‌های اورسایز ترند' },
  { id: 'sp-9', name: 'Satin Touch', subtitle: 'شومیزهای لطیف و شیک' },
  { id: 'sp-10', name: 'Matching Sets', subtitle: 'ست‌های دوتکه هماهنگ' },
  { id: 'sp-11', name: 'Trend.Shop', subtitle: 'سفارش از دایرکت اینستاگرام' },
  { id: 'sp-12', name: 'Neutral Tone', subtitle: 'پالت نود، کرم و رز' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-manto-blazer',
    title: 'مانتو و کت‌های بلیزر',
    subtitle: 'مدل‌های خوش‌فرم برای استایل رسمی و کژوال',
    categoryId: 'blazer',
    image: blazerOversizeImg,
  },
  {
    id: 'spot-sets-shomiz',
    title: 'ست‌های دخترانه و شومیز',
    subtitle: 'ترکیب‌های هماهنگ با رنگ‌های ترند فصل',
    categoryId: 'sets',
    image: girlSetImg,
  },
];
