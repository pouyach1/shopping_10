/**
 * Shared LUXORA home page content.
 */

export const homeContent = {
  hero: {
    eyebrow: 'THE LUXORA EDIT / 2026',
    title: 'The art of\neveryday.',
    description: 'Modern essentials, thoughtfully selected.',
    primaryCta: {
      label: 'Explore the collection',
      href: '/shop',
    },
  },

  categories: {
    title: 'دسته‌بندی‌ها',
    description: 'A quick path to your next favorite.',
  },

  bestSellers: {
    title: 'پرفروش‌ترین‌ها',
    description: 'انتخاب‌های محبوب مشتریان برای شروع خرید',
  },

  promo: {
    title: 'اکسسوری‌های فصل',
    description: 'کیف، کفش و جزئیاتی که استایل روزمره را کامل می‌کنند.',
    ctaLabel: 'مشاهده اکسسوری‌ها',
    ctaHref: '/category/accessories',
  },
} as const;
