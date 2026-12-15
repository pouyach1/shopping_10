import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

import { ProductGrid } from '../../product/ProductGrid';
import { Reveal } from '../../ui/Reveal';
import type { Product } from '../../../types/product';

import styles from './BestSellers.module.css';

interface BestSellersProps {
  title: string;
  description?: string;
  products: Product[];
}

export function BestSellers({ title, description, products }: BestSellersProps) {
  return (
    <section className={styles.bestSellers} aria-labelledby="home-bestsellers-title">
      <div className={styles.bestSellersInner}>
        <Reveal variant="subtle">
          <div className={styles.header}>
            <div className={styles.headingCopy}>
              <h2 id="home-bestsellers-title" className={styles.title}>
                {title}
              </h2>
              {description ? (
                <p className={styles.description}>{description}</p>
              ) : null}
            </div>
            <Link to="/shop" className={styles.viewAll}>
              <span>مشاهده همه</span>
              <ArrowLeft size={16} strokeWidth={1.6} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <Reveal variant="moderate" stagger>
          <ProductGrid
            products={products}
            columns={3}
            gap="lg"
            cardVariant="editorial"
            revealChildren
          />
        </Reveal>
      </div>
    </section>
  );
}
