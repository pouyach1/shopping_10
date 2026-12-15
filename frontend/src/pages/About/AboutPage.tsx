import { ArrowUpLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

import styles from './AboutPage.module.css';

const principles = [
  {
    number: '01',
    title: 'کیفیت پیش از کمیت',
    description:
      'به‌جای شلوغیِ انتخاب‌ها، روی پارچه، فرم و جزئیاتی تمرکز می‌کنیم که ارزش ماندن دارند.',
  },
  {
    number: '02',
    title: 'زیبایی بی‌زمان',
    description:
      'طراحی ساده و دقیق، تا هر لباس فراتر از یک فصل و یک ترند، همراه استایل شخصی شما باشد.',
  },
  {
    number: '03',
    title: 'خرید با آرامش',
    description:
      'از پیدا کردن محصول تا دریافت آن، تجربه‌ای روشن و بی‌دردسر را شایستهٔ شما می‌دانیم.',
  },
];

export function AboutPage() {
  return (
    <main className={styles.page} dir="rtl">
      <section className={styles.hero} aria-labelledby="about-title">
        <div className={styles.heroInner}>
          <div className={styles.visual}>
            <img
              src="/images/edit/edit-4.png"
              alt="روایت تصویری از سبک و دنیای لوکسورا"
              className={styles.image}
              decoding="async"
              fetchPriority="high"
              loading="eager"
            />
            <div className={styles.imageShade} aria-hidden="true" />
            <span className={styles.visualIndex} dir="ltr">
              LUXORA / OUR STORY
            </span>
            <span className={styles.imageCaption} dir="ltr">
              LESS, BUT BETTER
            </span>
            <div className={styles.heroCopy}>
              <span className={styles.eyebrow} dir="ltr">
                A THOUGHTFUL WAY TO DRESS
              </span>
              <h1 className={styles.title} id="about-title">
                انتخابی برای
                <em>ماندن.</em>
              </h1>
              <p className={styles.lead}>
                لوکسورا از یک باور ساده شکل گرفت: لباس خوب فقط دیده نمی‌شود؛
                با کیفیت، راحتی و طراحی سنجیده، بخشی از زندگی روزمره می‌شود.
              </p>

              <div className={styles.actions}>
                <Link to="/shop" className={styles.primaryAction}>
                  <span>کشف مجموعه</span>
                  <ArrowUpLeft size={17} strokeWidth={1.7} aria-hidden="true" />
                </Link>
                <Link to="/contact" className={styles.secondaryAction}>
                  با ما آشنا شوید
                </Link>
              </div>

              <div className={styles.trustNote}>
                <span className={styles.trustMark} aria-hidden="true" />
                <span>طراحی سنجیده، انتخاب آگاهانه، تجربه‌ای روشن</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.story} aria-labelledby="story-title">
        <div className={styles.storyHeading}>
          <span className={styles.sectionLabel} dir="ltr">
            THE LUXORA APPROACH
          </span>
          <h2 className={styles.sectionTitle} id="story-title">
            لوکس بودن، در
            <em>سادگیِ دقیق</em>
            است.
          </h2>
        </div>
        <div className={styles.storyCopy}>
          <p>
            در دنیایی که مد با سرعت تغییر می‌کند، ما به انتخاب‌هایی فکر می‌کنیم
            که آرام‌تر و ماندگارترند. فرم‌های ساده، رنگ‌های قابل‌همراهی و
            جزئیاتی که به لباس شخصیت می‌دهند.
          </p>
          <p>
            این نگاه، از انتخاب پارچه تا شکل‌گیری هر مجموعه با ماست؛ تا لباس‌ها
            نه فقط برای یک مناسبت، که برای زندگی واقعی و روزهای معمولی شما
            ساخته شوند.
          </p>
        </div>
      </section>

      <section className={styles.principles} aria-labelledby="principles-title">
        <div className={styles.principlesHeading}>
          <div>
            <span className={styles.sectionLabel} dir="ltr">
              WHAT MATTERS TO US
            </span>
            <h2 className={styles.sectionTitle} id="principles-title">
              اصولی که انتخاب‌هایمان را شکل می‌دهند
            </h2>
          </div>
          <p className={styles.principlesLead}>
            هر جزئیات باید دلیلی برای بودن داشته باشد؛ از طراحی تا تجربهٔ
            خرید شما.
          </p>
        </div>

        <div className={styles.principleGrid}>
          {principles.map((principle) => (
            <article className={styles.principleCard} key={principle.number}>
              <span className={styles.principleNumber} dir="ltr">
                {principle.number}
              </span>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.invitation} aria-labelledby="invitation-title">
        <span className={styles.sectionLabel} dir="ltr">
          YOUR NEXT FAVORITE
        </span>
        <div className={styles.invitationRow}>
          <h2 id="invitation-title">
            استایل خودت را
            <em>با لوکسورا پیدا کن.</em>
          </h2>
          <Link to="/shop" className={styles.invitationLink}>
            <span>رفتن به فروشگاه</span>
            <ArrowUpLeft size={17} strokeWidth={1.7} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
