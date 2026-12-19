import type { CategoryId } from './categories';

import mantoLinenImg from '../assets/images/product_manto_linen_1797687905364.jpg';
import blazerOversizeImg from '../assets/images/product_blazer_oversize_1797687905282.jpg';
import shomizSatinImg from '../assets/images/product_shomiz_satin_1797687905366.jpg';
import cropTopImg from '../assets/images/product_crop_top_1797687906427.jpg';
import girlSetImg from '../assets/images/product_girl_set_1797687906706.jpg';
import tweedJacketSvg from '../assets/images/fashion_tweed_jacket.svg';
import beltedMantoSvg from '../assets/images/fashion_belted_manto.svg';
import poplinShirtSvg from '../assets/images/fashion_poplin_shirt.svg';
import pleatedPantsSvg from '../assets/images/fashion_pleated_pants.svg';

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
  coverImage: string;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-manto',
    title: 'مانتو لینن',
    coverImage: mantoLinenImg,
    badge: 'جدید',
    slides: [
      {
        id: 'st-manto-1',
        headline: 'مانتو بلند لینن با برش مینیمال',
        caption: 'خنک، خوش‌ایست و کاربردی برای ست‌های روزمره و کژوال به رنگ کرم شنی.',
        accentLabel: 'مانتو و رویه',
        targetProductId: 'ts-manto-linen',
        gradientClass: 'from-[#f7dadf] via-[#fae8ec] to-[#fcf4f5]',
      },
      {
        id: 'st-manto-2',
        headline: 'انتخاب رنگ و سایز پیش از سفارش',
        caption: 'سایز ۱ و ۲ را بررسی کنید؛ ثبت سفارش اصلی از طریق دایرکت اینستاگرام انجام می‌شود.',
        accentLabel: 'راهنمای خرید',
        targetProductId: 'ts-manto-linen',
        gradientClass: 'from-[#f5d3d9] via-[#f9e5e9] to-[#fdf4f6]',
      },
    ],
  },
  {
    id: 'story-blazer',
    title: 'کت بلیزر',
    coverImage: blazerOversizeImg,
    badge: 'ترند',
    slides: [
      {
        id: 'st-blazer-1',
        headline: 'کت دابل‌برست کالباسی اورسایز',
        caption: 'همراه شومیز ساتن یا کراپ ساده یک استایل مرتب و امروزی می‌سازد.',
        accentLabel: 'کت و بلیزر',
        targetProductId: 'ts-blazer-oversize',
        gradientClass: 'from-[#f4cdd5] via-[#f9e2e7] to-[#fcf2f4]',
      },
    ],
  },
  {
    id: 'story-shomiz',
    title: 'شومیز ساتن',
    coverImage: shomizSatinImg,
    slides: [
      {
        id: 'st-shomiz-1',
        headline: 'درخشش ملایم ساتن نباتی',
        caption: 'پارچه ریزش‌دار با دکمه‌های همرنگ مناسب زیر کت یا استایل تکی.',
        accentLabel: 'شومیز زنانه',
        targetProductId: 'ts-shomiz-satin',
        gradientClass: 'from-[#f7e5e2] via-[#fbefed] to-[#fdf8f7]',
      },
    ],
  },
  {
    id: 'story-crop',
    title: 'کراپ بافت',
    coverImage: cropTopImg,
    badge: 'ویژه',
    slides: [
      {
        id: 'st-crop-1',
        headline: 'کراپ کبریتی یقه خشتی موکا رز',
        caption: 'مدل جوان‌پسند و اقتصادی با بافت کشسان برای استایل لایه‌ای.',
        accentLabel: 'کراپ و تاپ',
        targetProductId: 'ts-crop-ribbed',
        gradientClass: 'from-[#f5d6dc] via-[#fae7eb] to-[#fcf3f4]',
      },
    ],
  },
  {
    id: 'story-sets',
    title: 'ست دخترانه',
    coverImage: girlSetImg,
    slides: [
      {
        id: 'st-sets-1',
        headline: 'ست دوتکه کت کوتاه و شلوار بگ',
        caption: 'ترکیبی هماهنگ از کتان توییل برای یک استایل شیک و بی‌دردسر.',
        accentLabel: 'ست‌های هماهنگ',
        targetProductId: 'ts-girl-set-twill',
        gradientClass: 'from-[#f5e1db] via-[#f9ece8] to-[#fcf6f4]',
      },
    ],
  },
  {
    id: 'story-tweed',
    title: 'کت بوکله',
    coverImage: tweedJacketSvg,
    slides: [
      {
        id: 'st-tweed-1',
        headline: 'نوارکشی رز چرک روی بافت تویید',
        caption: 'انتخابی کلاسیک و دخترانه با دکمه‌های صدفی.',
        accentLabel: 'کالکشن کلاسیک',
        targetProductId: 'ts-tweed-jacket',
        gradientClass: 'from-[#f7dadf] via-[#fae8ec] to-[#fcf3f5]',
      },
    ],
  },
  {
    id: 'story-poplin',
    title: 'شومیز نخی',
    coverImage: poplinShirtSvg,
    slides: [
      {
        id: 'st-poplin-1',
        headline: 'راه‌راه صورتی برای استایل کژوال',
        caption: 'پارچه پاپلین خنک با قواره آزاد و کاربردی.',
        accentLabel: 'استایل روزمره',
        targetProductId: 'ts-shomiz-poplin',
        gradientClass: 'from-[#f5d2da] via-[#f9e4e8] to-[#fdf3f5]',
      },
    ],
  },
  {
    id: 'story-pants',
    title: 'شلوار بگ',
    coverImage: pleatedPantsSvg,
    slides: [
      {
        id: 'st-pants-1',
        headline: 'شلوار بگ پلیسه فاق‌بلند',
        caption: 'هماهنگ با شومیز، کراپ و کت‌های کوتاه فصل.',
        accentLabel: 'آیتم‌های پایه',
        targetProductId: 'ts-pants-pleated',
        gradientClass: 'from-[#f3e3e2] via-[#f8eeed] to-[#fcf7f7]',
      },
    ],
  },
  {
    id: 'story-belted',
    title: 'مانتو خنک',
    coverImage: beltedMantoSvg,
    slides: [
      {
        id: 'st-belted-1',
        headline: 'مانتو کمربنددار صورتی پودری',
        caption: 'فرم آزاد و راحت با رنگ‌بندی لطیف هماهنگ با برند.',
        accentLabel: 'مانتو روزمره',
        targetProductId: 'ts-manto-belted',
        gradientClass: 'from-[#f6d5dc] via-[#fae6ea] to-[#fdf4f6]',
      },
    ],
  },
];
