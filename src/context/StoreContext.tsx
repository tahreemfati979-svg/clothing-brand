import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/catalog';
import {
  CartItem,
  CatalogFilters,
  ColorOption,
  OrderDetails,
  Product,
  ProductSize,
} from '../types/store';

interface StoreContextValue {
  cart: CartItem[];
  wishlist: Product[];
  orders: OrderDetails[];
  promoCode: string;
  promoError: string;
  subtotal: number;
  discountAmount: number;
  freeShippingThreshold: number;
  shippingCost: number;
  taxAmount: number;
  total: number;
  cartCount: number;
  isCartOpen: boolean;
  isWishlistOpen: boolean;
  isSizeGuideOpen: boolean;
  sizeGuideInitialTab: 'tops' | 'bottoms';
  isSearchOpen: boolean;
  toastMessage: string | null;
  filters: CatalogFilters;
  setFilters: React.Dispatch<React.SetStateAction<CatalogFilters>>;
  resetFilters: () => void;
  setIsCartOpen: (open: boolean) => void;
  setIsWishlistOpen: (open: boolean) => void;
  openSizeGuide: (tab?: 'tops' | 'bottoms') => void;
  setIsSizeGuideOpen: (open: boolean) => void;
  setIsSearchOpen: (open: boolean) => void;
  addToCart: (product: Product, size: ProductSize, color: ColorOption, quantity?: number) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;
  applyPromoCode: (code: string) => boolean;
  removePromoCode: () => void;
  placeOrder: (
    details: Omit<OrderDetails, 'orderId' | 'placedAt' | 'items' | 'subtotal' | 'discount' | 'shippingCost' | 'tax' | 'total' | 'estimatedDelivery'>
  ) => OrderDetails;
  showToast: (msg: string) => void;
}

const DEFAULT_FILTERS: CatalogFilters = {
  gender: 'women',
  corner: 'all',
  category: 'all',
  size: 'all',
  color: 'all',
  priceRange: 'all',
  curated: 'all',
  searchQuery: '',
  sortBy: 'featured',
};

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const STORAGE_KEYS = {
  cart: 'noir_etoile_cart_v1',
  wishlist: 'noir_etoile_wishlist_v1',
  orders: 'noir_etoile_orders_v1',
  promo: 'noir_etoile_promo_v1',
};

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.cart);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(
        (item): item is CartItem =>
          Boolean(
            item &&
              typeof item.id === 'string' &&
              item.product &&
              typeof item.product.price === 'number' &&
              item.selectedSize &&
              item.selectedColor &&
              typeof item.quantity === 'number' &&
              item.quantity > 0
          )
      );
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.wishlist);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<OrderDetails[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.orders);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [promoCode, setPromoCode] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.promo) || '';
    } catch {
      return '';
    }
  });

  const [promoError, setPromoError] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [sizeGuideInitialTab, setSizeGuideInitialTab] = useState<'tops' | 'bottoms'>('tops');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [filters, setFilters] = useState<CatalogFilters>(DEFAULT_FILTERS);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
    } catch {
      // ignore
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.promo, promoCode);
    } catch {
      // ignore
    }
  }, [promoCode]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const wishlist = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  const subtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const unitPrice = item.product.discountPrice ?? item.product.price;
        return sum + unitPrice * item.quantity;
      }, 0),
    [cart]
  );

  const discountAmount = useMemo(() => {
    if (promoCode === 'ATELIER15') {
      return Math.round(subtotal * 0.15 * 100) / 100;
    }
    if (promoCode === 'WELCOME10') {
      return Math.round(subtotal * 0.1 * 100) / 100;
    }
    return 0;
  }, [promoCode, subtotal]);

  const freeShippingThreshold = 250;
  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const shippingCost = cart.length === 0 ? 0 : discountedSubtotal >= freeShippingThreshold ? 0 : 18;
  const taxAmount = Math.round(discountedSubtotal * 0.08 * 100) / 100;
  const total = Math.round((discountedSubtotal + shippingCost + taxAmount) * 100) / 100;
  const cartCount = useMemo(() => cart.reduce((sum, i) => sum + i.quantity, 0), [cart]);

  const addToCart = (
    product: Product,
    size: ProductSize,
    color: ColorOption,
    quantity = 1
  ) => {
    const itemId = `${product.id}__${size}__${color.name}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.id === itemId);
      if (existing) {
        return prev.map((i) =>
          i.id === itemId ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...prev,
        {
          id: itemId,
          product,
          selectedSize: size,
          selectedColor: color,
          quantity,
        },
      ];
    });
    showToast(`Added ${product.name} (${size}) to Bag`);
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((i) => i.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    const clamped = Math.min(99, Math.floor(quantity));
    setCart((prev) =>
      prev.map((i) => (i.id === itemId ? { ...i, quantity: clamped } : i))
    );
  };

  const clearCart = () => {
    setCart([]);
    setPromoCode('');
  };

  const toggleWishlist = (product: Product) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(product.id);
      const next = exists ? prev.filter((id) => id !== product.id) : [...prev, product.id];
      showToast(
        exists
          ? `Removed ${product.name} from Wishlist`
          : `Saved ${product.name} to Wishlist`
      );
      return next;
    });
  };

  const isWishlisted = (productId: string) => wishlistIds.includes(productId);

  const applyPromoCode = (code: string) => {
    const normalized = code.trim().toUpperCase();
    if (!normalized) {
      setPromoError('Enter a promotional code.');
      return false;
    }
    if (normalized === 'ATELIER15' || normalized === 'WELCOME10') {
      setPromoCode(normalized);
      setPromoError('');
      showToast(`Code ${normalized} applied`);
      return true;
    }
    setPromoError('Invalid code. Try ATELIER15 for 15% off.');
    return false;
  };

  const removePromoCode = () => {
    setPromoCode('');
    setPromoError('');
  };

  const openSizeGuide = (tab: 'tops' | 'bottoms' = 'tops') => {
    setSizeGuideInitialTab(tab);
    setIsSizeGuideOpen(true);
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const placeOrder = (
    details: Omit<
      OrderDetails,
      | 'orderId'
      | 'placedAt'
      | 'items'
      | 'subtotal'
      | 'discount'
      | 'shippingCost'
      | 'tax'
      | 'total'
      | 'estimatedDelivery'
    >
  ): OrderDetails => {
    const expressFee = details.shippingMethod === 'express' ? 28 : 0;
    const finalShipping =
      details.shippingMethod === 'express' ? expressFee : shippingCost;
    const finalTotal =
      Math.round((discountedSubtotal + finalShipping + taxAmount) * 100) / 100;

    const order: OrderDetails = {
      ...details,
      orderId: `NE-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      placedAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      items: [...cart],
      subtotal,
      discount: discountAmount,
      shippingCost: finalShipping,
      tax: taxAmount,
      total: finalTotal,
      estimatedDelivery:
        details.shippingMethod === 'express'
          ? '2–3 business days via Atelier Courier'
          : '4–6 business days via Carbon-Neutral Ground',
    };

    setOrders((prev) => [order, ...prev]);
    clearCart();
    return order;
  };

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        orders,
        promoCode,
        promoError,
        subtotal,
        discountAmount,
        freeShippingThreshold,
        shippingCost,
        taxAmount,
        total,
        cartCount,
        isCartOpen,
        isWishlistOpen,
        isSizeGuideOpen,
        sizeGuideInitialTab,
        isSearchOpen,
        toastMessage,
        filters,
        setFilters,
        resetFilters,
        setIsCartOpen,
        setIsWishlistOpen,
        openSizeGuide,
        setIsSizeGuideOpen,
        setIsSearchOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isWishlisted,
        applyPromoCode,
        removePromoCode,
        placeOrder,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
};
