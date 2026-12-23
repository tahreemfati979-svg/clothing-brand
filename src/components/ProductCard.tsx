import React, { useEffect, useState } from 'react';
import { Heart, Plus, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ColorOption, Product, ProductSize } from '../types/store';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelectProduct }) => {
  const { addToCart, toggleWishlist, isWishlisted, filters } = useStore();
  const [selectedColor, setSelectedColor] = useState<ColorOption>(product.colors[0]);
  const [justAddedSize, setJustAddedSize] = useState<ProductSize | null>(null);
  const [mobileSizesOpen, setMobileSizesOpen] = useState(false);

  useEffect(() => {
    if (filters.color !== 'all') {
      const match = product.colors.find((c) => c.name === filters.color);
      if (match) {
        setSelectedColor(match);
        return;
      }
    }
    setSelectedColor(product.colors[0]);
  }, [filters.color, product]);

  const wishlisted = isWishlisted(product.id);
  const displayPrice = product.discountPrice ?? product.price;
  const hasDiscount = typeof product.discountPrice === 'number';
  const discountPct = hasDiscount
    ? Math.round(((product.price - product.discountPrice!) / product.price) * 100)
    : 0;

  const badgeLabel = hasDiscount
    ? `Save ${discountPct}%`
    : product.isNewArrival
    ? 'New'
    : product.stockStatus === 'Low Stock'
    ? 'Limited'
    : null;

  const handleQuickAdd = (e: React.MouseEvent, size: ProductSize) => {
    e.stopPropagation();
    addToCart(product, size, selectedColor, 1);
    setJustAddedSize(size);
    window.setTimeout(() => setJustAddedSize(null), 1200);
  };

  return (
    <article className="group flex flex-col min-w-0">
      <div
        onClick={() => onSelectProduct(product)}
        className="relative aspect-[3/4] bg-[#f4f4f2] border border-[#e5e5e2] rounded-[4px] overflow-hidden cursor-pointer"
      >
        <SafeImage
          src={selectedColor?.image || product.images[0]}
          alt={`${product.name} in ${selectedColor?.name || ''}`}
          fallbackTitle={product.name}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />

        {/* Maximum 1 subtle badge overlay top-left */}
        {badgeLabel && (
          <span
            className={`absolute top-2 left-2 sm:top-3 sm:left-3 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-[4px] text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.1em] ${
              hasDiscount
                ? 'bg-[#7a5823] text-white'
                : 'bg-white/95 text-[#111111] border border-[#e5e5e2]'
            }`}
          >
            {badgeLabel}
          </span>
        )}

        {/* Wishlist toggle button top-right */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 hover:bg-white border border-[#e5e5e2] flex items-center justify-center transition-colors cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 stroke-[1.5] transition-colors ${
              wishlisted ? 'fill-[#7a5823] text-[#7a5823]' : 'text-[#111111]'
            }`}
          />
        </button>

        {/* Desktop Hover Quick-Add Size Drawer (unobstructed image on mobile) */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="hidden md:block absolute inset-x-2.5 bottom-2.5 bg-white/95 backdrop-blur-sm border border-[#e5e5e2] rounded-[4px] p-2.5 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-200"
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#5f5e5e]">
              {justAddedSize ? `Added ${justAddedSize}` : 'Quick Add Size'}
            </span>
            <span className="text-[10px] text-[#3e4a3e] font-medium">
              {product.stockStatus}
            </span>
          </div>
          <div className="flex flex-wrap gap-1">
            {product.sizes.map((slot) => (
              <button
                key={slot.size}
                type="button"
                disabled={!slot.inStock}
                onClick={(e) => handleQuickAdd(e, slot.size)}
                title={slot.inStock ? `Add size ${slot.size} to bag` : `Size ${slot.size} sold out`}
                className={`min-w-[30px] h-7 px-1.5 text-[11px] font-medium rounded-[4px] border transition-colors ${
                  !slot.inStock
                    ? 'border-[#e5e5e2] text-[#8a8a85] line-through cursor-not-allowed bg-[#f4f4f2]'
                    : justAddedSize === slot.size
                    ? 'bg-[#111111] text-white border-[#111111]'
                    : 'border-[#e5e5e2] text-[#111111] hover:border-[#111111] hover:bg-[#111111] hover:text-white cursor-pointer'
                }`}
              >
                {slot.size}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Card Metadata */}
      <div className="pt-2.5 sm:pt-3.5 flex flex-col flex-1 min-w-0">
        <div className="flex items-center justify-between gap-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.06em] sm:tracking-[0.08em] text-[#5f5e5e]">
          <span className="truncate">
            {product.corner} · {product.category}
          </span>
          <span className="tabular-nums shrink-0">{product.rating.toFixed(1)} ★</span>
        </div>

        <button
          type="button"
          onClick={() => onSelectProduct(product)}
          className="mt-1 text-left text-[13px] sm:text-[15px] font-semibold text-[#111111] hover:text-[#7a5823] transition-colors leading-snug line-clamp-2 cursor-pointer"
        >
          {product.name}
        </button>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5 sm:gap-2 tabular-nums text-[13px] sm:text-[15px]">
            <span className="font-semibold text-[#111111]">${displayPrice}</span>
            {hasDiscount && (
              <span className="text-[11px] sm:text-xs text-[#8a8a85] line-through">
                ${product.price}
              </span>
            )}
          </div>

          {/* Color Swatches */}
          <div className="flex items-center gap-1.5 sm:gap-2" aria-label="Available colors">
            {product.colors.map((color) => {
              const active = selectedColor?.name === color.name;
              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  title={color.name}
                  aria-label={`Select color ${color.name}`}
                  className={`w-4 h-4 sm:w-4 sm:h-4 rounded-full transition-all cursor-pointer shrink-0 ${
                    active
                      ? 'ring-1 ring-[#111111] ring-offset-2 ring-offset-[#f9f9f7]'
                      : 'border border-[#c4c7c7]'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              );
            })}
          </div>
        </div>

        {/* Mobile / Touch Quick Add Trigger & Expandable Size Strip */}
        <div className="mt-2.5 md:hidden">
          {!mobileSizesOpen ? (
            <button
              type="button"
              onClick={() => setMobileSizesOpen(true)}
              className="w-full min-h-[38px] px-2.5 py-1.5 border border-[#e5e5e2] hover:border-[#111111] bg-white rounded-[4px] text-[11px] font-semibold uppercase tracking-[0.06em] text-[#111111] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{justAddedSize ? `Added ${justAddedSize}` : 'Quick Add'}</span>
            </button>
          ) : (
            <div className="p-2 bg-white border border-[#e5e5e2] rounded-[4px]">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#5f5e5e]">
                  {justAddedSize ? `Added ${justAddedSize}` : 'Tap Size'}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileSizesOpen(false)}
                  aria-label="Close quick sizes"
                  className="p-1 text-[#5f5e5e] hover:text-[#111111] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-4 gap-1">
                {product.sizes.map((slot) => (
                  <button
                    key={slot.size}
                    type="button"
                    disabled={!slot.inStock}
                    onClick={(e) => handleQuickAdd(e, slot.size)}
                    className={`min-h-[34px] text-[11px] font-medium rounded-[4px] border transition-colors ${
                      !slot.inStock
                        ? 'border-[#e5e5e2] text-[#8a8a85] line-through bg-[#f4f4f2]'
                        : justAddedSize === slot.size
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'border-[#e5e5e2] text-[#111111] hover:border-[#111111]'
                    }`}
                  >
                    {slot.size}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
