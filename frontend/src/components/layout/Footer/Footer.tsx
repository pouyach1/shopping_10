import { ArrowUpRight } from 'lucide-react';
import type { FooterColumn } from '../../../pages/Home/types';
import styles from './Footer.module.css';

interface FooterProps {
  brandName: string;
  brandTagline: string;
  columns: FooterColumn[];
  instagramHref: string;
}

const navigationLinks = [
  { label: 'فروشگاه', href: '/shop' },
  { label: 'درباره ما', href: '/about' },
  { label: 'تماس', href: '/contact' },
];

const socialLinks = [
  { id: 'instagram', label: 'Instagram', href: 'https://instagram.com/luxora' },
  { id: 'telegram', label: 'Telegram', href: 'https://t.me/luxora' },
];

const sectionTitles: Record<string, string> = {
  shop: 'Menu',
  'customer-service': 'Socials',
  about: 'Contact',
};

function RollText({ text }: { text: string }) {
  const isRtl = /[\u0621-\u064a\u067e\u0686\u0698\u06a9\u06af\u06cc]/u.test(text);
  const segments = isRtl ? text.split(/(\s+)/u).filter(Boolean) : Array.from(text);
  const animatedSegmentCount = segments.filter((segment) => !/^\s+$/u.test(segment)).length;
  let animatedSegmentIndex = 0;

  return (
    <span className={styles.rollText}>
      <span className={styles.srOnly}>{text}</span>
      <span className={styles.rollVisual} aria-hidden="true" dir={isRtl ? 'rtl' : 'ltr'}>
        {segments.map((segment, index) => {
          if (/^\s+$/u.test(segment)) {
            return <span className={styles.rollSpace} key={`${index}-${segment}`}>{segment}</span>;
          }

          const visualIndex = isRtl
            ? animatedSegmentCount - animatedSegmentIndex - 1
            : animatedSegmentIndex;
          animatedSegmentIndex += 1;
          const transitionDelay = `${visualIndex * 18}ms`;

          return (
            <span className={styles.characterViewport} key={`${index}-${segment}`}>
              <span className={styles.characterTrack} style={{ transitionDelay }}>
                <span>{segment}</span>
                <span>{segment}</span>
                <span>{segment}</span>
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}

export function Footer({
  brandName,
  columns,
  instagramHref,
}: FooterProps) {
  return (
    <footer className={styles.footer} dir="rtl">
      <section className={styles.mainFooter} aria-label="پاورقی لوکسورا">
        <div className={styles.footerShell}>
          <header className={styles.footerHeader}>
            <div className={styles.brandBlock}>
              <a className={styles.brandLockup} href="/">
                <span className={styles.brandName}><RollText text="LUXORA" /></span>
                <span className={styles.brandPersian}><RollText text={brandName} /></span>
              </a>
              <span className={styles.brandTagline} lang="en" dir="ltr">
                Timeless beauty, for lasting moments.
              </span>
            </div>

            <nav className={styles.footerNavigation} aria-label="ناوبری فوتر">
              <div className={styles.navigationLinks}>
                {navigationLinks.map((link) => (
                  <a key={link.href} href={link.href} className={styles.navigationLink}>
                    <RollText text={link.label} />
                  </a>
                ))}
              </div>
              <a className={styles.bookNow} href="/shop">
                <RollText text="مشاهده مجموعه" />
                <span className={styles.arrowWrapper} aria-hidden="true">
                  <ArrowUpRight size={16} strokeWidth={1.5} />
                </span>
              </a>
            </nav>
          </header>

          <div className={styles.footerInner}>
            {columns.map((column, index) => (
              <section className={styles.column} key={column.id}>
                <div className={styles.columnHeading}>
                  <span className={styles.badgeNumber} aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h2 className={styles.badgeLabel}>
                    {sectionTitles[column.id] ?? column.title}
                  </h2>
                </div>

                {column.id === 'shop' && (
                  <ul className={styles.linkList}>
                    {column.links.slice(0, 3).map((link) => (
                      <li key={link.id}>
                        <a className={styles.footerLink} href={link.href}>
                          <RollText text={link.label} />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}

                {column.id === 'customer-service' && (
                  <ul className={styles.linkList}>
                    {socialLinks.map((link) => (
                      <li key={link.id}>
                        <a
                          className={styles.footerLink}
                          href={link.id === 'instagram' ? instagramHref : link.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <RollText text={link.label} />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}

                {column.id === 'about' && (
                  <address className={styles.contactDetails}>
                    <div className={styles.contactItem}>
                      <span className={styles.contactType}>Email</span>
                      <a className={styles.contactLink} href="mailto:concierge@luxora.ir">
                        <RollText text="concierge@luxora.ir" />
                      </a>
                    </div>
                    <div className={styles.contactItem}>
                      <span className={styles.contactType}>Phone</span>
                      <a className={styles.contactLink} href="tel:+982191004567">
                        <RollText text="۰۲۱-۹۱۰۰۴۵۶۷" />
                      </a>
                    </div>
                  </address>
                )}
              </section>
            ))}
          </div>

          <div className={styles.marquee} aria-hidden="true">
            <div className={styles.marqueeTrack}>
              <div className={styles.marqueeGroup}>
                <span>LUXORA</span>
                <span>LUXORA</span>
                <span>LUXORA</span>
                <span>LUXORA</span>
              </div>
              <div className={styles.marqueeGroup}>
                <span>LUXORA</span>
                <span>LUXORA</span>
                <span>LUXORA</span>
                <span>LUXORA</span>
              </div>
            </div>
          </div>

          <div className={styles.copyright}>
            <span>© {new Date().getFullYear()} {brandName}</span>
            <div className={styles.copyrightLinks}>
              <a href="/privacy"><RollText text="حریم خصوصی" /></a>
              <span className={styles.designerCredit}>
                طراحی سایت توسط{' '}
                <a href="https://vorqen.ir" target="_blank" rel="noopener noreferrer">
                  <RollText text="Vorqen" />
                </a>
              </span>
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
}

export default Footer;
