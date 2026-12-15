import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

import type { Product } from '../../types/product';
import { formatPrice } from '../../lib/formatCurrency';
import { useWishlist } from '../../hooks/useWishlist';

import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
  variant?: 'standard' | 'editorial' | 'category';
}

export function ProductCard({
  product,
  variant = 'standard',
}: ProductCardProps) {
  const {
    name,
    price,
    originalPrice,
    currency,
    imageSrc,
    imageAlt,
    badge,
    href,
  } = product;

  const { isInWishlist, toggleProduct } = useWishlist();
  const wishlisted = isInWishlist(product.id);
  const [heartPulse, setHeartPulse] = useState(false);

  const handleWishlist = () => {
    toggleProduct(product);
    setHeartPulse(true);
    window.setTimeout(() => setHeartPulse(false), 320);
  };

  return (
    <article
      className={`${styles.card} ${
        variant === 'editorial'
          ? styles.editorialCard
          : variant === 'category'
          ? styles.categoryCard
          : ''
      }`}
    >
      <div className={styles.imageWrapper}>
        <Link
          to={href}
          className={styles.imageLink}
          aria-label={`مشاهده ${name}`}
        >
          <img
            src={imageSrc}
            alt={imageAlt}
            className={styles.image}
            loading="lazy"
            decoding="async"
          />
        </Link>

        {badge ? (
          <span
            className={`${styles.badge} ${
              variant === 'category' ? styles.categoryBadge : ''
            } ${
              variant === 'category' && badge === 'تخفیف'
                ? styles.saleBadge
                : ''
            } ${
              variant === 'category' && badge === 'جدید'
                ? styles.newBadge
                : ''
            }`}
          >
            {badge}
          </span>
        ) : null}

        <button
          type="button"
          className={`${styles.wishlistButton} ${
            wishlisted ? styles.wishlistActive : ''
          } ${heartPulse ? styles.wishlistPulse : ''}`}
          aria-label={
            wishlisted
              ? `حذف ${name} از علاقه‌مندی‌ها`
              : `افزودن ${name} به علاقه‌مندی‌ها`
          }
          aria-pressed={wishlisted}
          onClick={handleWishlist}
        >
          <Heart
            size={19}
            strokeWidth={1.7}
            className={styles.wishlistIcon}
            fill={wishlisted ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      <Link to={href} className={styles.infoLink}>
        <div className={styles.info}>
          <h3 className={styles.name}>{name}</h3>
          <div className={styles.priceGroup}>
            <span className={styles.price}>
              {formatPrice(price)} {currency}
            </span>
            {originalPrice && originalPrice > price ? (
              <span className={styles.originalPrice}>
                {formatPrice(originalPrice)} {currency}
              </span>
            ) : null}
          </div>
        </div>
      </Link>
    </article>
  );
}
