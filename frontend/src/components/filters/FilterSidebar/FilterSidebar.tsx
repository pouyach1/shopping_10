import { SlidersHorizontal } from 'lucide-react';

import type { CategoryId } from '../../../pages/Home/types';
import type { SearchFilters } from '../../../pages/Search/types';

import { PriceRange } from '../PriceRange/PriceRange';

import styles from './FilterSidebar.module.css';

interface Option {
  id: string;
  label: string;
  count: number;
}

interface FilterSidebarProps {
  filters: SearchFilters;
  hideHeader?: boolean;
  options: {
    materials: Option[];
    brands: Option[];
    sizes: Option[];
  };
  onChange: (
    partial: Partial<SearchFilters>,
  ) => void;
  onClear: () => void;
}

const categories: {
  id: CategoryId;
  label: string;
}[] = [
  { id: 'women', label: 'زنانه' },
  { id: 'men', label: 'مردانه' },
  { id: 'bags', label: 'کیف' },
  { id: 'shoes', label: 'کفش' },
  { id: 'accessories', label: 'اکسسوری' },
];

export function FilterSidebar({
  filters,
  hideHeader = false,
  options,
  onChange,
  onClear,
}: FilterSidebarProps) {
  const toggle = (
    key: keyof Pick<
      SearchFilters,
      'categories' | 'materials' | 'brands' | 'sizes'
    >,
    value: string,
  ) => {
    const current = filters[key] as string[];

    const next = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value];

    onChange({ [key]: next });
  };

  const renderOptions = (
    key: 'categories' | 'materials' | 'brands' | 'sizes',
    items: Option[] | { id: CategoryId; label: string }[],
  ) => (
    <div className={styles.options}>
      {items.map((item) => {
        const active = (
          filters[key] as string[]
        ).includes(item.id);

        return (
          <label
            key={item.id}
            className={`${styles.option} ${
              active ? styles.optionActive : ''
            }`}
          >
            <input
              type="checkbox"
              checked={active}
              onChange={() =>
                toggle(key, item.id)
              }
            />

            <span className={styles.check} />

            <span className={styles.label}>
              {item.label}
            </span>

            {'count' in item && (
              <span className={styles.count}>
                {item.count}
              </span>
            )}
          </label>
        );
      })}
    </div>
  );

  const selectedCount = (
    key: 'categories' | 'materials' | 'brands' | 'sizes',
  ) => (filters[key] as string[]).length;
  const activeOptionCount =
    selectedCount('categories') +
    selectedCount('materials') +
    selectedCount('brands') +
    selectedCount('sizes');

  return (
    <aside
      className={`${styles.sidebar} ${
        hideHeader ? styles.hideHeader : ''
      }`}
    >
      {!hideHeader && (
        <div className={styles.header}>
          <div className={styles.headerTitle}>
            <span className={styles.headerIcon} aria-hidden="true">
              <SlidersHorizontal size={15} strokeWidth={1.7} />
            </span>
            <h2>فیلترها</h2>
            {activeOptionCount > 0 && (
              <span className={styles.totalCount}>
                {activeOptionCount}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClear}
            className={styles.clear}
          >
            پاک کردن
          </button>
        </div>
      )}

      <details className={styles.section} open>
        <summary className={styles.sectionHeading}>
          <span>دسته‌بندی</span>
          {selectedCount('categories') > 0 && (
            <span className={styles.sectionCount}>
              {selectedCount('categories')}
            </span>
          )}
        </summary>
        {renderOptions('categories', categories)}
      </details>

      <details className={styles.section}>
        <summary className={styles.sectionHeading}>
          <span>جنس</span>
          {selectedCount('materials') > 0 && (
            <span className={styles.sectionCount}>
              {selectedCount('materials')}
            </span>
          )}
        </summary>
        {renderOptions('materials', options.materials)}
      </details>

      <details className={styles.section}>
        <summary className={styles.sectionHeading}>
          <span>برند</span>
          {selectedCount('brands') > 0 && (
            <span className={styles.sectionCount}>
              {selectedCount('brands')}
            </span>
          )}
        </summary>
        {renderOptions('brands', options.brands)}
      </details>

      <details className={styles.section}>
        <summary className={styles.sectionHeading}>
          <span>سایز</span>
          {selectedCount('sizes') > 0 && (
            <span className={styles.sectionCount}>
              {selectedCount('sizes')}
            </span>
          )}
        </summary>
        {renderOptions('sizes', options.sizes)}
      </details>

      <details className={`${styles.section} ${styles.priceSection}`} open>
        <summary className={styles.sectionHeading}>
          <span>محدوده قیمت</span>
        </summary>
        <PriceRange
          value={filters.priceRange}
          onChange={(priceRange) =>
            onChange({ priceRange })
          }
        />
      </details>
    </aside>
  );
}
