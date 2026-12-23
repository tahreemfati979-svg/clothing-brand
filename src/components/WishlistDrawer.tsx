import React, { useState } from 'react';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Product, ProductSize } from '../types/store';
import { SafeImage } from './SafeImage';

interface WishlistDrawerProps {
  onSelectProduct: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({ onSelectProduct }) => {
  const {
    wishlist,
    isWishlistOpen,
    setIsWishlistOpen,
    toggleWishlist,
    addToCart,
    setIsCartOpen,
  } = useStore();

  const [selectedSizes, setSelectedSizes] = useState<Record<string, ProductSize>>({});
  const [sizePrompts, setSizePrompts] = useState<Record<string, boolean>>({});

  if (!isWishlistOpen) return null;

  const handleMoveToBag = (product: Product) => {
    const size = selectedSizes[product.id];
    if (!size) {
      setSizePrompts((prev) => ({ ...prev, [product.id]: true }));
      return;
    }
    setSizePrompts((prev) => ({ ...prev, [product.id]: false }));
    addToCart(product, size, product.colors[0], 1);
    setIsWishlistOpen(false);
    setIsCartOpen(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Wishlist"
    >
      <div
        className="fixed inset-0 bg-[#111111]/25"
        onClick={() => setIsWishlistOpen(false)}
      />

      <aside className="relative w-full max-w-md bg-white h-[100dvh] border-l border-[#e5e5e2] flex flex-col">
        <div className="h-14 sm:h-16 px-5 sm:px-6 border-b border-[#e5e5e2] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <Heart className="w-4 h-4 stroke-[1.5]" />
            <h2 className="font-editorial text-xl text-[#111111]">Saved Wardrobe</h2>
            <span className="text-xs text-[#5f5e5e] tabular-nums">
              ({wishlist.length})
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsWishlistOpen(false)}
            aria-label="Close wishlist"
            className="w-10 h-10 -mr-2 flex items-center justify-center hover:bg-[#f4f4f2] rounded-full cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-6 py-5 divide-y divide-[#e5e5e2]">
          {wishlist.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <Heart className="w-8 h-8 stroke-[1.25] text-[#8a8a85] mb-3" />
              <p className="font-editorial text-2xl text-[#111111]">
                Your wishlist is empty
              </p>
              <p className="text-sm text-[#5f5e5e] mt-2 max-w-xs">
                Save garments as you browse to curate your seasonal wardrobe.
              </p>
            </div>
          ) : (
            wishlist.map((product) => {
              const price = product.discountPrice ?? product.price;
              const availableSizes = product.sizes.filter((s) => s.inStock);
              return (
                <div key={product.id} className="py-5 first:pt-0 space-y-3">
                  <div className="flex gap-3.5 sm:gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setIsWishlistOpen(false);
                        onSelectProduct(product);
                      }}
                      className="shrink-0 cursor-pointer"
                    >
                      <SafeImage
                        src={product.images[0]}
                        alt={product.name}
                        className="w-20 aspect-[3/4] object-cover bg-[#f4f4f2] border border-[#e5e5e2] rounded-[4px]"
                      />
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setIsWishlistOpen(false);
                            onSelectProduct(product);
                          }}
                          className="text-left text-sm font-semibold text-[#111111] hover:text-[#7a5823] cursor-pointer"
                        >
                          {product.name}
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(product)}
                          aria-label={`Remove ${product.name} from wishlist`}
                          className="text-[#8a8a85] hover:text-[#ba1a1a] w-9 h-9 -mr-1.5 -mt-1 flex items-center justify-center shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-[#5f5e5e] capitalize mt-0.5">
                        {product.corner} · {product.category}
                      </p>
                      <p className="text-sm font-semibold text-[#111111] tabular-nums mt-2">
                        ${price}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={selectedSizes[product.id] || ''}
                      onChange={(e) => {
                        setSelectedSizes((prev) => ({
                          ...prev,
                          [product.id]: e.target.value as ProductSize,
                        }));
                        setSizePrompts((prev) => ({ ...prev, [product.id]: false }));
                      }}
                      aria-label={`Select size for ${product.name}`}
                      className="min-h-[44px] h-11 px-2.5 bg-white border border-[#e5e5e2] focus:border-[#111111] rounded-[4px] text-xs text-[#111111]"
                    >
                      <option value="">Select Size</option>
                      {availableSizes.map((slot) => (
                        <option key={slot.size} value={slot.size}>
                          {slot.size}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={() => handleMoveToBag(product)}
                      className="flex-1 min-h-[44px] h-11 bg-[#111111] text-white hover:bg-[#2a2a2a] rounded-[4px] text-xs font-semibold uppercase tracking-[0.08em] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Move to Bag</span>
                    </button>
                  </div>

                  {sizePrompts[product.id] && (
                    <p className="text-xs text-[#ba1a1a]">
                      Select a size before moving to your bag.
                    </p>
                  )}
                </div>
              );
            })
          )}
        </div>
      </aside>
    </div>
  );
};
