export type CategoryId =
  | 'all'
  | 'manto'
  | 'blazer'
  | 'shomiz'
  | 'crop'
  | 'sets'
  | 'pants';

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
    description: 'نمایش تمام مدل‌های زنانه و دخترانه در پیش‌نمایش ترند استایل',
  },
  {
    id: 'manto',
    title: 'مانتو',
    shortTitle: 'مانتو',
    description: 'مانتوهای لینن، کژوال و مینیمال مناسب استفاده روزمره و قرارهای دوستانه',
  },
  {
    id: 'blazer',
    title: 'کت و بلیزر',
    shortTitle: 'کت',
    description: 'کت‌های اورسایز، فوتر و مجلسی با برش مدرن و دوخت تمیز',
  },
  {
    id: 'shomiz',
    title: 'شومیز',
    shortTitle: 'شومیز',
    description: 'شومیزهای ساتن، پاپلین و نخی لطیف با رنگ‌های ملایم و پرطرفدار',
  },
  {
    id: 'crop',
    title: 'کراپ و تاپ',
    shortTitle: 'کراپ',
    description: 'کراپ‌های کبریتی، بافت سبک و مدل‌های ترند مناسب استایل لایه‌ای',
  },
  {
    id: 'sets',
    title: 'ست‌های دخترانه',
    shortTitle: 'ست‌ها',
    description: 'ست‌های دوتکه هماهنگ و کاربردی برای استایل راحت و امروزی',
  },
  {
    id: 'pants',
    title: 'شلوار',
    shortTitle: 'شلوار',
    description: 'شلوارهای بگ، راسته و پلیسه با تن‌خور آزاد و خوش‌فرم',
  },
];
