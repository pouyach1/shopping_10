import type { Currency } from './common';

export type ProductCategory =
  | 'women'
  | 'men'
  | 'bags'
  | 'shoes'
  | 'accessories';

export interface Product {
  id: string;
  name: string;
  category?: ProductCategory;
  price: number;
  originalPrice?: number;
  currency: Currency;
  imageSrc: string;
  imageAlt: string;
  badge?: string;
  href: string;
}
