import { ArrowDownLeft } from 'lucide-react';

import { CatalogResults } from '../../components/catalog/CatalogResults';

import styles from './ShopPage.module.css';

export function ShopPage() {
  return (
    <div className={styles.page} dir="rtl">
      <section className={styles.hero} aria-labelledby="shop-hero-title">
        <div className={styles.heroInner}>
          <div className={styles.visual}>
            <img
              src="/images/edit/edit-3.png"
              alt="نمایی از یک بوتیک پوشاک با طراحی گرم و مینیمال"
              className={styles.image}
              decoding="async"
              fetchPriority="high"
              loading="eager"
            />
            <div className={styles.imageShade} aria-hidden="true" />
            <span className={styles.visualIndex} dir="ltr">
              LUXORA / THE EDIT
            </span>
            <span className={styles.imageCaption} dir="ltr">
              FASHION, WITH YOUR OWN SIGNATURE
            </span>
          </div>

          <div className={styles.copy}>
            <span className={styles.eyebrow} dir="ltr">
              LUXORA — SHOP ALL
            </span>

            <h1 id="shop-hero-title" className={styles.title}>
              برای هر روز،
              <span>یک انتخاب</span>
              <em>خاص و ماندگار.</em>
            </h1>

            <p className={styles.description}>
              لباس‌ها و جزئیاتی را پیدا کن که با حال‌وهوای تو جورند؛
              از اولین نگاه تا آخرین جزئیات.
            </p>

            <a className={styles.cta} href="#shop-products">
              <span>دیدن همهٔ محصولات</span>
              <span className={styles.ctaIcon} aria-hidden="true">
                <ArrowDownLeft size={17} strokeWidth={1.7} />
              </span>
            </a>

            <div className={styles.signature} dir="ltr">
              <span className={styles.signatureDot} aria-hidden="true" />
              <span>FIND YOUR EVERYDAY FAVORITE</span>
            </div>
          </div>
        </div>
      </section>

      <CatalogResults
        id="shop-products"
        title="همه محصولات"
        eyebrow="SHOP ALL"
      />
    </div>
  );
}
