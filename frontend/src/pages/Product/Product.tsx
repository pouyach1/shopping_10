import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent,
} from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  Ruler,
  Search,
  ShoppingBag,
  Truck,
  RotateCcw,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  bestSellerProducts,
  customerFavoriteProducts,
} from '../Home/data';
import type { Product, ProductCategory } from '../../types/product';
import type { CartItem } from '../../types/cart';
import { ProductRecommendations } from '../../components/product/ProductRecommendations';
import { SizeGuideDialog } from '../../components/product/SizeGuideDialog/SizeGuideDialog';
import { Toast } from '../../components/ui/Toast';
import { siteImages } from '../../config/images';
import { useCart } from '../../hooks/useCart';
import { useWishlist } from '../../hooks/useWishlist';
import { formatPrice } from '../../lib/formatCurrency';
import { normalizeGalleryImages } from '../../lib/productGallery';
import { getRecommendationCatalog } from '../../lib/recommendationCatalog';
import { getProductRecommendations } from '../../lib/productRecommendations';
import { resolveSizeGuide } from '../../lib/sizeGuide';
import styles from './Product.module.css';

interface ProductPageProps {
  slug?: string;
}

type ProductContent = {
  description: string;
  colors: {
    name: string;
    value: string;
  }[];
  sizes: string[];
  details: string[];
  materials: string[];
  sizeFit: string[];
  shipping: string[];
  /** Optional extra gallery URLs (unique). Never used to pad duplicates. */
  gallery?: string[];
  images?: Array<{
    id?: string;
    url: string;
    alt?: string;
    isPrimary?: boolean;
  }>;
};

type ProductDetails = Product & ProductContent;

type ProductEditorialCampaign = {
  id: string;
  imageSrc: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  description: string;
  excludedCategories?: ProductCategory[];
};

const productContent: Record<string, ProductContent> = {
  'silk-blend-blouse': {
    description:
      'بلوزی ظریف با فرم مینیمال و پارچه‌ای سبک که برای استایل روزمره و موقعیت‌های رسمی طراحی شده است.',
    colors: [
      { name: 'مشکی', value: '#171717' },
      { name: 'خاکستری', value: '#8A8A86' },
      { name: 'بژ', value: '#D8C9B4' },
      { name: 'طلایی', value: '#B89B5E' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    details: [
      'فرم آزاد و ساختار مینیمال',
      'یقه کلاسیک با دوخت ظریف',
      'مناسب استفاده روزمره و رسمی',
      'طراحی شده برای استایل زنانه مدرن',
      'جزئیات دوخت تمیز و مینیمال',
    ],
    materials: [
      'ترکیب الیاف ابریشم و پارچه نرم',
      'بافت سبک و تنفس‌پذیر',
      'مناسب استفاده در فصل‌های معتدل',
    ],
    sizeFit: [
      'فرم محصول Regular Fit است.',
      'برای انتخاب دقیق‌تر، راهنمای سایز را بررسی کنید.',
    ],
    shipping: [
      'ارسال به سراسر کشور',
      'امکان بازگشت طبق قوانین فروشگاه',
      'بسته‌بندی اختصاصی LUXORA',
    ],
  },

  'tailored-wool-coat': {
    description:
      'پالتوی پشمی با ساختار Tailored و سیلوئت تمیز که برای ساختن یک استایل ماندگار طراحی شده است.',
    colors: [
      { name: 'مشکی', value: '#181818' },
      { name: 'خاکستری', value: '#777875' },
      { name: 'بژ', value: '#C9B9A1' },
      { name: 'طلایی', value: '#B89B5E' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    details: [
      'برش Tailored',
      'یقه ساختاریافته',
      'فرم مناسب استفاده شهری',
      'طراحی مینیمال و ماندگار',
      'پرداخت دقیق در جزئیات',
    ],
    materials: [
      'پارچه پشمی با کیفیت بالا',
      'بافت گرم و نرم',
      'آستر داخلی لطیف',
    ],
    sizeFit: [
      'فرم محصول Tailored Fit است.',
      'در صورت قرار گرفتن بین دو سایز، سایز بزرگ‌تر پیشنهاد می‌شود.',
    ],
    shipping: [
      'ارسال به سراسر کشور',
      'بسته‌بندی محافظ اختصاصی',
      'امکان بازگشت طبق قوانین فروشگاه',
    ],
  },
};

const defaultContent: ProductContent = {
  description:
    'یک انتخاب مینیمال و لوکس از مجموعه LUXORA با تمرکز بر کیفیت، فرم و جزئیات.',
  colors: [
    { name: 'مشکی', value: '#171717' },
    { name: 'خاکستری', value: '#8A8A86' },
    { name: 'بژ', value: '#D8C9B4' },
    { name: 'طلایی', value: '#B89B5E' },
  ],
  sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  details: [
    'طراحی مینیمال LUXORA',
    'ساختار تمیز و کاربردی',
    'جزئیات ظریف و دقیق',
    'مناسب استفاده روزمره',
    'تولید با تمرکز بر کیفیت',
  ],
  materials: [
    'پارچه با کیفیت بالا',
    'بافت نرم و راحت',
    'پرداخت ظریف سطح پارچه',
  ],
  sizeFit: [
    'فرم محصول استاندارد است.',
    'برای انتخاب دقیق‌تر راهنمای سایز را بررسی کنید.',
  ],
  shipping: [
    'ارسال به سراسر کشور',
    'بسته‌بندی اختصاصی LUXORA',
    'امکان بازگشت طبق قوانین فروشگاه',
  ],
};

const leadEditorialCampaign: ProductEditorialCampaign = {
  id: 'the-luxora-edit',
  imageSrc: siteImages.banners.promo,
  imageAlt: 'استایل مشکی با جزئیات ظریف طلایی از مجموعه لوکسورا',
  eyebrow: 'THE LUXORA EDIT',
  title: 'جزئیات، تفاوت را می‌سازند',
  description:
    'از انتخاب فرم تا پرداخت نهایی، ظرافت در جزئیات است که یک انتخاب را به امضای شخصی شما تبدیل می‌کند.',
};

const productEditorialCampaigns: ProductEditorialCampaign[] = [
  leadEditorialCampaign,
  {
    id: 'every-step',
    imageSrc: siteImages.banners.shoeEditorial,
    imageAlt: 'کفش پاشنه‌بلند مشکی با طراحی لوکس و مینیمال',
    eyebrow: 'A SIGNATURE IN EVERY STEP',
    title: 'هر قدم، امضای استایل تو',
    description:
      'انتخابی جسورانه برای استایلی که بی‌اغراق دیده می‌شود و در خاطر می‌ماند.',
    excludedCategories: ['shoes'],
  },
  {
    id: 'quiet-luxury',
    imageSrc: siteImages.hero.main,
    imageAlt: 'استایل مینیمال لوکسورا با رنگ‌های آرام و فرم‌های دقیق',
    eyebrow: 'QUIET LUXURY',
    title: 'سادگی‌ای که در ذهن می‌ماند',
    description:
      'فرم‌های دقیق و رنگ‌های آرام، انتخاب‌هایی ماندگار برای ساختن استایلی با زبان خودتان.',
  },
];

function getProductEditorial(product: ProductDetails) {
  const productText = `${product.href} ${product.name} ${product.imageAlt}`;
  const category =
    product.category ??
    (/\b(?:shoe|shoes|footwear|heels?)\b|کفش/i.test(productText)
      ? 'shoes'
      : undefined);
  const campaigns = productEditorialCampaigns.filter(
    (campaign) =>
      !category || !campaign.excludedCategories?.includes(category),
  );

  return (
    campaigns[Math.floor(Math.random() * campaigns.length)] ??
    leadEditorialCampaign
  );
}

const getDiscountPercent = (product: Product) => {
  if (!product.originalPrice || product.originalPrice <= product.price) {
    return 0;
  }

  return Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100,
  );
};

const productsBySlug: Record<string, Product> = {};
for (const item of [...customerFavoriteProducts, ...bestSellerProducts]) {
  const productSlug = item.href.split('/').pop();
  if (productSlug) {
    productsBySlug[productSlug] = item;
  }
}

function getProductDetails(slug: string | undefined): ProductDetails | null {
  if (!slug) return null;

  const base = productsBySlug[slug];
  if (!base) return null;

  return { ...base, ...(productContent[slug] ?? defaultContent) };
}

function ProductNotFound() {
  return (
    <div className={styles.page} dir="rtl">
      <div className={styles.container}>
        <div className={styles.notFound}>
          <span className={styles.notFoundEyebrow}>LUXORA</span>
          <h1>محصول پیدا نشد</h1>
          <p>
            متأسفیم، محصولی که دنبال آن هستید وجود ندارد یا از فروشگاه حذف شده
            است.
          </p>
          <a href="/" className={styles.notFoundLink}>
            بازگشت به صفحه اصلی
          </a>
        </div>
      </div>
    </div>
  );
}

export function Product({ slug }: ProductPageProps) {
  const product = getProductDetails(slug);

  if (!product) {
    return <ProductNotFound />;
  }

  return <ProductView key={product.id} product={product} />;
}

function ProductView({ product }: { product: ProductDetails }) {
  const { addItem } = useCart();
  const { isInWishlist, toggleProduct } = useWishlist();
  const wishlisted = isInWishlist(product.id);

  const [selectedImage, setSelectedImage] = useState(0);
  const [slideDirection, setSlideDirection] = useState<
    'initial' | 'next' | 'previous'
  >('initial');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(
    product.sizes[1] ?? product.sizes[0] ?? '',
  );
  const [quantity, setQuantity] = useState(1);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [editorialCampaign] = useState(() => getProductEditorial(product));
  const [activeInfoIndex, setActiveInfoIndex] = useState(0);
  const [infoDragOffset, setInfoDragOffset] = useState(0);
  const [isInfoDragging, setIsInfoDragging] = useState(false);
  const [cartToastOpen, setCartToastOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const swipeStartX = useRef<number | null>(null);
  const infoPointerStart = useRef<{ x: number; y: number } | null>(null);

  const closeCartToast = useCallback(() => {
    setCartToastOpen(false);
  }, []);

  const closeSizeGuide = useCallback(() => {
    setSizeGuideOpen(false);
  }, []);

  const gallery = useMemo(
    () =>
      normalizeGalleryImages({
        name: product.name,
        imageSrc: product.imageSrc,
        imageAlt: product.imageAlt,
        gallery: product.gallery,
        images: product.images,
      }),
    [product],
  );

  const sizeGuide = useMemo(
    () => resolveSizeGuide(product.sizes),
    [product.sizes],
  );

  const detailCards = useMemo(
    () => [
      {
        id: 'details',
        title: 'جزئیات طراحی',
        kicker: 'DESIGN NOTES',
        items: product.details,
      },
      {
        id: 'materials',
        title: 'جنس و ساختار',
        kicker: 'MATERIALS',
        items: product.materials,
      },
      {
        id: 'sizeFit',
        title: 'راهنمای سایز و فیت',
        kicker: 'SIZE & FIT',
        items: product.sizeFit,
      },
      {
        id: 'shipping',
        title: 'ارسال و بازگشت',
        kicker: 'DELIVERY',
        items: product.shipping,
      },
    ],
    [product.details, product.materials, product.shipping, product.sizeFit],
  );

  const hasMultipleImages = gallery.length > 1;
  const activeImage = gallery[selectedImage] ?? gallery[0];

  const handleWishlist = () => {
    toggleProduct({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      currency: product.currency,
      imageSrc: product.imageSrc,
      imageAlt: product.imageAlt,
      badge: product.badge,
      href: product.href,
    });
  };

  const handleAddToCart = () => {
    const variantKey = `${product.id}__${selectedColor.name}__${selectedSize}`;
    const slug = product.href.split('/').filter(Boolean).pop();

    const newItem: CartItem = {
      id: variantKey,
      productId: product.id,
      slug,
      name: product.name,
      price: product.price,
      currency: product.currency,
      size: selectedSize,
      color: selectedColor.name,
      colorValue: selectedColor.value,
      imageSrc: product.imageSrc,
      imageAlt: product.imageAlt,
      quantity,
    };

    addItem(newItem);
    setCartToastOpen(true);
  };

  const recommendations = useMemo(
    () => getProductRecommendations(product.id, getRecommendationCatalog()),
    [product.id],
  );

  const discount = getDiscountPercent(product);

  const moveInfoCard = useCallback(
    (direction: -1 | 1) => {
      setActiveInfoIndex((current) =>
        (current + direction + detailCards.length) % detailCards.length,
      );
    },
    [detailCards.length],
  );

  const handleInfoPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (
      event.pointerType === 'mouse' &&
      event.button !== 0
    ) {
      return;
    }

    infoPointerStart.current = { x: event.clientX, y: event.clientY };
    setInfoDragOffset(0);
    setIsInfoDragging(true);
  };

  const handleInfoPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const pointerStart = infoPointerStart.current;
    if (!pointerStart) return;

    const deltaX = event.clientX - pointerStart.x;
    const deltaY = event.clientY - pointerStart.y;
    setInfoDragOffset(deltaX);

    if (
      event.pointerType === 'mouse' &&
      Math.abs(deltaX) > 8 &&
      Math.abs(deltaX) > Math.abs(deltaY) &&
      !event.currentTarget.hasPointerCapture(event.pointerId)
    ) {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
  };

  const handleInfoPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const pointerStart = infoPointerStart.current;
    infoPointerStart.current = null;
    setIsInfoDragging(false);

    if (!pointerStart) {
      setInfoDragOffset(0);
      return;
    }

    const deltaX = event.clientX - pointerStart.x;
    const deltaY = event.clientY - pointerStart.y;
    setInfoDragOffset(0);

    if (Math.abs(deltaX) < 48 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
    moveInfoCard(deltaX < 0 ? 1 : -1);
  };

  const previousImage = useCallback(() => {
    if (!hasMultipleImages) return;
    setSlideDirection('previous');
    setSelectedImage((current) =>
      current === 0 ? gallery.length - 1 : current - 1,
    );
  }, [gallery.length, hasMultipleImages]);

  const nextImage = useCallback(() => {
    if (!hasMultipleImages) return;
    setSlideDirection('next');
    setSelectedImage((current) =>
      current === gallery.length - 1 ? 0 : current + 1,
    );
  }, [gallery.length, hasMultipleImages]);

  const selectImage = useCallback((index: number) => {
    if (index === selectedImage) return;
    setSlideDirection(index > selectedImage ? 'next' : 'previous');
    setSelectedImage(index);
  }, [selectedImage]);

  useEffect(() => {
    if (!isZoomOpen) return undefined;

    const handleZoomKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsZoomOpen(false);
        return;
      }

      if (!hasMultipleImages) return;
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        previousImage();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        nextImage();
      }
    };

    window.addEventListener('keydown', handleZoomKeyDown);
    return () => window.removeEventListener('keydown', handleZoomKeyDown);
  }, [hasMultipleImages, isZoomOpen, nextImage, previousImage]);

  return (
    <div className={styles.page} dir="rtl">
      <div className={styles.container}>
        <div className={styles.breadcrumb}>
          <a href="/">خانه</a>
          <ChevronLeft size={14} />
          <a href="/shop">فروشگاه</a>
          <ChevronLeft size={14} />
          <span>{product.name}</span>
        </div>

        <section className={styles.productLayout}>
          <div
            className={`${styles.gallery} ${
              hasMultipleImages ? '' : styles.gallerySingle
            }`}
          >
            {hasMultipleImages ? (
              <div className={styles.thumbnailColumn} role="group" aria-label="انتخاب تصویر محصول">
                {gallery.map((image, index) => (
                  <button
                    key={image.id}
                    type="button"
                    aria-pressed={selectedImage === index}
                    className={`${styles.thumbnail} ${
                      selectedImage === index ? styles.thumbnailActive : ''
                    }`}
                    onClick={() => selectImage(index)}
                    aria-label={`نمایش تصویر ${index + 1} از ${gallery.length} برای ${product.name}`}
                  >
                    <img src={image.url} alt="" />
                  </button>
                ))}
              </div>
            ) : null}

            <div
              className={styles.mainImageWrapper}
              role="group"
              tabIndex={hasMultipleImages ? 0 : undefined}
              aria-label={hasMultipleImages
                ? `گالری تصاویر ${product.name}؛ برای جابه‌جایی از کلیدهای جهت‌دار استفاده کنید`
                : `تصویر محصول ${product.name}`}
              onClick={(event) => {
                if (
                  event.target instanceof HTMLImageElement &&
                  event.target.classList.contains(styles.mainImage)
                ) {
                  setIsZoomOpen(true);
                }
              }}
              onPointerDown={(event) => {
                swipeStartX.current = event.clientX;
              }}
              onPointerUp={(event) => {
                const startX = swipeStartX.current;
                swipeStartX.current = null;
                if (startX === null || !hasMultipleImages) return;

                const swipeDistance = event.clientX - startX;
                if (swipeDistance > 48) previousImage();
                if (swipeDistance < -48) nextImage();
              }}
              onPointerCancel={() => {
                swipeStartX.current = null;
              }}
              onKeyDown={(event) => {
                if (!hasMultipleImages) return;
                if (event.key === 'ArrowRight') {
                  event.preventDefault();
                  previousImage();
                } else if (event.key === 'ArrowLeft') {
                  event.preventDefault();
                  nextImage();
                }
              }}
            >
              {activeImage ? (
                <img
                  key={activeImage.id}
                  src={activeImage.url}
                  alt={activeImage.alt || product.imageAlt}
                  className={`${styles.mainImage} ${
                    slideDirection === 'initial'
                      ? styles.mainImageInitial
                      : slideDirection === 'next'
                      ? styles.mainImageSlideNext
                      : styles.mainImageSlidePrevious
                  }`}
                  draggable={false}
                />
              ) : null}

              {product.badge && (
                <span className={styles.imageBadge}>{product.badge}</span>
              )}

              <button
                type="button"
                className={styles.zoomButton}
                aria-label="بزرگ‌نمایی تصویر"
                onClick={() => setIsZoomOpen(true)}
                disabled={!activeImage}
              >
                <Search size={18} strokeWidth={1.7} />
              </button>

              {hasMultipleImages ? (
                <>
                  <span className={styles.imageCounter} aria-live="polite">
                    {String(selectedImage + 1).padStart(2, '0')}
                    <span aria-hidden="true"> / </span>
                    {String(gallery.length).padStart(2, '0')}
                  </span>
                  <div className={styles.galleryNavigation}>
                    <button
                      type="button"
                      onClick={previousImage}
                      aria-label="تصویر قبلی"
                    >
                      <ChevronRight size={18} />
                    </button>

                    <button
                      type="button"
                      onClick={nextImage}
                      aria-label="تصویر بعدی"
                    >
                      <ChevronLeft size={18} />
                    </button>
                  </div>
                </>
              ) : null}
            </div>
          </div>

          <div className={styles.productInfo}>
            <div className={styles.eyebrow}>
              <span>NEW ARRIVAL</span>
            </div>

            <div className={styles.titleRow}>
              <h1>{product.name}</h1>

              <button
                type="button"
                className={`${styles.wishlist} ${
                  wishlisted ? styles.wishlistActive : ''
                }`}
                onClick={handleWishlist}
                aria-label={
                  wishlisted
                    ? 'حذف از علاقه‌مندی‌ها'
                    : 'افزودن به علاقه‌مندی‌ها'
                }
                aria-pressed={wishlisted}
              >
                <Heart
                  size={21}
                  strokeWidth={1.6}
                  fill={wishlisted ? 'currentColor' : 'none'}
                />
              </button>
            </div>

            <div className={styles.reviewsEmpty} role="status">
              <span className={styles.reviewsEyebrow}>REVIEWS</span>
              <p>هنوز نظری برای این محصول ثبت نشده است.</p>
            </div>

            <div className={styles.priceArea}>
              <div className={styles.currentPrice}>
                {formatPrice(product.price)}
                <small>{product.currency}</small>
              </div>

              {product.originalPrice && (
                <div className={styles.oldPrice}>
                  {formatPrice(product.originalPrice)} {product.currency}
                </div>
              )}

              {discount > 0 && (
                <span className={styles.discount}>
                  {discount}% تخفیف
                </span>
              )}
            </div>

            <p className={styles.description}>
              {product.description}
            </p>

            <div className={styles.divider} />

            <section className={styles.selector}>
              <div className={styles.selectorHeader}>
                <div>
                  <span className={styles.selectorLabel}>رنگ</span>
                  <strong>{selectedColor.name}</strong>
                </div>
              </div>

              <div className={styles.colorOptions}>
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    className={`${styles.colorOption} ${
                      selectedColor.name === color.name
                        ? styles.colorSelected
                        : ''
                    }`}
                    onClick={() => setSelectedColor(color)}
                    aria-label={color.name}
                    aria-pressed={selectedColor.name === color.name}
                  >
                    <span style={{ backgroundColor: color.value }} />
                  </button>
                ))}
              </div>
            </section>

            <section className={styles.selector}>
              <div className={styles.selectorHeader}>
                <span className={styles.selectorLabel}>سایز</span>

                {sizeGuide ? (
                  <button
                    type="button"
                    className={styles.sizeGuide}
                    onClick={() => setSizeGuideOpen(true)}
                    aria-haspopup="dialog"
                    aria-expanded={sizeGuideOpen}
                  >
                    <Ruler size={15} />
                    راهنمای سایز
                  </button>
                ) : null}
              </div>

              <div className={styles.sizeOptions}>
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`${styles.sizeOption} ${
                      selectedSize === size ? styles.sizeSelected : ''
                    }`}
                    onClick={() => setSelectedSize(size)}
                    aria-pressed={selectedSize === size}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </section>

            <section className={styles.purchaseArea}>
              <div className={styles.quantity}>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((current) => Math.max(1, current - 1))
                  }
                  aria-label="کاهش تعداد"
                >
                  <Minus size={15} />
                </button>

                <span>{quantity}</span>

                <button
                  type="button"
                  onClick={() => setQuantity((current) => current + 1)}
                  aria-label="افزایش تعداد"
                >
                  <Plus size={15} />
                </button>
              </div>

              <button
                type="button"
                className={styles.addToCart}
                onClick={handleAddToCart}
              >
                <ShoppingBag
                  className={styles.addToCartIcon}
                  size={18}
                  strokeWidth={1.7}
                />
                <span className={styles.addToCartLabel}>افزودن به سبد خرید</span>
              </button>
            </section>

            <div className={styles.serviceGrid}>
              <div className={styles.serviceItem}>
                <Truck size={19} />
                <div>
                  <strong>ارسال سریع</strong>
                  <span>به سراسر کشور</span>
                </div>
              </div>

              <div className={styles.serviceItem}>
                <RotateCcw size={19} />
                <div>
                  <strong>بازگشت آسان</strong>
                  <span>ضمانت ۳۰ روزه</span>
                </div>
              </div>

              <div className={styles.serviceItem}>
                <ShieldCheck size={19} />
                <div>
                  <strong>خرید امن</strong>
                  <span>پرداخت مطمئن</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.detailsSection}>
          <header className={styles.infoCarouselHeader}>
            <div>
              <span className={styles.infoEyebrow}>LUXORA / PRODUCT FILE</span>
              <h2 className={styles.infoSectionTitle}>مشخصات محصول</h2>
            </div>

            <div className={styles.infoCarouselControls} dir="ltr">
              <button
                type="button"
                className={styles.infoNavButton}
                onClick={() => moveInfoCard(-1)}
                aria-label="مشخصات قبلی"
              >
                <ChevronRight size={19} aria-hidden="true" />
              </button>
              <span className={styles.infoCounter} aria-live="polite">
                <strong>
                  {String(activeInfoIndex + 1).padStart(2, '0')}
                </strong>
                <span> / {String(detailCards.length).padStart(2, '0')}</span>
              </span>
              <button
                type="button"
                className={styles.infoNavButton}
                onClick={() => moveInfoCard(1)}
                aria-label="مشخصات بعدی"
              >
                <ChevronLeft size={19} aria-hidden="true" />
              </button>
            </div>
          </header>

          <div
            className={`${styles.infoStage} ${
              isInfoDragging ? styles.infoStageDragging : ''
            }`}
            dir="ltr"
            role="region"
            aria-roledescription="کاروسل"
            aria-label="کارت‌های مشخصات محصول"
            tabIndex={0}
            onPointerDown={handleInfoPointerDown}
            onPointerMove={handleInfoPointerMove}
            onPointerUp={handleInfoPointerUp}
            onPointerCancel={() => {
              infoPointerStart.current = null;
              setInfoDragOffset(0);
              setIsInfoDragging(false);
            }}
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight') {
                event.preventDefault();
                moveInfoCard(-1);
              } else if (event.key === 'ArrowLeft') {
                event.preventDefault();
                moveInfoCard(1);
              }
            }}
          >
            {detailCards.map((card, index) => {
              const relativeIndex =
                (index - activeInfoIndex + detailCards.length) %
                detailCards.length;
              const offset =
                relativeIndex > detailCards.length / 2
                  ? relativeIndex - detailCards.length
                  : relativeIndex;
              const distance = Math.abs(offset);
              const isOnStage = distance <= 2;
              const entryCount =
                card.id === 'sizeFit' && sizeGuide
                  ? sizeGuide.rows.length
                  : card.items.length;

              return (
                <article
                  key={card.id}
                  className={styles.infoCard}
                  data-active-card={offset === 0 ? 'true' : undefined}
                  data-card-index={String(index + 1).padStart(2, '0')}
                  role="group"
                  aria-roledescription="اسلاید"
                  aria-label={`${card.title} — ${index + 1} از ${detailCards.length}`}
                  aria-hidden={!isOnStage}
                  dir="rtl"
                  style={{
                    zIndex: 10 - distance,
                    opacity: isOnStage ? 1 : 0,
                    pointerEvents: isOnStage ? 'auto' : 'none',
                    transform: `translate(-50%, -50%) translateX(calc(${offset * 84}% + ${infoDragOffset}px)) translateZ(${-distance * 90}px) rotateY(${offset * -7}deg) scale(${1 - distance * 0.12})`,
                    transitionDelay: `${Math.min(distance, 2) * 45}ms`,
                  }}
                >
                  <header className={styles.infoCardHeader}>
                    <span className={styles.infoCardKicker}>
                      {card.kicker}
                    </span>
                    <span className={styles.infoCardIndex}>
                      {String(index + 1).padStart(2, '0')}
                      <span> / {String(detailCards.length).padStart(2, '0')}</span>
                    </span>
                    <h3 className={styles.infoCardTitle}>{card.title}</h3>
                  </header>

                  <div className={styles.infoCardBody}>
                    {card.id === 'sizeFit' && sizeGuide ? (
                      <>
                        <table className={styles.cardSizeTable}>
                          <thead>
                            <tr>
                              <th scope="col">سایز</th>
                              <th scope="col">راهنمای انتخاب</th>
                            </tr>
                          </thead>
                          <tbody>
                            {sizeGuide.rows.map((row) => (
                              <tr
                                key={row.size}
                                className={
                                  selectedSize === row.size
                                    ? styles.cardCurrentSize
                                    : ''
                                }
                              >
                                <th scope="row">
                                  <span>{row.size}</span>
                                  {selectedSize === row.size ? (
                                    <small>انتخاب شما</small>
                                  ) : null}
                                </th>
                                <td>{row.note}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        <div className={styles.cardFitNotes}>
                          <span>FIT NOTES</span>
                          <ul>
                            {product.sizeFit.map((note) => (
                              <li key={note}>{note}</li>
                            ))}
                          </ul>
                        </div>
                        <p className={styles.cardDisclaimer}>
                          {sizeGuide.intro}
                        </p>
                      </>
                    ) : (
                      <ol className={styles.cardSpecList}>
                        {card.items.map((item, itemIndex) => (
                          <li key={`${itemIndex}-${item}`}>
                            <span>
                              {String(itemIndex + 1).padStart(2, '0')}
                            </span>
                            <p>{item}</p>
                          </li>
                        ))}
                      </ol>
                    )}
                  </div>

                  <footer className={styles.infoCardFooter}>
                    <span>LUXORA / PRODUCT NOTES</span>
                    <span>{String(entryCount).padStart(2, '0')} ITEMS</span>
                  </footer>
                </article>
              );
            })}
          </div>

          <div className={styles.infoCarouselFooter}>
            <div
              className={styles.infoPagination}
              role="group"
              aria-label="انتخاب مشخصات"
            >
              {detailCards.map((card, index) => (
                <button
                  key={card.id}
                  type="button"
                  className={styles.infoDot}
                  aria-label={`نمایش ${card.title}`}
                  aria-pressed={activeInfoIndex === index}
                  onClick={() => setActiveInfoIndex(index)}
                >
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </button>
              ))}
            </div>
            <span className={styles.infoSwipeHint}>
              DRAG TO EXPLORE
              <span>برای دیدن کارت بعدی بکشید</span>
            </span>
          </div>
        </section>

        <section
          className={styles.editorialImage}
          aria-label="داستان لوکسورا"
        >
          <div className={styles.editorialImageFrame}>
            <img
              src={editorialCampaign.imageSrc}
              alt={editorialCampaign.imageAlt}
              loading="lazy"
            />
            <span className={styles.editorialImageLabel}>
              LUXORA / CAMPAIGN
            </span>
          </div>
          <div className={styles.editorialContent}>
            <span className={styles.editorialEyebrow}>
              {editorialCampaign.eyebrow}
            </span>
            <span className={styles.editorialRule} aria-hidden="true" />
            <h2>{editorialCampaign.title}</h2>
            <p>{editorialCampaign.description}</p>
            <a className={styles.editorialCta} href="/shop">
              <span>کشف مجموعه</span>
              <ChevronLeft size={17} aria-hidden="true" />
            </a>
            <span className={styles.editorialSignature}>
              LUXORA / EDITORIAL
            </span>
          </div>
        </section>

        <ProductRecommendations
          related={recommendations.related}
          complementary={recommendations.complementary}
          discovery={recommendations.discovery}
        />
      </div>

      <div className={styles.mobileCart}>
        <div>
          <strong>{formatPrice(product.price)}</strong>
          <span>{product.currency}</span>
        </div>

        <button type="button" onClick={handleAddToCart}>
          <ShoppingBag className={styles.addToCartIcon} size={18} />
          <span className={styles.addToCartLabel}>افزودن به سبد</span>
        </button>
      </div>

      {isZoomOpen && (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label="نمایش بزرگ تصویر محصول"
          onClick={() => setIsZoomOpen(false)}
        >
          <button
            type="button"
            className={styles.closeLightbox}
            onClick={() => setIsZoomOpen(false)}
            aria-label="بستن"
          >
            <X size={24} />
          </button>

          {hasMultipleImages ? (
            <div className={styles.lightboxNavigation}>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  previousImage();
                }}
                aria-label="تصویر قبلی"
              >
                <ChevronRight size={22} />
              </button>
              <span>
                {String(selectedImage + 1).padStart(2, '0')}
                <span aria-hidden="true"> / </span>
                {String(gallery.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  nextImage();
                }}
                aria-label="تصویر بعدی"
              >
                <ChevronLeft size={22} />
              </button>
            </div>
          ) : null}

          <img
            key={activeImage?.id}
            src={activeImage?.url}
            alt={activeImage?.alt || product.imageAlt}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}

      {sizeGuide ? (
        <SizeGuideDialog
          open={sizeGuideOpen}
          content={sizeGuide}
          onClose={closeSizeGuide}
        />
      ) : null}

      <Toast
        open={cartToastOpen}
        onClose={closeCartToast}
        message="محصول به سبد خرید اضافه شد"
        action={{ label: 'مشاهده سبد خرید', to: '/cart' }}
      />
    </div>
  );
}
