import { useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';

import { useScrollReveal } from '../../../hooks/useScrollReveal';
import { SocialIcon } from '../../ui/SocialIcon';
import type { SocialImage } from '../../../pages/Home/types';
import styles from './InstagramFeed.module.css';

interface InstagramFeedProps {
  handle: string;
  images: SocialImage[];
  profileHref: string;
}

export function InstagramFeed({
  handle,
  images,
  profileHref,
}: InstagramFeedProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.1 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const suppressClickRef = useRef(false);

  const moveActiveCard = (direction: -1 | 1) => {
    if (images.length < 2) return;

    setActiveIndex((current) => (
      current + direction + images.length
    ) % images.length);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (
      images.length < 2 ||
      (event.pointerType === 'mouse' && event.button !== 0)
    ) return;
    pointerStartRef.current = { x: event.clientX, y: event.clientY };
    suppressClickRef.current = false;
    setDragOffset(0);
    setIsDragging(true);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const pointerStart = pointerStartRef.current;
    if (!pointerStart) return;

    const deltaX = event.clientX - pointerStart.x;
    const deltaY = event.clientY - pointerStart.y;
    setDragOffset(deltaX);

    if (
      event.pointerType === 'mouse' &&
      Math.abs(deltaX) > 8 &&
      Math.abs(deltaX) > Math.abs(deltaY) &&
      !event.currentTarget.hasPointerCapture(event.pointerId)
    ) {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const pointerStart = pointerStartRef.current;
    pointerStartRef.current = null;
    if (!pointerStart) return;

    const deltaX = event.clientX - pointerStart.x;
    const deltaY = event.clientY - pointerStart.y;
    setIsDragging(false);

    if (Math.abs(deltaX) > 8 || Math.abs(deltaY) > 8) {
      suppressClickRef.current = true;
    }

    if (Math.abs(deltaX) < 48 || Math.abs(deltaX) <= Math.abs(deltaY)) {
      setDragOffset(0);
      return;
    }

    const activeCard = event.currentTarget.querySelector<HTMLElement>(
      '[data-active-card="true"]',
    );
    const cardStep = (activeCard?.getBoundingClientRect().width ?? 300) * 0.68;
    const steps = Math.max(1, Math.round(Math.abs(deltaX) / cardStep));
    const direction = deltaX < 0 ? 1 : -1;

    setActiveIndex((current) => (
      (current + direction * steps) % images.length + images.length
    ) % images.length);
    setDragOffset(0);
  };

  const handleClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (!suppressClickRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClickRef.current = false;
  };

  return (
    <section
      ref={ref}
      className={`${styles.instagram} ${isVisible ? styles.visible : ''}`}
      aria-labelledby="home-instagram-title"
    >
      <div className={styles.instagramInner}>
        <div className={styles.header}>
          <div className={styles.heading}>
            <p className={styles.eyebrow}>THE LUXORA EDIT</p>
            <h2 id="home-instagram-title" className={styles.title}>
              لوکسورا را در اینستاگرام دنبال کنید
            </h2>
            <p className={styles.description}>
              تازه‌ترین استایل‌ها، جزئیات مجموعه‌ها و الهام روزمره؛ همه در یک قاب.
            </p>
          </div>

          <div className={styles.actions}>
            <a
              href={profileHref}
              className={styles.followLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <SocialIcon name="instagram" size={17} aria-hidden="true" />
              <span>{handle}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <div className={styles.carouselControls} dir="ltr">
              <span className={styles.slideCount} aria-live="polite">
                {String(activeIndex + 1).padStart(2, '0')}
                <span aria-hidden="true"> / </span>
                {String(images.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                className={styles.carouselButton}
                aria-label="پست‌های قبلی"
                onClick={() => moveActiveCard(-1)}
                disabled={images.length < 2}
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                className={styles.carouselButton}
                aria-label="پست‌های بعدی"
                onClick={() => moveActiveCard(1)}
                disabled={images.length < 2}
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div
          className={`${styles.stage} ${isDragging ? styles.stageDragging : ''}`}
          dir="ltr"
          role="region"
          aria-label="پست‌های منتخب لوکسورا در اینستاگرام"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            pointerStartRef.current = null;
            setDragOffset(0);
            setIsDragging(false);
          }}
          onClickCapture={handleClickCapture}
        >
          {images.map((image, index) => {
            const relativeIndex = (index - activeIndex + images.length) % images.length;
            const offset = relativeIndex > images.length / 2
              ? relativeIndex - images.length
              : relativeIndex;
            const distance = Math.abs(offset);
            const isOnStage = distance <= 2;
            const scale = 1 - distance * 0.12;

            return (
              <a
                key={image.id}
                href={image.href}
                className={styles.imageLink}
                target="_blank"
                rel="noopener noreferrer"
                data-instagram-card
                data-active-card={offset === 0 ? 'true' : undefined}
                tabIndex={isOnStage ? 0 : -1}
                aria-hidden={!isOnStage}
                aria-label={`${image.caption} — مشاهده در اینستاگرام`}
                style={{
                  zIndex: 10 - distance,
                  opacity: isVisible && isOnStage ? 1 : 0,
                  pointerEvents: isOnStage ? 'auto' : 'none',
                  transform: `translate(-50%, -50%) translateX(calc(${offset * 68}% + ${dragOffset}px)) translateZ(${-distance * 90}px) rotateY(${offset * -8}deg) scale(${scale})`,
                  transitionDelay: `${Math.min(distance, 2) * 45}ms`,
                }}
              >
                <img
                  src={image.imageSrc}
                  alt={image.imageAlt}
                  className={styles.image}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
                <span className={styles.cardShade} aria-hidden="true" />
                <span className={styles.cardContent}>
                  <span className={styles.cardLabel}>
                    LUXORA / {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className={styles.cardBottom}>
                    <span className={styles.cardCaption}>{image.caption}</span>
                    <span className={styles.cardArrow}>
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </span>
                  </span>
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
