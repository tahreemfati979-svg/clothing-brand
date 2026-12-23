import React, { useEffect, useMemo, useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, X, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  PRODUCTS,
  TRADITIONAL_CATEGORIES,
  WESTERN_CATEGORIES,
} from '../data/catalog';
import { Product, ProductCategory, WearCorner } from '../types/store';
import { SafeImage } from './SafeImage';

interface NavbarProps {
  onNavigateHome: () => void;
  onSelectCorner: (corner: WearCorner | 'all', category?: ProductCategory | 'all') => void;
  onSelectProduct: (product: Product) => void;
  onNavigateCatalog: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onNavigateHome,
  onSelectCorner,
  onSelectProduct,
  onNavigateCatalog,
}) => {
  const {
    cartCount,
    wishlist,
    setIsCartOpen,
    setIsWishlistOpen,
    isSearchOpen,
    setIsSearchOpen,
    openSizeGuide,
  } = useStore();

  const [bannerVisible, setBannerVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');

  useEffect(() => {
    if (!mobileMenuOpen) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const searchResults = useMemo(() => {
    const q = searchInput.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.corner.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.colors.some((c) => c.name.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [searchInput]);

  const handleMobileSelect = (
    corner: WearCorner | 'all',
    category: ProductCategory | 'all' = 'all'
  ) => {
    onSelectCorner(corner, category);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {bannerVisible && (
        <div className="bg-[#111111] text-[#f9f9f7] min-h-[36px] py-1.5 px-10 flex items-center justify-center relative text-[10px] sm:text-[11px] tracking-[0.06em] sm:tracking-[0.08em] uppercase leading-snug">
          <p className="text-center">
            Free shipping over $250 · Code{' '}
            <span className="text-[#edbf80] font-semibold">ATELIER15</span> for 15% off
          </p>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss announcement"
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-[#c8c6c5] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <header className="sticky top-0 z-40 h-14 sm:h-16 bg-[#f9f9f7]/95 backdrop-blur-sm border-b border-[#e5e5e2]">
        <div className="max-w-[1440px] mx-auto h-full px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden w-10 h-10 sm:w-11 sm:h-11 -ml-2 flex items-center justify-center text-[#111111] hover:bg-[#eeeeec] rounded-[4px] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5 stroke-[1.5]" />
            </button>
            <button
              type="button"
              onClick={onNavigateHome}
              className="font-editorial text-[17px] min-[375px]:text-xl sm:text-2xl tracking-[-0.02em] text-[#111111] whitespace-nowrap shrink-0 cursor-pointer"
            >
              NOIR ÉTOILE
            </button>
          </div>

          {/* Zone 2: Traditional & Western Corner Links (Desktop 1024px+) */}
          <nav
            aria-label="Primary collections"
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13px] font-medium tracking-[0.04em] text-[#444748]"
          >
            <button
              type="button"
              onClick={() => onSelectCorner('traditional')}
              className="relative py-1 text-[#7a5823] font-semibold hover:text-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-[#7a5823] hover:after:w-full after:transition-all after:duration-200"
            >
              Traditional Corner
            </button>
            <button
              type="button"
              onClick={() => onSelectCorner('western')}
              className="relative py-1 text-[#111111] font-semibold hover:text-[#7a5823] transition-colors whitespace-nowrap shrink-0 cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-[#111111] hover:after:w-full after:transition-all after:duration-200"
            >
              Western Corner
            </button>
            <button
              type="button"
              onClick={() => onSelectCorner('traditional', 'Sarees')}
              className="relative py-1 text-[#111111] hover:text-[#7a5823] transition-colors whitespace-nowrap shrink-0 cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-[#111111] hover:after:w-full after:transition-all after:duration-200"
            >
              Sarees
            </button>
            <button
              type="button"
              onClick={() => onSelectCorner('traditional', 'Lehengas')}
              className="relative py-1 text-[#111111] hover:text-[#7a5823] transition-colors whitespace-nowrap shrink-0 cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-[#111111] hover:after:w-full after:transition-all after:duration-200"
            >
              Lehengas
            </button>
            <button
              type="button"
              onClick={onNavigateCatalog}
              className="relative py-1 text-[#111111] hover:text-[#7a5823] transition-colors whitespace-nowrap shrink-0 cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-[#111111] hover:after:w-full after:transition-all after:duration-200"
            >
              All Pieces
            </button>
          </nav>

          {/* Zone 3: Utility Actions */}
          <div className="flex items-center gap-1 sm:gap-2 lg:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              aria-label="Search catalog"
              aria-expanded={isSearchOpen}
              className="min-w-[40px] h-10 px-2 sm:px-2.5 flex items-center justify-center gap-1.5 text-[12px] font-medium tracking-[0.06em] uppercase text-[#111111] hover:bg-[#eeeeec] rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-4 h-4 stroke-[1.5]" />
              <span className="hidden xl:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={() => setIsWishlistOpen(true)}
              aria-label={`Open wishlist (${wishlist.length} items)`}
              className="relative min-w-[40px] h-10 px-2 sm:px-2.5 flex items-center justify-center gap-1 text-[12px] font-medium tracking-[0.06em] uppercase text-[#111111] hover:bg-[#eeeeec] rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Heart className="w-4 h-4 stroke-[1.5]" />
              <span className="hidden xl:inline">Wishlist</span>
              {wishlist.length > 0 && (
                <span className="tabular-nums text-[11px] font-semibold text-[#7a5823]">
                  ({wishlist.length})
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open shopping bag (${cartCount} items)`}
              className="h-10 px-2.5 sm:px-4 flex items-center gap-1.5 sm:gap-2 bg-[#111111] text-white hover:bg-[#2a2a2a] rounded-[4px] text-[11px] sm:text-[12px] font-medium tracking-[0.06em] sm:tracking-[0.08em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 stroke-[1.5] shrink-0" />
              <span className="tabular-nums">
                <span className="hidden min-[380px]:inline">Bag </span>({cartCount})
              </span>
            </button>
          </div>
        </div>

        {/* Live Search Dropdown */}
        {isSearchOpen && (
          <>
            <div
              className="fixed inset-0 top-14 sm:top-16 bg-[#111111]/20 z-40"
              onClick={() => setIsSearchOpen(false)}
            />
            <div className="absolute left-0 right-0 top-full bg-white border-b border-[#e5e5e2] shadow-[0_20px_40px_-15px_rgba(17,17,17,0.12)] z-50 max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain">
              <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-5 sm:py-6">
                <div className="flex items-center gap-3 border-b border-[#111111] pb-3">
                  <Search className="w-4 h-4 text-[#5f5e5e] shrink-0" />
                  <input
                    type="text"
                    autoFocus
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Search sarees, lehengas, maxis, dresses..."
                    className="w-full min-w-0 bg-transparent text-sm sm:text-base text-[#111111] placeholder:text-[#8a8a85] focus:outline-none"
                  />
                  {searchInput && (
                    <button
                      type="button"
                      onClick={() => setSearchInput('')}
                      className="text-xs uppercase tracking-[0.08em] text-[#5f5e5e] hover:text-[#111111] px-2 py-1 shrink-0 cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setIsSearchOpen(false)}
                    aria-label="Close search"
                    className="w-9 h-9 flex items-center justify-center text-[#111111] hover:bg-[#f4f4f2] rounded-full shrink-0 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {searchInput.trim() === '' ? (
                  <div className="pt-4 flex flex-wrap items-center gap-2 text-xs text-[#5f5e5e]">
                    <span className="uppercase tracking-[0.08em] mr-1 w-full sm:w-auto">
                      Popular Searches:
                    </span>
                    {[
                      'Banarasi Saree',
                      'Lehenga',
                      'Anarkali Maxi',
                      'Sharara',
                      'Silk Dress',
                      'Blazer',
                      'Kurta',
                    ].map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setSearchInput(term)}
                        className="min-h-[36px] px-3 py-1.5 border border-[#e5e5e2] rounded-[4px] text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                ) : searchResults.length === 0 ? (
                  <p className="pt-5 text-sm text-[#5f5e5e]">
                    No garments matched &ldquo;{searchInput}&rdquo;. Try searching by category such as Sarees, Lehengas, Maxis, or Dresses.
                  </p>
                ) : (
                  <div className="pt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
                    {searchResults.map((product) => {
                      const activePrice = product.discountPrice ?? product.price;
                      return (
                        <button
                          key={product.id}
                          type="button"
                          onClick={() => {
                            onSelectProduct(product);
                            setIsSearchOpen(false);
                          }}
                          className="flex items-center gap-3.5 p-2.5 border border-[#e5e5e2] hover:border-[#111111] rounded-[4px] text-left transition-colors bg-[#f9f9f7] cursor-pointer"
                        >
                          <SafeImage
                            src={product.images[0]}
                            alt={product.name}
                            className="w-16 aspect-[3/4] object-cover bg-[#f4f4f2] shrink-0 rounded-[2px]"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-[11px] uppercase tracking-[0.08em] text-[#5f5e5e] truncate">
                              {product.corner} · {product.category}
                            </p>
                            <p className="text-sm font-semibold text-[#111111] truncate mt-0.5">
                              {product.name}
                            </p>
                            <p className="text-sm tabular-nums text-[#111111] mt-1">
                              ${activePrice}
                            </p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#5f5e5e] shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </header>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="fixed inset-0 bg-[#111111]/30"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-[88%] max-w-sm bg-white h-[100dvh] border-r border-[#e5e5e2] flex flex-col overflow-y-auto overscroll-contain">
            <div className="flex items-center justify-between px-5 h-14 sm:h-16 border-b border-[#e5e5e2] shrink-0">
              <span className="font-editorial text-xl tracking-[-0.02em]">NOIR ÉTOILE</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 -mr-2 flex items-center justify-center hover:bg-[#f4f4f2] rounded-full cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-6 flex-1">
              <button
                type="button"
                onClick={() => handleMobileSelect('all', 'all')}
                className="w-full min-h-[44px] flex items-center justify-between py-2.5 text-sm font-semibold uppercase tracking-[0.06em] border-b border-[#e5e5e2] cursor-pointer"
              >
                <span>Shop All Women&apos;s Pieces</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Traditional Corner */}
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => handleMobileSelect('traditional', 'all')}
                  className="font-editorial text-xl text-[#111111] flex items-center justify-between w-full min-h-[40px] cursor-pointer"
                >
                  <span>Traditional Corner</span>
                  <span className="text-xs font-sans uppercase tracking-[0.08em] text-[#7a5823] font-semibold">
                    View All
                  </span>
                </button>
                <div className="flex flex-wrap gap-2">
                  {TRADITIONAL_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleMobileSelect('traditional', cat)}
                      className="min-h-[40px] px-3.5 py-2 text-xs font-medium border border-[#e5e5e2] rounded-[4px] text-[#444748] hover:border-[#111111] hover:text-[#111111] cursor-pointer"
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Western Corner */}
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => handleMobileSelect('western', 'all')}
                  className="font-editorial text-xl text-[#111111] flex items-center justify-between w-full min-h-[40px] cursor-pointer"
                >
                  <span>Western Corner</span>
                  <span className="text-xs font-sans uppercase tracking-[0.08em] text-[#7a5823] font-semibold">
                    View All
                  </span>
                </button>
                <div className="flex flex-wrap gap-2">
                  {WESTERN_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleMobileSelect('western', cat)}
                      className="min-h-[40px] px-3.5 py-2 text-xs font-medium border border-[#e5e5e2] rounded-[4px] text-[#444748] hover:border-[#111111] hover:text-[#111111] cursor-pointer"
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#e5e5e2] space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openSizeGuide('tops');
                  }}
                  className="w-full min-h-[44px] py-2.5 px-4 border border-[#111111] rounded-[4px] text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
                >
                  Women&apos;s Size & Fit Guide
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsWishlistOpen(true);
                  }}
                  className="w-full min-h-[44px] py-2.5 px-4 bg-[#f4f4f2] rounded-[4px] text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
                >
                  Wishlist ({wishlist.length})
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
