import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

import { Reveal } from '../../ui/Reveal';

import styles from './PromoBanner.module.css';

interface PromoBannerProps {
  title: string;
  description?: string;
  ctaLabel: string;
  ctaHref: string;
  imageSrc: string;
  imageAlt: string;
}

export function PromoBanner({
  title,
  description,
  ctaLabel,
  ctaHref,
  imageSrc,
  imageAlt,
}: PromoBannerProps) {
  return (
    <section className={styles.promoBanner} aria-labelledby="home-promo-title">
      <Reveal variant="editorial" className={styles.revealWrap}>
        <div className={styles.bannerInner}>
          <div className={styles.imageFrame}>
            <img
              src={imageSrc}
              alt={imageAlt}
              className={styles.backgroundImage}
              width={1536}
              height={1024}
              loading="lazy"
              decoding="async"
            />
            <span className={styles.imageCaption} aria-hidden="true">
              LUXORA / THE ACCESSORY EDIT
            </span>
          </div>
          <div className={styles.content}>
            <p className={styles.eyebrow}>THE LUXORA ACCESSORY EDIT</p>
            <h2 id="home-promo-title" className={styles.title}>
              {title}
            </h2>
            {description ? (
              <p className={styles.description}>{description}</p>
            ) : null}
            <Link to={ctaHref} className={styles.cta}>
              <span>{ctaLabel}</span>
              <ArrowLeft size={17} strokeWidth={1.6} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
