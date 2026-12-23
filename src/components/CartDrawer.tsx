import React, { useState } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SafeImage } from './SafeImage';

interface CartDrawerProps {
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onCheckout }) => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    subtotal,
    discountAmount,
    freeShippingThreshold,
    shippingCost,
    taxAmount,
    total,
    promoCode,
    promoError,
    applyPromoCode,
    removePromoCode,
  } = useStore();

  const [codeInput, setCodeInput] = useState('');

  if (!isCartOpen) return null;

  const remainingForFreeShipping = Math.max(
    0,
    freeShippingThreshold - Math.max(0, subtotal - discountAmount)
  );

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (applyPromoCode(codeInput)) {
      setCodeInput('');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        className="fixed inset-0 bg-[#111111]/25"
        onClick={() => setIsCartOpen(false)}
      />

      <aside className="relative w-full max-w-md bg-white h-[100dvh] border-l border-[#e5e5e2] flex flex-col">
        {/* Header */}
        <div className="h-14 sm:h-16 px-5 sm:px-6 border-b border-[#e5e5e2] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
            <h2 className="font-editorial text-xl text-[#111111]">Shopping Bag</h2>
            <span className="text-xs text-[#5f5e5e] tabular-nums">
              ({cart.reduce((s, i) => s + i.quantity, 0)})
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close shopping bag"
            className="w-10 h-10 -mr-2 flex items-center justify-center hover:bg-[#f4f4f2] rounded-full cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Notice */}
        {cart.length > 0 && (
          <div className="px-6 py-3 bg-[#f9f9f7] border-b border-[#e5e5e2] text-xs text-[#444748]">
            {remainingForFreeShipping === 0 ? (
              <span className="text-[#3e4a3e] font-medium">
                Your order qualifies for complimentary carbon-neutral shipping.
              </span>
            ) : (
              <span className="tabular-nums">
                Add <strong className="text-[#111111]">${remainingForFreeShipping.toFixed(0)}</strong> more for complimentary shipping.
              </span>
            )}
          </div>
        )}

        {/* Item List */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-6 py-5 divide-y divide-[#e5e5e2]">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-8 h-8 stroke-[1.25] text-[#8a8a85] mb-3" />
              <p className="font-editorial text-2xl text-[#111111]">
                Your bag is empty
              </p>
              <p className="text-sm text-[#5f5e5e] mt-2 max-w-xs">
                Explore tailored outerwear, silk shirting, and heritage essentials across our corners.
              </p>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="mt-6 min-h-[44px] h-11 px-6 bg-[#111111] text-white rounded-[4px] text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const unitPrice = item.product.discountPrice ?? item.product.price;
              return (
                <div key={item.id} className="py-4 sm:py-5 first:pt-0 flex gap-3.5 sm:gap-4">
                  <SafeImage
                    src={item.selectedColor.image || item.product.images[0]}
                    alt={item.product.name}
                    className="w-20 aspect-[3/4] object-cover bg-[#f4f4f2] border border-[#e5e5e2] rounded-[4px] shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-[#111111] leading-snug">
                          {item.product.name}
                        </p>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.product.name}`}
                          className="text-[#8a8a85] hover:text-[#ba1a1a] w-9 h-9 -mr-1.5 -mt-1 flex items-center justify-center shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-[#5f5e5e] mt-1">
                        {item.selectedColor.name} · Size {item.selectedSize}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#e5e5e2] rounded-[4px]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="w-9 h-9 sm:w-8 sm:h-8 flex items-center justify-center text-[#111111] hover:bg-[#f4f4f2] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="w-9 h-9 sm:w-8 sm:h-8 flex items-center justify-center text-[#111111] hover:bg-[#f4f4f2] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="text-sm font-semibold text-[#111111] tabular-nums">
                        ${(unitPrice * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer / Totals */}
        {cart.length > 0 && (
          <div className="p-5 sm:p-6 border-t border-[#e5e5e2] bg-[#f9f9f7] space-y-4 shrink-0">
            {/* Promo Code */}
            {promoCode ? (
              <div className="flex items-center justify-between px-3 py-2 bg-white border border-[#e5e5e2] rounded-[4px] text-xs">
                <span className="text-[#3e4a3e] font-medium">
                  Code <strong>{promoCode}</strong> applied
                </span>
                <button
                  type="button"
                  onClick={removePromoCode}
                  className="text-[#5f5e5e] hover:text-[#111111] underline cursor-pointer"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handlePromoSubmit} className="flex gap-2">
                <input
                  type="text"
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value)}
                  placeholder="Promo code (e.g. ATELIER15)"
                  className="min-w-0 flex-1 h-11 px-3 bg-white border border-[#e5e5e2] focus:border-[#111111] rounded-[4px] text-xs focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-11 px-4 border border-[#111111] text-xs font-semibold uppercase tracking-[0.06em] rounded-[4px] hover:bg-[#111111] hover:text-white transition-colors shrink-0 cursor-pointer"
                >
                  Apply
                </button>
              </form>
            )}
            {promoError && <p className="text-xs text-[#ba1a1a]">{promoError}</p>}

            <div className="space-y-1.5 text-xs text-[#444748] tabular-nums">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-[#111111] font-medium">${subtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#7a5823]">
                  <span>Discount ({promoCode})</span>
                  <span>−${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-[#111111] font-medium">
                  {shippingCost === 0 ? 'Complimentary' : `$${shippingCost.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Tax</span>
                <span className="text-[#111111] font-medium">${taxAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between pt-2.5 border-t border-[#e5e5e2] text-sm font-semibold text-[#111111]">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsCartOpen(false);
                onCheckout();
              }}
              className="w-full h-12 bg-[#111111] text-white hover:bg-[#2a2a2a] rounded-[4px] text-xs font-semibold uppercase tracking-[0.08em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
