import React, { useEffect, useState } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import {
  PRODUCTS,
  TRADITIONAL_CATEGORIES,
  WESTERN_CATEGORIES,
} from './data/catalog';
import { CuratedFilter, Product, ProductCategory, WearCorner } from './types/store';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategorySpotlightSection } from './components/GenderSection';
import { CuratedShowcase } from './components/CuratedShowcase';
import { CatalogSection } from './components/CatalogSection';
import { ProductDetailView } from './components/ProductDetailView';
import { CheckoutView } from './components/CheckoutView';
import { ReviewsAndNewsletter } from './components/ReviewsAndNewsletter';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { SizeGuideModal } from './components/SizeGuideModal';
import { Check } from 'lucide-react';

type ActiveRoute =
  | { view: 'home' }
  | { view: 'product'; product: Product }
  | { view: 'checkout' };

const StorefrontContent: React.FC = () => {
  const {
    setFilters,
    resetFilters,
    toastMessage,
    isCartOpen,
    isWishlistOpen,
    isSizeGuideOpen,
    isSearchOpen,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsSizeGuideOpen,
    setIsSearchOpen,
  } = useStore();
  const [route, setRoute] = useState<ActiveRoute>({ view: 'home' });

  // Lock background scroll and support Escape key for global overlays
  useEffect(() => {
    const hasGlobalOverlay = isCartOpen || isWishlistOpen || isSizeGuideOpen;
    if (hasGlobalOverlay) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen, isWishlistOpen, isSizeGuideOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (isSizeGuideOpen) setIsSizeGuideOpen(false);
      else if (isCartOpen) setIsCartOpen(false);
      else if (isWishlistOpen) setIsWishlistOpen(false);
      else if (isSearchOpen) setIsSearchOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isCartOpen,
    isWishlistOpen,
    isSizeGuideOpen,
    isSearchOpen,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsSizeGuideOpen,
    setIsSearchOpen,
  ]);

  // Sync URL hash for seamless back/forward navigation
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash === '#/checkout') {
        setRoute({ view: 'checkout' });
        return;
      }
      if (hash.startsWith('#/product/')) {
        const slug = hash.replace('#/product/', '');
        const found = PRODUCTS.find((p) => p.slug === slug);
        if (found) {
          setRoute({ view: 'product', product: found });
          return;
        }
      }
      setRoute({ view: 'home' });
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const navigateHome = () => {
    window.location.hash = '#/';
    setRoute({ view: 'home' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateProduct = (product: Product) => {
    window.location.hash = `#/product/${product.slug}`;
    setRoute({ view: 'product', product });
  };

  const navigateCheckout = () => {
    window.location.hash = '#/checkout';
    setRoute({ view: 'checkout' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToCatalog = () => {
    window.setTimeout(() => {
      const el = document.getElementById('catalog-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const handleSelectCorner = (
    corner: WearCorner | 'all',
    category: ProductCategory | 'all' = 'all'
  ) => {
    const allowed =
      corner === 'traditional'
        ? TRADITIONAL_CATEGORIES
        : corner === 'western'
        ? WESTERN_CATEGORIES
        : null;
    const validCategory =
      category !== 'all' && allowed && !allowed.includes(category) ? 'all' : category;

    setFilters((prev) => ({
      ...prev,
      gender: 'women',
      corner,
      category: validCategory,
      size: 'all',
      curated: 'all',
    }));
    if (route.view !== 'home') {
      window.location.hash = '#/';
      setRoute({ view: 'home' });
    }
    scrollToCatalog();
  };

  const handleNavigateCatalog = () => {
    resetFilters();
    if (route.view !== 'home') {
      window.location.hash = '#/';
      setRoute({ view: 'home' });
    }
    scrollToCatalog();
  };

  const handleViewCuratedInCatalog = (curated: CuratedFilter) => {
    setFilters((prev) => ({
      ...prev,
      gender: 'women',
      corner: 'all',
      category: 'all',
      curated,
    }));
    if (route.view !== 'home') {
      window.location.hash = '#/';
      setRoute({ view: 'home' });
    }
    scrollToCatalog();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f9f9f7] text-[#111111]">
      <Navbar
        onNavigateHome={navigateHome}
        onSelectCorner={handleSelectCorner}
        onSelectProduct={navigateProduct}
        onNavigateCatalog={handleNavigateCatalog}
      />

      <main className="flex-1 min-w-0">
        {route.view === 'home' && (
          <>
            <Hero
              onExploreAll={handleNavigateCatalog}
              onExploreNewArrivals={() => handleViewCuratedInCatalog('new-arrivals')}
            />
            <CategorySpotlightSection
              onSelectCorner={(corner, cat) => handleSelectCorner(corner, cat)}
            />
            <CuratedShowcase
              onSelectProduct={navigateProduct}
              onViewCollectionInCatalog={handleViewCuratedInCatalog}
            />
            <CatalogSection onSelectProduct={navigateProduct} />
            <ReviewsAndNewsletter />
          </>
        )}

        {route.view === 'product' && (
          <ProductDetailView
            product={route.product}
            onBack={navigateHome}
            onSelectProduct={navigateProduct}
          />
        )}

        {route.view === 'checkout' && (
          <CheckoutView onBackToStore={navigateHome} />
        )}
      </main>

      <Footer
        onSelectCorner={(corner, cat) => handleSelectCorner(corner, cat)}
        onNavigateCatalog={handleNavigateCatalog}
      />

      {/* Global Drawers & Modals */}
      <CartDrawer onCheckout={navigateCheckout} />
      <WishlistDrawer onSelectProduct={navigateProduct} />
      <SizeGuideModal />

      {/* Subtle Toast Confirmation */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:bottom-6 sm:right-6 sm:max-w-sm z-50 bg-[#111111] text-white px-4 py-3 rounded-[4px] border border-[#2a2a2a] flex items-center gap-2.5 text-xs font-medium tracking-[0.04em] shadow-lg"
        >
          <Check className="w-4 h-4 text-[#edbf80] shrink-0" />
          <span className="min-w-0 break-words">{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <StorefrontContent />
    </StoreProvider>
  );
}
