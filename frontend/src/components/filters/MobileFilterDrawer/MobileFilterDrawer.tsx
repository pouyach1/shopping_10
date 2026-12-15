import { X } from 'lucide-react';

import type { SearchFilters } from '../../../pages/Search/types';

import { FilterSidebar } from '../FilterSidebar/FilterSidebar';

import styles from './MobileFilterDrawer.module.css';

interface MobileFilterDrawerProps {
  open: boolean;
  filters: SearchFilters;
  options: {
    materials: {
      id: string;
      label: string;
      count: number;
    }[];
    brands: {
      id: string;
      label: string;
      count: number;
    }[];
    sizes: {
      id: string;
      label: string;
      count: number;
    }[];
  };
  onChange: (
    partial: Partial<SearchFilters>,
  ) => void;
  onClear: () => void;
  onClose: () => void;
  activeFilterCount: number;
}

export function MobileFilterDrawer({
  open,
  filters,
  options,
  onChange,
  onClear,
  onClose,
  activeFilterCount,
}: MobileFilterDrawerProps) {
  if (!open) return null;

  return (
    <>
      <div
        className={styles.backdrop}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        id="mobile-filter-drawer"
        className={styles.drawer}
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-filters-title"
      >
        <div className={styles.top}>
          <div className={styles.heading}>
            <h2 id="mobile-filters-title">فیلتر محصولات</h2>
            <span className={styles.activeCount}>
              {activeFilterCount > 0
                ? `${activeFilterCount} فیلتر فعال`
                : 'انتخاب و محدود کردن نتایج'}
            </span>
          </div>

          <div className={styles.topActions}>
            {activeFilterCount > 0 && (
              <button
                type="button"
                className={styles.clear}
                onClick={onClear}
              >
                پاک کردن
              </button>
            )}

            <button
              type="button"
              className={styles.close}
              onClick={onClose}
              aria-label="بستن فیلتر"
            >
              <X size={19} strokeWidth={1.6} />
            </button>
          </div>
        </div>

        <div className={styles.content}>
          <FilterSidebar
            filters={filters}
            hideHeader
            options={options}
            onChange={onChange}
            onClear={onClear}
          />
        </div>

        <div className={styles.footer}>
          <button
            type="button"
            onClick={onClose}
          >
            مشاهده نتایج
          </button>
        </div>
      </aside>
    </>
  );
}
