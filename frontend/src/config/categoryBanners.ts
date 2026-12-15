import { siteImages } from './images';
import type { CategoryId, CategoryBannerItem } from '../pages/Home/types';

const banners: Record<CategoryId, CategoryBannerItem> = {
  women: {
    id: 'women-edit',
    category: 'women',
    type: 'image',
    src: siteImages.categories.women,
    imageAlt: 'استایل زنانه از مجموعهٔ لوکسورا',
    eyebrow: 'WOMENSWEAR · THE LUXORA EDIT',
    title: 'استایل تو،\nامضای تو.',
    description: 'انتخاب‌هایی سنجیده برای روزهایی که می‌خواهی خودت باشی.',
    href: '#category-products',
    objectPosition: 'center 30%',
  },
  men: {
    id: 'men-edit',
    category: 'men',
    type: 'image',
    src: siteImages.categories.men,
    imageAlt: 'استایل مردانه از مجموعهٔ لوکسورا',
    eyebrow: 'MENSWEAR · THE LUXORA EDIT',
    title: 'سادگی، با\nحضوری ماندگار.',
    description: 'فرم‌های دقیق و انتخاب‌های بی‌تکلف برای استایلی شخصی.',
    href: '#category-products',
    objectPosition: 'center 30%',
  },
  bags: {
    id: 'bags-edit',
    category: 'bags',
    type: 'image',
    src: siteImages.categories.bags,
    imageAlt: 'کیف‌های مجموعهٔ لوکسورا',
    eyebrow: 'BAGS · THE LUXORA EDIT',
    title: 'جزئیاتی که\nبا تو می‌مانند.',
    description: 'کیف‌هایی برای کامل کردن انتخاب‌های هر روز.',
    href: '#category-products',
    objectPosition: 'center 40%',
  },
  shoes: {
    id: 'shoes-edit',
    category: 'shoes',
    type: 'image',
    src: siteImages.categories.shoes,
    imageAlt: 'کفش‌های مجموعهٔ لوکسورا',
    eyebrow: 'SHOES · THE LUXORA EDIT',
    title: 'هر قدم،\nانتخاب خودت.',
    description: 'مدل‌هایی که مسیر و حال‌وهوای استایلت را همراهی می‌کنند.',
    href: '#category-products',
    objectPosition: 'center 40%',
  },
  accessories: {
    id: 'accessories-edit',
    category: 'accessories',
    type: 'image',
    src: siteImages.categories.accessories,
    imageAlt: 'اکسسوری‌های مجموعهٔ لوکسورا',
    eyebrow: 'ACCESSORIES · THE LUXORA EDIT',
    title: 'جزئیات،\nروایت استایل تو.',
    description: 'اکسسوری‌هایی برای کامل کردن استایل، بدون زیاده‌گویی.',
    href: '#category-products',
    objectPosition: 'center 40%',
  },
};

export function getCategoryBanner(category: CategoryId): CategoryBannerItem {
  return banners[category];
}
