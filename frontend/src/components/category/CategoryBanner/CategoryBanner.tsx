import { ArrowDown } from 'lucide-react';

import type { CategoryId } from '../../../pages/Home/types';
import { getCategoryBanner } from '../../../config/categoryBanners';

import styles from './CategoryBanner.module.css';

interface CategoryBannerProps {
  category: CategoryId;
}

const CATEGORY_INDEX: Record<CategoryId, string> = {
  women: '01',
  men: '02',
  bags: '03',
  shoes: '04',
  accessories: '05',
};

const CATEGORY_LABELS: Record<CategoryId, string> = {
  women: 'WOMENSWEAR',
  men: 'MENSWEAR',
  bags: 'BAGS',
  shoes: 'SHOES',
  accessories: 'ACCESSORIES',
};

export function CategoryBanner({ category }: CategoryBannerProps) {
  const currentBanner = getCategoryBanner(category);
  const categoryIndex = CATEGORY_INDEX[category];

  if (!currentBanner) return null;

  return (
    <section
      className={styles.banner}
      aria-labelledby={`${currentBanner.id}-heading`}
    >
      <div className={styles.media} aria-label={currentBanner.imageAlt}>
        {currentBanner.type === 'video' ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={currentBanner.poster}
            className={styles.mediaElement}
            aria-hidden="true"
          >
            <source src={currentBanner.src} type="video/mp4" />
          </video>
        ) : (
          <img
            src={currentBanner.src}
            alt={
              currentBanner.imageAlt ??
              currentBanner.title.replace('\n', ' ')
            }
            className={styles.mediaElement}
            style={{ objectPosition: currentBanner.objectPosition }}
            decoding="async"
            fetchPriority="high"
            loading="eager"
          />
        )}

        <div className={styles.mediaShade} aria-hidden="true" />
        <div className={styles.mediaTopline} aria-hidden="true" dir="ltr">
          <span>LUXORA</span>
          <span className={styles.mediaToplineRule} />
          <span>EST. 2026</span>
        </div>
        <div className={styles.mediaCaption} aria-hidden="true" dir="ltr">
          <span>{CATEGORY_LABELS[category]}</span>
          <span>{categoryIndex} — 05</span>
        </div>
      </div>

      <div className={styles.content} dir="rtl">
        <span className={styles.contentWatermark} aria-hidden="true">
          {categoryIndex}
        </span>
        <div className={styles.contentInner}>
          <p className={styles.contentIndex} dir="ltr">
            <span>{categoryIndex}</span>
            <span className={styles.contentIndexRule} aria-hidden="true" />
            <span>THE LUXORA EDIT</span>
          </p>

          {currentBanner.eyebrow ? (
            <p className={styles.eyebrow}>{currentBanner.eyebrow}</p>
          ) : null}

          <h1 id={`${currentBanner.id}-heading`} className={styles.title}>
            {currentBanner.title.split('\n').map((line, index) => (
              <span
                key={`${index}-${line}`}
                className={
                  index === 1 ? styles.titleAccent : styles.titleLine
                }
              >
                {line}
              </span>
            ))}
          </h1>

          {currentBanner.description ? (
            <p className={styles.description}>{currentBanner.description}</p>
          ) : null}

          {currentBanner.href ? (
            <a href={currentBanner.href} className={styles.cta}>
              <span>مشاهده محصولات</span>
              <span className={styles.ctaIcon} aria-hidden="true">
                <ArrowDown size={16} strokeWidth={1.6} />
              </span>
            </a>
          ) : null}

          <div className={styles.contentFooter} aria-hidden="true" dir="ltr">
            <span className={styles.contentFooterRule} />
            <span>AN EDIT OF YOUR OWN</span>
          </div>
        </div>
      </div>
    </section>
  );
}
