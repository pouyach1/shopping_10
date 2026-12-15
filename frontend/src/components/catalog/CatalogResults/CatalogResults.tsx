import { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Search as SearchIcon,
  SlidersHorizontal,
} from 'lucide-react';
import { Link } from 'react-router-dom';

import { FilterSidebar } from '../../filters/FilterSidebar/FilterSidebar';
import { MobileFilterDrawer } from '../../filters/MobileFilterDrawer/MobileFilterDrawer';
import { ProductGrid } from '../../product/ProductGrid';
import { useSearch } from '../../../hooks/useSearch';
import type { CategoryId } from '../../../pages/Home/types';
import { SORT_OPTIONS, type SortOption } from '../../../pages/Search/types';

import styles from '../../../pages/Search/Search.module.css';

const CATEGORY_LABELS: Record<CategoryId, string> = {
  women: 'زنانه',
  men: 'مردانه',
  bags: 'کیف',
  shoes: 'کفش',
  accessories: 'اکسسوری',
};

const CATEGORY_DESCRIPTIONS: Record<CategoryId, string> = {
  women: 'فرم‌های ماندگار و جزئیات ظریف؛ انتخاب‌هایی برای استایلی که به خودت تعلق دارد.',
  men: 'ترکیبی سنجیده از فرم‌های کلاسیک و انتخاب‌های روزمره، با امضای شخصی تو.',
  bags: 'کیف‌هایی با فرم کاربردی و جزئیات دقیق؛ همراه انتخاب‌های هر روزت.',
  shoes: 'مدل‌هایی برای حرکت راحت‌تر و کامل‌تر شدن استایل روزانه.',
  accessories: 'جزئیات کوچک و اثرگذار برای ساختن تصویری کامل از استایل تو.',
};

const CATEGORY_INDEX: Record<CategoryId, string> = {
  women: '01',
  men: '02',
  bags: '03',
  shoes: '04',
  accessories: '05',
};

const CATEGORY_NAV: { id: CategoryId; label: string }[] = [
  { id: 'women', label: 'زنانه' },
  { id: 'men', label: 'مردانه' },
  { id: 'bags', label: 'کیف' },
  { id: 'shoes', label: 'کفش' },
  { id: 'accessories', label: 'اکسسوری' },
];

interface SortControlProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

function SortControl({ value, onChange }: SortControlProps) {
  const [open, setOpen] = useState(false);
  const selectedIndex = SORT_OPTIONS.findIndex((option) => option.id === value);
  const [activeIndex, setActiveIndex] = useState(selectedIndex);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const selectedOption = SORT_OPTIONS[selectedIndex] ?? SORT_OPTIONS[0];

  useEffect(() => {
    if (open) {
      optionRefs.current[activeIndex]?.focus();
    }
  }, [activeIndex, open]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        rootRef.current &&
        !rootRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [open]);

  const chooseOption = (index: number) => {
    const option = SORT_OPTIONS[index];
    if (!option) return;

    setActiveIndex(index);
    onChange(option.id);
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div className={styles.sort}>
      <span id="catalog-sort-label">مرتب‌سازی</span>
      <div
        ref={rootRef}
        className={styles.sortControl}
        data-open={open}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && open) {
            event.preventDefault();
            setOpen(false);
            triggerRef.current?.focus();
          } else if (event.key === 'Tab' && open) {
            setOpen(false);
          } else if (
            (event.key === 'ArrowDown' || event.key === 'ArrowUp') &&
            !open
          ) {
            event.preventDefault();
            setActiveIndex(selectedIndex);
            setOpen(true);
          } else if (event.key === 'ArrowDown' && open) {
            event.preventDefault();
            setActiveIndex((index) => (index + 1) % SORT_OPTIONS.length);
          } else if (event.key === 'ArrowUp' && open) {
            event.preventDefault();
            setActiveIndex(
              (index) => (index - 1 + SORT_OPTIONS.length) % SORT_OPTIONS.length,
            );
          } else if (event.key === 'Home' && open) {
            event.preventDefault();
            setActiveIndex(0);
          } else if (event.key === 'End' && open) {
            event.preventDefault();
            setActiveIndex(SORT_OPTIONS.length - 1);
          }
        }}
      >
        <button
          ref={triggerRef}
          type="button"
          className={styles.sortTrigger}
          aria-label={`مرتب‌سازی: ${selectedOption.label}`}
          aria-labelledby={`catalog-sort-label catalog-sort-current`}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls="catalog-sort-options"
          onClick={() => {
            if (!open) setActiveIndex(selectedIndex);
            setOpen((isOpen) => !isOpen);
          }}
        >
          <span id="catalog-sort-current">{selectedOption.label}</span>
          <ChevronDown
            className={styles.sortChevron}
            size={17}
            strokeWidth={1.7}
            aria-hidden="true"
          />
        </button>

        <div
          id="catalog-sort-options"
          className={styles.sortMenu}
          role="listbox"
          aria-labelledby="catalog-sort-label"
          aria-hidden={!open}
          data-open={open}
        >
          {SORT_OPTIONS.map((option, index) => (
            <button
              key={option.id}
              ref={(element) => {
                optionRefs.current[index] = element;
              }}
              type="button"
              role="option"
              className={styles.sortOption}
              aria-selected={option.id === value}
              tabIndex={open && activeIndex === index ? 0 : -1}
              data-active={activeIndex === index}
              onFocus={() => setActiveIndex(index)}
              onClick={() => chooseOption(index)}
            >
              <span>{option.label}</span>
              {option.id === value && (
                <Check size={15} strokeWidth={2} aria-hidden="true" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

interface CatalogResultsProps {
  id?: string;
  title: string;
  eyebrow?: string;
  categoryId?: CategoryId;
  queryLabel?: string;
  initialCategories?: CategoryId[];
  initialQuery?: string;
}

export function CatalogResults({
  id,
  title,
  eyebrow = 'LUXORA COLLECTION',
  categoryId,
  queryLabel,
  initialCategories = [],
  initialQuery = '',
}: CatalogResultsProps) {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const {
    filters,
    sortBy,
    setSortBy,
    filteredProducts,
    filterOptions,
    activeFilterCount,
    clearFilters,
    updateFilters,
    totalResults,
  } = useSearch(initialQuery, { initialCategories });

  const categorySummary =
    categoryId
      ? CATEGORY_LABELS[categoryId]
      : initialCategories.length === 1
      ? CATEGORY_LABELS[initialCategories[0]]
      : null;

  return (
    <section
      id={id}
      className={`${styles.results} ${
        categoryId ? styles.categoryResults : ''
      }`}
      aria-label={title}
    >
      {categoryId ? (
        <>
          <header className={styles.collectionIntro}>
            <div className={styles.collectionCopy}>
              <div className={styles.collectionMeta}>
                <span className={styles.collectionEyebrow}>{eyebrow}</span>
                <span className={styles.collectionMetaRule} aria-hidden="true" />
                <span className={styles.collectionSeries} dir="ltr">
                  COLLECTION / {CATEGORY_INDEX[categoryId]}
                </span>
              </div>

              <h2 className={styles.collectionTitle}>
                مجموعهٔ <strong>{CATEGORY_LABELS[categoryId]}</strong>
              </h2>
              <p className={styles.collectionDescription}>
                {CATEGORY_DESCRIPTIONS[categoryId]}
              </p>
            </div>

            <div className={styles.collectionSeal} aria-hidden="true" dir="ltr">
              <span>CURATED</span>
              <strong>{CATEGORY_INDEX[categoryId]}</strong>
              <span>OF 05</span>
            </div>
          </header>

          <nav className={styles.categoryNav} aria-label="انتخاب مجموعه">
            {CATEGORY_NAV.map((item) => (
              <Link
                key={item.id}
                to={`/category/${item.id}`}
                className={styles.categoryNavLink}
                aria-current={item.id === categoryId ? 'page' : undefined}
              >
                <span className={styles.categoryNavIndex} dir="ltr">
                  {CATEGORY_INDEX[item.id]}
                </span>
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className={styles.categoryToolbar}>
            <p className={styles.categoryResultCount} aria-live="polite">
              <strong>{totalResults}</strong>
              <span>محصول در این مجموعه</span>
            </p>
            <div className={styles.controls}>
              <button
                type="button"
                className={styles.mobileFilterButton}
                aria-haspopup="dialog"
                aria-expanded={mobileFiltersOpen}
                aria-controls="mobile-filter-drawer"
                onClick={() => setMobileFiltersOpen(true)}
              >
                <SlidersHorizontal size={14} strokeWidth={1.5} />
                فیلتر
                {activeFilterCount > 0 && <b>{activeFilterCount}</b>}
              </button>

              <SortControl value={sortBy} onChange={setSortBy} />
            </div>
          </div>
        </>
      ) : (
        <div className={styles.resultsHeader}>
          <div className={styles.resultTitle}>
            <span className={styles.resultEyebrow}>{eyebrow}</span>
            <h2>
              {queryLabel ? (
                <>
                  نتایج برای <strong>«{queryLabel}»</strong>
                </>
              ) : categorySummary ? (
                <>
                  مجموعه <strong>{categorySummary}</strong>
                </>
              ) : (
                title
              )}
            </h2>
            <span className={styles.resultCount}>{totalResults} محصول</span>
          </div>

          <div className={styles.controls}>
            <button
              type="button"
              className={styles.mobileFilterButton}
              aria-haspopup="dialog"
              aria-expanded={mobileFiltersOpen}
              aria-controls="mobile-filter-drawer"
              onClick={() => setMobileFiltersOpen(true)}
            >
              <SlidersHorizontal size={14} strokeWidth={1.5} />
              فیلتر
              {activeFilterCount > 0 && <b>{activeFilterCount}</b>}
            </button>

            <SortControl value={sortBy} onChange={setSortBy} />
          </div>
        </div>
      )}

      {activeFilterCount > 0 && (
        <div className={styles.activeFilters}>
          <span>{activeFilterCount} فیلتر فعال</span>
          <button type="button" onClick={clearFilters}>
            پاک کردن همه
          </button>
        </div>
      )}

      <div className={styles.layout}>
        <div className={styles.desktopFilters}>
          <FilterSidebar
            filters={filters}
            options={filterOptions}
            onChange={updateFilters}
            onClear={clearFilters}
          />
        </div>

        <div className={styles.products}>
          {filteredProducts.length > 0 ? (
            <ProductGrid
              products={filteredProducts}
              columns={4}
              gap="lg"
              cardVariant="category"
            />
          ) : (
            <div className={styles.empty}>
              <div className={styles.emptyIcon}>
                <SearchIcon size={22} strokeWidth={1.4} />
              </div>
              <span className={styles.emptyEyebrow}>LUXORA</span>
              <h2>محصولی یافت نشد</h2>
              <p>
                فیلترها یا عبارت جستجو را تغییر دهید، یا به فروشگاه بازگردید.
              </p>
              <button type="button" onClick={clearFilters}>
                پاک کردن فیلترها
              </button>
            </div>
          )}
        </div>
      </div>

      <MobileFilterDrawer
        open={mobileFiltersOpen}
        filters={filters}
        options={filterOptions}
        onChange={updateFilters}
        onClear={clearFilters}
        onClose={() => setMobileFiltersOpen(false)}
        activeFilterCount={activeFilterCount}
      />
    </section>
  );
}
