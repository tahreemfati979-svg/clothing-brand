import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Heart,
  Ruler,
  ShieldCheck,
  Truck,
  AlertCircle,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/catalog';
import { ColorOption, Product, ProductSize } from '../types/store';
import { ProductCard } from './ProductCard';
import { SafeImage } from './SafeImage';

interface ProductDetailViewProps {
  product: Product;
  onBack: () => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  onBack,
  onSelectProduct,
}) => {
  const { addToCart, toggleWishlist, isWishlisted, openSizeGuide, setIsCartOpen } =
    useStore();

  const [selectedColor, setSelectedColor] = useState<ColorOption>(product.colors[0]);
  const [activeImage, setActiveImage] = useState<string>(product.images[0]);
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);
  const [sizeError, setSizeError] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<
    'fabric' | 'fit' | 'shipping' | null
  >('fabric');

  useEffect(() => {
    setSelectedColor(product.colors[0]);
    setActiveImage(product.images[0]);
    setSelectedSize(null);
    setSizeError(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  const allGalleryImages = useMemo(() => {
    const combined = [
      ...product.images,
      ...product.colors.map((c) => c.image),
    ];
    return Array.from(new Set(combined));
  }, [product]);

  const wishlisted = isWishlisted(product.id);
  const displayPrice = product.discountPrice ?? product.price;
  const hasDiscount = typeof product.discountPrice === 'number';
  const savingsPct = hasDiscount
    ? Math.round(((product.price - product.discountPrice!) / product.price) * 100)
    : 0;

  const cornerLabel =
    product.corner === 'traditional' ? 'Traditional Corner' : 'Western Corner';

  const relatedProducts = useMemo(
    () =>
      PRODUCTS.filter(
        (p) =>
          p.id !== product.id &&
          (p.category === product.category || p.corner === product.corner)
      )
        .sort((a, b) => {
          const aScore = (a.corner === product.corner ? 2 : 0) + (a.category === product.category ? 1 : 0);
          const bScore = (b.corner === product.corner ? 2 : 0) + (b.category === product.category ? 1 : 0);
          return bScore - aScore;
        })
        .slice(0, 4),
    [product]
  );

  const handleColorSelect = (color: ColorOption) => {
    setSelectedColor(color);
    if (color.image) setActiveImage(color.image);
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addToCart(product, selectedSize, selectedColor, 1);
    setIsCartOpen(true);
  };

  const defaultSizeGuideTab =
    product.category === 'Jeans' || product.category === 'Trousers'
      ? 'bottoms'
      : 'tops';

  return (
    <div className="bg-[#f9f9f7] min-h-screen pb-16">
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#e5e5e2] bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-3 sm:py-4 flex flex-wrap items-center justify-between gap-2 sm:gap-4">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[40px] inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#111111] hover:text-[#7a5823] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Collection</span>
          </button>

          <nav aria-label="Breadcrumb" className="text-[11px] sm:text-xs text-[#5f5e5e] flex items-center gap-1.5 sm:gap-2 min-w-0 max-w-full">
            <span className="whitespace-nowrap">{cornerLabel}</span>
            <span aria-hidden="true">/</span>
            <span className="whitespace-nowrap">{product.category}</span>
            <span aria-hidden="true" className="hidden sm:inline">/</span>
            <span className="hidden sm:inline text-[#111111] font-medium truncate max-w-[220px]">
              {product.name}
            </span>
          </nav>
        </div>
      </div>

      {/* Main PDP Contiguous Split */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 pt-5 sm:pt-8 md:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start">
          {/* Left: Gallery */}
          <div className="lg:col-span-7 space-y-3 sm:space-y-4">
            <div className="aspect-[3/4] bg-[#f4f4f2] border border-[#e5e5e2] rounded-[4px] overflow-hidden">
              <SafeImage
                src={activeImage}
                alt={`${product.name} — ${selectedColor.name}`}
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>

            {allGalleryImages.length > 1 && (
              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {allGalleryImages.map((imgUrl, idx) => {
                  const active = activeImage === imgUrl;
                  return (
                    <button
                      key={`${imgUrl}-${idx}`}
                      type="button"
                      onClick={() => setActiveImage(imgUrl)}
                      aria-label={`View image ${idx + 1} of ${product.name}`}
                      className={`aspect-[3/4] rounded-[4px] overflow-hidden border transition-all cursor-pointer bg-[#f4f4f2] ${
                        active ? 'border-[#111111] ring-1 ring-[#111111]' : 'border-[#e5e5e2] opacity-80 hover:opacity-100'
                      }`}
                    >
                      <SafeImage
                        src={imgUrl}
                        alt={`${product.name} view ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Sticky Purchase Module */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 border border-[#e5e5e2] bg-white rounded-[4px] p-5 sm:p-8">
            <div className="flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.1em] text-[#5f5e5e]">
              <span>
                {product.corner} · {product.category} · {product.sku}
              </span>
              <span
                className={`font-semibold ${
                  product.stockStatus === 'Low Stock' ? 'text-[#7a5823]' : 'text-[#3e4a3e]'
                }`}
              >
                {product.stockStatus}
              </span>
            </div>

            <h1 className="font-editorial text-[28px] sm:text-[34px] leading-[1.18] text-[#111111] mt-2">
              {product.name}
            </h1>

            <div className="mt-4 flex items-baseline justify-between gap-4 pb-5 border-b border-[#e5e5e2]">
              <div className="flex items-baseline gap-3 tabular-nums">
                <span className="text-2xl font-semibold text-[#111111]">
                  ${displayPrice}
                </span>
                {hasDiscount && (
                  <>
                    <span className="text-base text-[#8a8a85] line-through">
                      ${product.price}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#7a5823]">
                      Save {savingsPct}%
                    </span>
                  </>
                )}
              </div>

              <span className="text-xs text-[#5f5e5e] tabular-nums">
                {product.rating.toFixed(1)} ★ ({product.reviewCount} reviews)
              </span>
            </div>

            <p className="mt-5 text-sm text-[#444748] leading-relaxed">
              {product.description}
            </p>

            {/* Color Selection */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs mb-2.5">
                <span className="uppercase tracking-[0.08em] font-semibold text-[#111111]">
                  Color
                </span>
                <span className="text-[#5f5e5e]">{selectedColor.name}</span>
              </div>
              <div className="flex items-center gap-3">
                {product.colors.map((color) => {
                  const active = selectedColor.name === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => handleColorSelect(color)}
                      aria-label={`Select color ${color.name}`}
                      className={`w-7 h-7 rounded-full transition-all cursor-pointer ${
                        active
                          ? 'ring-1 ring-[#111111] ring-offset-2 ring-offset-white'
                          : 'border border-[#c4c7c7]'
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Required Size Selection */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs mb-2.5">
                <span className="uppercase tracking-[0.08em] font-semibold text-[#111111]">
                  Select Size{' '}
                  <span className="text-[#7a5823] font-normal">(Required)</span>
                </span>
                <button
                  type="button"
                  onClick={() => openSizeGuide(defaultSizeGuideTab)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111111] underline underline-offset-4 hover:text-[#7a5823] cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Size Guide</span>
                </button>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                {product.sizes.map((slot) => {
                  const active = selectedSize === slot.size;
                  return (
                    <button
                      key={slot.size}
                      type="button"
                      disabled={!slot.inStock}
                      onClick={() => {
                        setSelectedSize(slot.size);
                        setSizeError(false);
                      }}
                      className={`h-11 px-2 rounded-[4px] border text-xs font-semibold transition-colors ${
                        !slot.inStock
                          ? 'border-[#e5e5e2] bg-[#f4f4f2] text-[#8a8a85] line-through cursor-not-allowed'
                          : active
                          ? 'bg-[#111111] text-white border-[#111111] cursor-pointer'
                          : 'bg-white text-[#111111] border-[#e5e5e2] hover:border-[#111111] cursor-pointer'
                      }`}
                    >
                      {slot.size}
                    </button>
                  );
                })}
              </div>

              {sizeError && (
                <div
                  role="alert"
                  className="mt-3 p-3 bg-[#ffdad6]/50 border border-[#ba1a1a]/40 rounded-[4px] flex items-center gap-2 text-xs text-[#93000a] font-medium"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Please select an available size before adding to your bag.</span>
                </div>
              )}

              {selectedSize && (
                <p className="mt-2.5 text-xs text-[#3e4a3e] flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5" />
                  <span>Size {selectedSize} is in stock and ready to ship</span>
                </p>
              )}
            </div>

            {/* Primary CTAs */}
            <div className="mt-7 space-y-3">
              <button
                type="button"
                onClick={handleAddToCart}
                className="w-full h-12 bg-[#111111] text-white hover:bg-[#2a2a2a] rounded-[4px] text-xs font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer"
              >
                Add to Bag — ${displayPrice}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                className="w-full h-11 border border-[#111111] text-[#111111] hover:bg-[#f4f4f2] rounded-[4px] text-xs font-semibold uppercase tracking-[0.08em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Heart
                  className={`w-4 h-4 stroke-[1.5] ${
                    wishlisted ? 'fill-[#7a5823] text-[#7a5823]' : ''
                  }`}
                />
                <span>{wishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
              </button>
            </div>

            {/* Accordions */}
            <div className="mt-7 border-t border-[#e5e5e2] divide-y divide-[#e5e5e2]">
              <div>
                <button
                  type="button"
                  aria-expanded={openAccordion === 'fabric'}
                  onClick={() =>
                    setOpenAccordion((prev) => (prev === 'fabric' ? null : 'fabric'))
                  }
                  className="w-full min-h-[44px] py-3.5 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.08em] text-[#111111] cursor-pointer"
                >
                  <span>Fabric &amp; Care</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openAccordion === 'fabric' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'fabric' && (
                  <div className="pb-4 text-xs text-[#444748] space-y-1.5 leading-relaxed">
                    <p>
                      <strong className="text-[#111111]">Composition:</strong>{' '}
                      {product.fabric}
                    </p>
                    <p>
                      <strong className="text-[#111111]">Care:</strong> {product.care}
                    </p>
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  aria-expanded={openAccordion === 'fit'}
                  onClick={() =>
                    setOpenAccordion((prev) => (prev === 'fit' ? null : 'fit'))
                  }
                  className="w-full min-h-[44px] py-3.5 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.08em] text-[#111111] cursor-pointer"
                >
                  <span>Fit &amp; Silhouette</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openAccordion === 'fit' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'fit' && (
                  <p className="pb-4 text-xs text-[#444748] leading-relaxed">
                    {product.fitNote}
                  </p>
                )}
              </div>

              <div>
                <button
                  type="button"
                  aria-expanded={openAccordion === 'shipping'}
                  onClick={() =>
                    setOpenAccordion((prev) =>
                      prev === 'shipping' ? null : 'shipping'
                    )
                  }
                  className="w-full min-h-[44px] py-3.5 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.08em] text-[#111111] cursor-pointer"
                >
                  <span>Shipping &amp; Returns</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openAccordion === 'shipping' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'shipping' && (
                  <div className="pb-4 text-xs text-[#444748] space-y-2 leading-relaxed">
                    <p className="flex items-center gap-2">
                      <Truck className="w-3.5 h-3.5 text-[#111111] shrink-0" />
                      <span>Complimentary carbon-neutral shipping on orders over $250.</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#111111] shrink-0" />
                      <span>30-day complimentary returns and size exchanges.</span>
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-12 sm:mt-16 pt-10 sm:pt-12 border-t border-[#e5e5e2]">
            <div className="mb-6 sm:mb-8">
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#7a5823] font-semibold">
                Complete the Wardrobe
              </p>
              <h2 className="font-editorial text-[24px] sm:text-[26px] md:text-[32px] text-[#111111] mt-1">
                You May Also Consider
              </h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 md:gap-8">
              {relatedProducts.map((rel) => (
                <ProductCard
                  key={rel.id}
                  product={rel}
                  onSelectProduct={onSelectProduct}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
