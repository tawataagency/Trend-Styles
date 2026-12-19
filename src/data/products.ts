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
  styleCode: string;
  collectionName: string;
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
    id: 'ts-manto-linen',
    title: 'مانتو بلند لینن ساده با یقه انگلیسی (نمونه)',
    styleCode: 'TS-MN-101',
    collectionName: 'کالکشن مینیمال بهار و تابستان',
    categoryId: 'manto',
    categoryLabel: 'مانتو',
    image: mantoLinenImg,
    gallery: [mantoLinenImg, beltedMantoSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'مانتو بلند مینیمال با پارچه لینن سبک، یقه انگلیسی تمیز و دکمه‌های همرنگ مناسب استایل روزمره و شیک.',
    fullDescription:
      'این محصول یک نمونه نمایشی برای نشان‌دادن نحوه انتخاب رنگ و سایز در فروشگاه ترند استایل است. برش راسته و قد مناسب این مدل به‌راحتی با شلوارهای بگ و کتانی یا صندل مینیمال ست می‌شود. قیمت‌ها، موجودی و مشخصات درج‌شده نمایشی هستند.',
    variants: [
      {
        id: 'mn-sand-s1',
        label: 'کرم شنی · سایز ۱ (۳۶-۳۸)',
        colorName: 'کرم شنی',
        colorHex: '#d9ccb8',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۱ (مناسب ۳۶ تا ۳۸)',
        price: 1180000,
        originalPrice: 1350000,
        stock: 8,
        image: mantoLinenImg,
      },
      {
        id: 'mn-sand-s2',
        label: 'کرم شنی · سایز ۲ (۴۰-۴۲)',
        colorName: 'کرم شنی',
        colorHex: '#d9ccb8',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۲ (مناسب ۴۰ تا ۴۲)',
        price: 1180000,
        originalPrice: 1350000,
        stock: 5,
        image: mantoLinenImg,
      },
      {
        id: 'mn-blush-s1',
        label: 'صورتی چرک · سایز ۱ (۳۶-۳۸)',
        colorName: 'صورتی چرک',
        colorHex: '#c9a3ac',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۱ (مناسب ۳۶ تا ۳۸)',
        price: 1220000,
        stock: 0,
        image: beltedMantoSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'لینن نخی سبک با ایستایی مناسب' },
      { label: 'قواره و تن‌خور', value: 'راسته و نیمه‌آزاد (مدرن کژوال)' },
      { label: 'قد لباس (نمونه)', value: 'حدود ۱۱۲ سانتی‌متر' },
      { label: 'نحوه بسته شدن', value: 'سه دکمه همرنگ جلو' },
      { label: 'روش نگهداری پیشنهادی', value: 'شستشو با آب سرد و اتوکشی ملایم با بخار' },
    ],
    faqs: [
      {
        question: 'نحوه ثبت سفارش این محصول چگونه است؟',
        answer:
          'در این پیش‌نمایش تنها سبد خرید محلی فعال است. در فروشگاه اصلی ترند استایل، سفارش‌ها از طریق دایرکت اینستاگرام ثبت و هماهنگ می‌شوند.',
      },
      {
        question: 'برای انتخاب دقیق‌تر سایز به چه نکاتی توجه کنم؟',
        answer:
          'پیش از ثبت سفارش اصلی، اندازه‌های عرض سینه، سرشانه و قد مانتو را از روی یک لباس مناسب خودتان اندازه گرفته و با جدول سایز پیج مطابقت دهید.',
      },
    ],
  },
  {
    id: 'ts-blazer-oversize',
    title: 'کت بلیزر دابل‌برست کالباسی اورسایز (نمونه)',
    styleCode: 'TS-BZ-204',
    collectionName: 'کالکشن کژوال و نیمه‌رسمی',
    categoryId: 'blazer',
    categoryLabel: 'کت و بلیزر',
    image: blazerOversizeImg,
    gallery: [blazerOversizeImg, tweedJacketSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'کت بلیزر خوش‌فرم با یقه پهن، دکمه‌های دوردیفه و رنگ کالباسی ملایم؛ کاربردی برای ست‌های روزمره و دورهمی.',
    fullDescription:
      'بلیزر یکی از پایه‌ای‌ترین آیتم‌های کمد دخترانه و زنانه است. این مدل نمایشی با رنگ کالباسی هماهنگ با استایل‌های نود و سفید، به‌راحتی روی شومیز یا کراپ ساده پوشیده می‌شود. اطلاعات فنی و قیمتی این صفحه جهت پیش‌نمایش است.',
    variants: [
      {
        id: 'bz-rose-s1',
        label: 'کالباسی چرک · سایز ۳۶-۳۸',
        colorName: 'کالباسی چرک',
        colorHex: '#b07b84',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۱ (مناسب ۳۶ تا ۳۸)',
        price: 1450000,
        originalPrice: 1690000,
        stock: 9,
        image: blazerOversizeImg,
      },
      {
        id: 'bz-rose-s2',
        label: 'کالباسی چرک · سایز ۴۰-۴۲',
        colorName: 'کالباسی چرک',
        colorHex: '#b07b84',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۲ (مناسب ۴۰ تا ۴۲)',
        price: 1450000,
        originalPrice: 1690000,
        stock: 4,
        image: blazerOversizeImg,
      },
      {
        id: 'bz-espresso-s1',
        label: 'ذغالی گرم · سایز ۳۶-۳۸',
        colorName: 'ذغالی گرم',
        colorHex: '#3c3134',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۱ (مناسب ۳۶ تا ۳۸)',
        price: 1490000,
        stock: 3,
        image: blazerOversizeImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ مازراتی لطیف همراه آستر داخلی' },
      { label: 'نوع برش', value: 'اورسایز کنترل‌شده با اپل ظریف سرشانه' },
      { label: 'مدل دکمه', value: 'دابل‌برست (دوردیفه) رنگ قهوه‌ای دودی' },
      { label: 'مناسب برای', value: 'استایل روزمره شیک، دانشگاه و مهمانی' },
    ],
    faqs: [
      {
        question: 'آیا این کت برای استفاده با شلوار بگ مناسب است؟',
        answer:
          'بله، طول استاندارد بلیزر در کنار شلوار بگ یا مام‌فیت استایل مدرن و متعادلی ایجاد می‌کند.',
      },
    ],
  },
  {
    id: 'ts-shomiz-satin',
    title: 'شومیز ساتن آستین‌بلند مرواریدی (نمونه)',
    styleCode: 'TS-SH-302',
    collectionName: 'کالکشن ترند روز',
    categoryId: 'shomiz',
    categoryLabel: 'شومیز',
    image: shomizSatinImg,
    gallery: [shomizSatinImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'شومیز لطیف با درخشش ملایم ساتن نباتی و مچ‌های پهن؛ انتخابی شیک برای زیر کت یا استایل تکی.',
    fullDescription:
      'طراحی ساده و کلاسیک این شومیز ساتن باعث می‌شود هم برای استایل‌های نیمه‌رسمی زیر بلیزر و هم برای ترکیب‌های روزمره دخترانه کاربرد داشته باشد. تمام داده‌ها و قیمت‌های درج‌شده نمایشی هستند.',
    variants: [
      {
        id: 'sh-ivory-free',
        label: 'نباتی شامپاینی · فری‌سایز',
        colorName: 'نباتی شامپاینی',
        colorHex: '#ede3d6',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز (مناسب ۳۶ تا ۴۲)',
        price: 780000,
        originalPrice: 890000,
        stock: 14,
        image: shomizSatinImg,
      },
      {
        id: 'sh-blush-free',
        label: 'صورتی پودری · فری‌سایز',
        colorName: 'صورتی پودری',
        colorHex: '#ecd2d7',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز (مناسب ۳۶ تا ۴۲)',
        price: 780000,
        stock: 7,
        image: shomizSatinImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ساتن ابریشمی سبک و ریزش‌دار' },
      { label: 'یقه و آستین', value: 'یقه برگردان کلاسیک، مچ دکمه‌دار' },
      { label: 'قد لباس (نمونه)', value: 'حدود ۶۶ سانتی‌متر' },
      { label: 'مراقبت از پارچه', value: 'شستشوی دستی با شوینده ملایم' },
    ],
    faqs: [
      {
        question: 'آیا پارچه بدن‌نماست؟',
        answer:
          'مدل نمونه با بافت ساتن متراکم در نظر گرفته شده؛ برای اطمینان از رنگ‌های روشن در سفارش واقعی، از طریق دایرکت استعلام بگیرید.',
      },
    ],
  },
  {
    id: 'ts-crop-ribbed',
    title: 'کراپ بافت کبریتی یقه خشتی (نمونه)',
    styleCode: 'TS-CR-405',
    collectionName: 'کالکشن دخترانه روزمره',
    categoryId: 'crop',
    categoryLabel: 'کراپ و تاپ',
    image: cropTopImg,
    gallery: [cropTopImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'کراپ جذب و کشسان با بافت کبریتی ریز و یقه خشتی مدرن؛ ایده‌آل برای زیر کت و مانتوهای جلوباز.',
    fullDescription:
      'این کراپ نمونه برای نمایش محصولات جوان‌پسند و اقتصادی ترند استایل طراحی شده است. یقه خشتی و رنگ موکا-رز آن جلوه‌ای مرتب و ترند در کنار شلوار فاق‌بلند می‌سازد.',
    variants: [
      {
        id: 'cr-mocha-free',
        label: 'موکا رز · فری‌سایز',
        colorName: 'موکا رز',
        colorHex: '#a5796e',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز کشسان (۳۴ تا ۴۰)',
        price: 420000,
        originalPrice: 510000,
        stock: 22,
        image: cropTopImg,
      },
      {
        id: 'cr-cream-free',
        label: 'شیری · فری‌سایز',
        colorName: 'شیری',
        colorHex: '#f1ebe4',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز کشسان (۳۴ تا ۴۰)',
        price: 420000,
        stock: 11,
        image: cropTopImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'بافت کبریتی پنبه‌ای کشسان' },
      { label: 'مدل یقه', value: 'یقه خشتی (مربع)' },
      { label: 'قد کار (نمونه)', value: 'حدود ۴۲ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا پس از شستشو تغییر فرم می‌دهد؟',
        answer: 'توصیه می‌شود با آب ولرم و بدون چنگ‌زدن شدید شسته شده و به‌صورت افقی خشک شود.',
      },
    ],
  },
  {
    id: 'ts-girl-set-twill',
    title: 'ست دوتکه کت کوتاه و شلوار بگ کتان (نمونه)',
    styleCode: 'TS-ST-501',
    collectionName: 'کالکشن ست‌های دخترانه و زنانه',
    categoryId: 'sets',
    categoryLabel: 'ست‌های دخترانه',
    image: girlSetImg,
    gallery: [girlSetImg, pleatedPantsSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'ست کژوال هماهنگ شامل کت کوتاه دکمه‌دار و شلوار بگ فاق‌بلند از پارچه کتان توییل خوش‌ایست.',
    fullDescription:
      'اگر به دنبال یک استایل کامل و بی‌دردسر هستید، ست دوتکه کتان گزینه‌ای مدرن و کاربردی است. هر آیتم را می‌توان به‌صورت جداگانه هم با لباس‌های دیگر کمد ست کرد. مشخصات و قیمت‌ها نمایشی هستند.',
    variants: [
      {
        id: 'st-taupe-s1',
        label: 'نسکافه‌ای ملایم · سایز ۳۶-۳۸',
        colorName: 'نسکافه‌ای ملایم',
        colorHex: '#bba795',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'ست دوتکه · سایز ۳۶-۳۸',
        price: 1680000,
        originalPrice: 1920000,
        stock: 6,
        image: girlSetImg,
      },
      {
        id: 'st-taupe-s2',
        label: 'نسکافه‌ای ملایم · سایز ۴۰-۴۲',
        colorName: 'نسکافه‌ای ملایم',
        colorHex: '#bba795',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'ست دوتکه · سایز ۴۰-۴۲',
        price: 1680000,
        stock: 4,
        image: girlSetImg,
      },
    ],
    specs: [
      { label: 'اجزای ست', value: 'کت کوتاه جلو دکمه‌دار + شلوار بگ کمر بلند' },
      { label: 'جنس پارچه (نمونه)', value: 'کتان توییل لطیف و چهارفصل' },
      { label: 'استایل', value: 'کژوال، مدرن و دخترانه' },
      { label: 'نحوه سفارش واقعی', value: 'هماهنگی از طریق دایرکت اینستاگرام' },
    ],
    faqs: [
      {
        question: 'آیا امکان خرید تکی کت یا شلوار وجود دارد؟',
        answer:
          'در این پیش‌نمایش محصول به‌صورت ست دوتکه تعریف شده است؛ شرایط فروش تکی در فروشگاه اصلی از طریق دایرکت اعلام می‌شود.',
      },
    ],
  },
  {
    id: 'ts-tweed-jacket',
    title: 'کت کوتاه بوکله با نوارکشی رز چرک (نمونه)',
    styleCode: 'TS-BZ-208',
    collectionName: 'کالکشن کلاسیک مدرن',
    categoryId: 'blazer',
    categoryLabel: 'کت و بلیزر',
    image: tweedJacketSvg,
    gallery: [tweedJacketSvg],
    hasVariants: false,
    bestSellerRank: 6,
    shortDescription:
      'کت کوتاه با بافت تویید لطیف، دکمه‌های تزئینی صدفی و نوارکشی کنتراست به رنگ برند.',
    fullDescription:
      'مدل نمونه برای علاقه‌مندان به استایل‌های کلاسیک‌-دخترانه؛ فرم کوتاه و جیب‌های نما روی لباس جلوه‌ای مرتب و شیک ایجاد می‌کنند.',
    variants: [
      {
        id: 'tw-cream-std',
        label: 'کرم بافت‌دار · فری‌سایز ۳۶-۴۰',
        colorName: 'کرم بافت‌دار',
        colorHex: '#e6dcd9',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (مناسب ۳۶ تا ۴۰)',
        price: 1320000,
        originalPrice: 1490000,
        stock: 7,
        image: tweedJacketSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'تویید / بوکله سبک' },
      { label: 'جزئیات طراحی', value: 'نوارکشی لبه و دکمه‌های تزئینی' },
      { label: 'قد لباس (نمونه)', value: 'حدود ۵۴ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'ts-manto-belted',
    title: 'مانتو کمربنددار خنک روزمره صورتی پودری (نمونه)',
    styleCode: 'TS-MN-109',
    collectionName: 'کالکشن روزمره ترند',
    categoryId: 'manto',
    categoryLabel: 'مانتو',
    image: beltedMantoSvg,
    gallery: [beltedMantoSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'مانتو خنک با تن‌خور راحت، کمربند هم‌جنس قابل تنظیم و رنگ صورتی پودری ملایم.',
    fullDescription:
      'این مدل نمایشی با فرم آزاد و کمربند جداگانه به شما اجازه می‌دهد هم به‌صورت جلوباز و هم با کمر جمع استایل متفاوتی بسازید.',
    variants: [
      {
        id: 'mn-blush-belt-std',
        label: 'صورتی پودری · فری‌سایز ۳۶-۴۴',
        colorName: 'صورتی پودری',
        colorHex: '#f4dce1',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (۳۶ تا ۴۴)',
        price: 890000,
        originalPrice: 1050000,
        stock: 15,
        image: beltedMantoSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'نخی ابروبادی خنک' },
      { label: 'لوازم همراه', value: 'کمربند پارچه‌ای همرنگ' },
      { label: 'مناسب فصل', value: 'بهار و تابستان' },
    ],
    faqs: [],
  },
  {
    id: 'ts-shomiz-poplin',
    title: 'شومیز پاپلین راه‌راه آزاد دخترانه (نمونه)',
    styleCode: 'TS-SH-311',
    collectionName: 'کالکشن کژوال جوان‌پسند',
    categoryId: 'shomiz',
    categoryLabel: 'شومیز',
    image: poplinShirtSvg,
    gallery: [poplinShirtSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'شومیز آزاد با راه‌راه‌های ظریف سفید و صورتی، جیب سینه و یقه کلاسیک مرتب.',
    fullDescription:
      'شومیز راه‌راه پاپلین یک انتخاب همه‌کاره برای استایل‌های کژوال روزمره، روی کراپ یا داخل شلوار جین و پارچه‌ای است.',
    variants: [
      {
        id: 'sh-stripe-std',
        label: 'راه‌راه سفید-صورتی · فری‌سایز',
        colorName: 'راه‌راه صورتی',
        colorHex: '#e9c9cf',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز اورسایز (۳۶ تا ۴۴)',
        price: 690000,
        stock: 18,
        image: poplinShirtSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'پاپلین نخی خنک' },
      { label: 'طرح', value: 'راه‌راه عمودی ظریف' },
      { label: 'قواره', value: 'آزاد و اورسایز' },
    ],
    faqs: [],
  },
  {
    id: 'ts-pants-pleated',
    title: 'شلوار بگ پلیسه کمر بلند کرم خاکی (نمونه)',
    styleCode: 'TS-PT-602',
    collectionName: 'کالکشن پایه کمد',
    categoryId: 'pants',
    categoryLabel: 'شلوار',
    image: pleatedPantsSvg,
    gallery: [pleatedPantsSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'شلوار بگ فاق‌بلند با پیلی‌های جلوی تمیز، جیب کاربردی و ایستایی آزاد و خوش‌فرم.',
    fullDescription:
      'این شلوار نمونه در کنار کراپ بافت، شومیز ساتن و کت بلیزر به‌خوبی ست می‌شود و تناسب اندام را زیباتر نشان می‌دهد.',
    variants: [
      {
        id: 'pt-taupe-38',
        label: 'خاکی روشن · سایز ۳۸',
        colorName: 'خاکی روشن',
        colorHex: '#cfc1bb',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸',
        price: 940000,
        originalPrice: 1090000,
        stock: 10,
        image: pleatedPantsSvg,
      },
      {
        id: 'pt-taupe-40',
        label: 'خاکی روشن · سایز ۴۰',
        colorName: 'خاکی روشن',
        colorHex: '#cfc1bb',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰',
        price: 940000,
        stock: 6,
        image: pleatedPantsSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ گاواردین ریزش‌دار' },
      { label: 'نوع فاق', value: 'بلند همراه پل کمربند' },
      { label: 'فرم دمپا', value: 'گشاد و راسته (بگ)' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
