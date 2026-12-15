import { useRef, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowUpLeft,
  Search as SearchIcon,
  Sparkles,
} from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

import { CatalogResults } from '../../components/catalog/CatalogResults';
import { trendingSearches } from './data';

import styles from './Search.module.css';

export function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryFromUrl = searchParams.get('q') ?? '';
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = inputRef.current?.value.trim() ?? '';

    if (trimmed) {
      setSearchParams({ q: trimmed });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className={styles.page} dir="rtl">
      <section className={styles.hero}>
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={styles.heroInner}>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            LUXORA SEARCH
            <span className={styles.eyebrowLine} aria-hidden="true" />
          </span>
          <h1>
            جستجو در <em>لوکسورا</em>
          </h1>
          <p className={styles.heroDescription}>
            نام محصول، دسته‌بندی یا ویژگی مورد نظر خود را جستجو کنید.
          </p>

          <form className={styles.searchForm} onSubmit={handleSubmit}>
            <span className={styles.searchIcon} aria-hidden="true">
              <SearchIcon size={20} strokeWidth={1.65} />
            </span>
            <input
              ref={inputRef}
              key={queryFromUrl}
              type="search"
              name="q"
              defaultValue={queryFromUrl}
              placeholder="مثلاً پالتو پشمی، بلوز حریر، کیف چرمی..."
              aria-label="جستجوی محصولات"
            />
            <button type="submit" className={styles.searchButton}>
              <span>جستجو</span>
              <ArrowLeft size={16} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </form>

          <section
            className={styles.popularSearches}
            aria-labelledby="popular-searches-title"
          >
            <h2 className={styles.popularHeading} id="popular-searches-title">
              <span className={styles.popularHeadingIcon} aria-hidden="true">
                <Sparkles size={14} strokeWidth={1.6} />
              </span>
              <span>جستجوهای محبوب</span>
              <span className={styles.popularHeadingRule} aria-hidden="true" />
            </h2>

            <div className={styles.popularTerms}>
              {trendingSearches.map((search, index) => (
                <button
                  key={search.id}
                  type="button"
                  className={styles.popularTerm}
                  aria-label={`جستجو برای ${search.term}`}
                  style={{ animationDelay: `${index * 55}ms` }}
                  onClick={() => setSearchParams({ q: search.term })}
                >
                  <span>{search.term}</span>
                  <ArrowUpLeft
                    className={styles.popularTermArrow}
                    size={14}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </section>
        </div>
      </section>

      <CatalogResults
        title="نتایج جستجو"
        eyebrow="SEARCH RESULTS"
        queryLabel={queryFromUrl.trim() || undefined}
        initialQuery={queryFromUrl}
      />
    </div>
  );
}
