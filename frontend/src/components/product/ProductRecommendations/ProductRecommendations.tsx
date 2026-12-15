import {
  useCallback,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type UIEvent,
} from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { ProductCard } from '../ProductCard';
import { ProductGrid } from '../ProductGrid';
import { Reveal } from '../../ui/Reveal';
import type { Product } from '../../../types/product';

import styles from './ProductRecommendations.module.css';

interface RecommendationBlockProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  products: Product[];
  tone?: 'primary' | 'secondary' | 'discovery';
  shopLink?: boolean;
  columns?: 2 | 3 | 4;
  carousel?: boolean;
}

function ProductRail({
  products,
  label,
}: {
  products: Product[];
  label: string;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startScrollLeft: number;
    moved: boolean;
  } | null>(null);
  const suppressClickRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      const nextIndex = Math.max(0, Math.min(index, products.length - 1));
      const slide = viewportRef.current?.querySelectorAll<HTMLElement>(
        '[data-rail-slide]',
      )[nextIndex];

      if (!slide) return;

      setActiveIndex(nextIndex);
      slide.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    },
    [products.length],
  );

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;

    suppressClickRef.current = false;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: event.currentTarget.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - drag.startX;
    if (!drag.moved && Math.abs(deltaX) < 6) return;

    if (!drag.moved) {
      drag.moved = true;
      setIsDragging(true);
      event.currentTarget.setPointerCapture(event.pointerId);
    }

    event.preventDefault();
    const direction = window.getComputedStyle(event.currentTarget).direction;
    const scrollDirection = direction === 'rtl' ? 1 : -1;
    event.currentTarget.scrollLeft =
      drag.startScrollLeft + deltaX * scrollDirection;
  };

  const finishPointerDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    if (drag.moved) {
      suppressClickRef.current = true;
      setIsDragging(false);
    }

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    dragRef.current = null;
  };

  const handleClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (!suppressClickRef.current || event.detail === 0) return;

    event.preventDefault();
    event.stopPropagation();
    suppressClickRef.current = false;
  };

  const handleScroll = useCallback((event: UIEvent<HTMLDivElement>) => {
    const viewport = event.currentTarget;
    const viewportCenter =
      viewport.getBoundingClientRect().left + viewport.clientWidth / 2;
    const slides = Array.from(
      viewport.querySelectorAll<HTMLElement>('[data-rail-slide]'),
    );

    const nearestIndex = slides.reduce(
      (nearest, slide, index) => {
        const rect = slide.getBoundingClientRect();
        const distance = Math.abs(rect.left + rect.width / 2 - viewportCenter);
        return distance < nearest.distance ? { index, distance } : nearest;
      },
      { index: 0, distance: Number.POSITIVE_INFINITY },
    ).index;

    setActiveIndex((current) =>
      current === nearestIndex ? current : nearestIndex,
    );
  }, []);

  return (
    <div className={styles.rail}>
      <div
        ref={viewportRef}
        className={styles.railViewport}
        role="region"
        aria-label={label}
        aria-roledescription="اسلایدر"
        tabIndex={0}
        data-dragging={isDragging}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishPointerDrag}
        onPointerCancel={finishPointerDrag}
        onPointerLeave={() => {
          if (!dragRef.current?.moved) dragRef.current = null;
        }}
        onClickCapture={handleClickCapture}
        onDragStart={(event) => event.preventDefault()}
        onScroll={handleScroll}
      >
        <div className={styles.railTrack}>
          {products.map((product, index) => (
            <div
              key={product.id}
              className={styles.railSlide}
              data-rail-slide
              data-active={index === activeIndex}
              role="group"
              aria-roledescription="اسلاید"
              aria-label={`محصول ${index + 1} از ${products.length}`}
            >
              <ProductCard product={product} variant="editorial" />
            </div>
          ))}
        </div>
      </div>

      <div className={styles.railControls}>
        <div
          className={styles.railProgress}
          role="group"
          aria-label="انتخاب محصول"
        >
          {products.map((product, index) => (
            <button
              key={product.id}
              type="button"
              className={styles.railProgressStep}
              aria-label={`رفتن به محصول ${index + 1}`}
              aria-current={index === activeIndex ? 'step' : undefined}
              onClick={() => goToSlide(index)}
            >
              <span
                className={styles.railProgressFill}
                data-complete={index <= activeIndex}
              />
            </button>
          ))}
        </div>

        <span
          className={styles.railCounter}
          aria-live="polite"
          aria-atomic="true"
        >
          {String(activeIndex + 1).padStart(2, '0')}
          <span aria-hidden="true"> / </span>
          {String(products.length).padStart(2, '0')}
        </span>

        <div className={styles.railArrows} dir="ltr">
          <button
            type="button"
            className={styles.railArrow}
            aria-label="محصول قبلی"
            disabled={activeIndex === 0}
            onClick={() => goToSlide(activeIndex - 1)}
          >
            <ChevronRight size={17} aria-hidden />
          </button>
          <button
            type="button"
            className={styles.railArrow}
            aria-label="محصول بعدی"
            disabled={activeIndex === products.length - 1}
            onClick={() => goToSlide(activeIndex + 1)}
          >
            <ChevronLeft size={17} aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}

function RecommendationBlock({
  title,
  subtitle,
  eyebrow,
  products,
  tone = 'primary',
  shopLink = false,
  columns = 4,
  carousel = false,
}: RecommendationBlockProps) {
  if (products.length === 0) return null;

  const sectionClass = [
    styles.section,
    tone === 'secondary' ? styles.secondary : '',
    tone === 'discovery' ? styles.discovery : '',
    carousel ? styles.carouselSection : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Reveal as="section" className={sectionClass} variant="subtle" stagger>
      <div className={styles.header}>
        <div className={styles.headingGroup}>
          {eyebrow ? <span className={styles.eyebrow}>{eyebrow}</span> : null}
          <h2 className={styles.title}>{title}</h2>
          {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
        </div>

        {shopLink ? (
          <Link to="/shop" className={styles.shopLink}>
            مشاهده همه
            <ChevronLeft size={16} aria-hidden />
          </Link>
        ) : null}
      </div>

      {carousel ? (
        <ProductRail products={products} label={title} />
      ) : (
        <div
          className={
            tone === 'discovery' ? styles.discoveryGrid : styles.gridWrap
          }
        >
          <ProductGrid
            products={products}
            columns={columns}
            gap={tone === 'discovery' ? 'sm' : 'md'}
            revealChildren
          />
        </div>
      )}
    </Reveal>
  );
}

export interface ProductRecommendationsProps {
  related: Product[];
  complementary: Product[];
  discovery: Product[];
}

export function ProductRecommendations({
  related,
  complementary,
  discovery,
}: ProductRecommendationsProps) {
  if (
    related.length === 0 &&
    complementary.length === 0 &&
    discovery.length === 0
  ) {
    return null;
  }

  return (
    <div className={styles.stack}>
      <RecommendationBlock
        title="محصولات مرتبط"
        eyebrow="LUXORA"
        products={related}
        tone="primary"
        shopLink
        columns={4}
        carousel
      />

      <RecommendationBlock
        title="محصولات مکمل"
        subtitle="برای کامل‌تر شدن انتخاب شما"
        products={complementary}
        tone="secondary"
        columns={3}
        carousel
      />

      <RecommendationBlock
        title="این محصولات را هم ببینید"
        products={discovery}
        tone="discovery"
        columns={2}
        carousel
      />
    </div>
  );
}
