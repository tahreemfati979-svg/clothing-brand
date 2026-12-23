import React, { useEffect, useMemo, useState } from 'react';
import { SlidersHorizontal, RotateCcw, Ruler, Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  ADULT_SIZES,
  PRODUCTS,
  TRADITIONAL_CATEGORIES,
  WESTERN_CATEGORIES,
  WOMEN_CATEGORIES,
} from '../data/catalog';
import {
  CuratedFilter,
  PriceRangeFilter,
  Product,
  ProductSize,
  SortOption,
  WearCorner,
} from '../types/store';
import { ProductCard } from './ProductCard';

interface CatalogSectionProps {
  onSelectProduct: (product: Product) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({ onSelectProduct }) => {
  const { filters, setFilters, resetFilters, openSizeGuide } = useStore();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    if (!mobileFiltersOpen) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileFiltersOpen]);

  useEffect(() => {
    if (!mobileFiltersOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileFiltersOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileFiltersOpen]);

  const visibleCategories = useMemo(() => {
    if (filters.corner === 'traditional') return TRADITIONAL_CATEGORIES;
    if (filters.corner === 'western') return WESTERN_CATEGORIES;
    return WOMEN_CATEGORIES;
  }, [filters.corner]);

  const availableColors = useMemo(() => {
    const cornerProducts =
      filters.corner === 'all'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.corner === filters.corner);
    return Array.from(
      new Map(
        cornerProducts.flatMap((p) => p.colors.map((c) => [c.name, c] as const))
      ).values()
    );
  }, [filters.corner]);

  const filteredProducts = useMemo(() => {
    const query = filters.searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (filters.corner !== 'all' && product.corner !== filters.corner) return false;
      if (filters.category !== 'all' && product.category !== filters.category) return false;

      if (filters.size !== 'all') {
        const hasAvailableSize = product.sizes.some(
          (s) => s.size === filters.size && s.inStock
        );
        if (!hasAvailableSize) return false;
      }

      if (filters.color !== 'all') {
        const hasColor = product.colors.some((c) => c.name === filters.color);
        if (!hasColor) return false;
      }

      const activePrice = product.discountPrice ?? product.price;
      if (filters.priceRange === 'under-150' && activePrice >= 150) return false;
      if (filters.priceRange === '150-300' && (activePrice < 150 || activePrice > 300))
        return false;
      if (filters.priceRange === 'over-300' && activePrice <= 300) return false;

      if (filters.curated === 'new-arrivals' && !product.isNewArrival) return false;
      if (filters.curated === 'best-sellers' && !product.isBestSeller) return false;
      if (filters.curated === 'trending' && !product.isTrending) return false;
      if (filters.curated === 'offers' && typeof product.discountPrice !== 'number')
        return false;

      if (query) {
        const matches =
          product.name.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query) ||
          product.corner.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query) ||
          product.fabric.toLowerCase().includes(query) ||
          product.colors.some((c) => c.name.toLowerCase().includes(query));
        if (!matches) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      const priceA = a.discountPrice ?? a.price;
      const priceB = b.discountPrice ?? b.price;
      switch (filters.sortBy) {
        case 'price-asc':
          return priceA - priceB;
        case 'price-desc':
          return priceB - priceA;
        case 'newest':
          return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
        case 'bestsellers':
          return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0) || b.reviewCount - a.reviewCount;
        default:
          return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
      }
    });
  }, [filters]);

  const activeFilterCount =
    (filters.corner !== 'all' ? 1 : 0) +
    (filters.category !== 'all' ? 1 : 0) +
    (filters.size !== 'all' ? 1 : 0) +
    (filters.color !== 'all' ? 1 : 0) +
    (filters.priceRange !== 'all' ? 1 : 0) +
    (filters.curated !== 'all' ? 1 : 0) +
    (filters.searchQuery.trim() ? 1 : 0);

  const handleCornerChange = (corner: WearCorner | 'all') => {
    setFilters((prev) => {
      const allowed =
        corner === 'traditional'
          ? TRADITIONAL_CATEGORIES
          : corner === 'western'
          ? WESTERN_CATEGORIES
          : WOMEN_CATEGORIES;
      const cornerProducts =
        corner === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.corner === corner);
      const colorStillAvailable =
        prev.color === 'all' ||
        cornerProducts.some((p) => p.colors.some((c) => c.name === prev.color));
      return {
        ...prev,
        corner,
        category:
          prev.category !== 'all' && !allowed.includes(prev.category)
            ? 'all'
            : prev.category,
        color: colorStillAvailable ? prev.color : 'all',
      };
    });
  };

  const traditionalCount = PRODUCTS.filter((p) => p.corner === 'traditional').length;
  const westernCount = PRODUCTS.filter((p) => p.corner === 'western').length;

  const renderFilterSidebarContent = () => (
    <div className="space-y-6 sm:space-y-7">
      {/* Search inside Catalog */}
      <div>
        <label
          htmlFor="catalog-search"
          className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5f5e5e] mb-2.5"
        >
          Search Archive
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-[#5f5e5e] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            id="catalog-search"
            type="text"
            value={filters.searchQuery}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, searchQuery: e.target.value }))
            }
            placeholder="Saree, lehenga, silk, blazer..."
            className="w-full h-11 pl-9 pr-9 bg-white border border-[#e5e5e2] focus:border-[#111111] rounded-[4px] text-sm text-[#111111] placeholder:text-[#8a8a85] focus:outline-none"
          />
          {filters.searchQuery && (
            <button
              type="button"
              onClick={() => setFilters((prev) => ({ ...prev, searchQuery: '' }))}
              aria-label="Clear search query"
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-[#5f5e5e] hover:text-[#111111] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Wear Corner inside Drawer/Sidebar */}
      <div className="pt-5 border-t border-[#e5e5e2]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5f5e5e] mb-3">
          Wear Corner
        </p>
        <div className="grid grid-cols-1 gap-1.5">
          {(
            [
              { id: 'all', label: `All Corners (${PRODUCTS.length})` },
              { id: 'traditional', label: `Traditional Corner (${traditionalCount})` },
              { id: 'western', label: `Western Corner (${westernCount})` },
            ] as { id: WearCorner | 'all'; label: string }[]
          ).map((item) => {
            const active = filters.corner === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleCornerChange(item.id)}
                className={`w-full min-h-[40px] flex items-center justify-between px-3 py-2 text-xs rounded-[4px] border transition-colors cursor-pointer ${
                  active
                    ? item.id === 'traditional'
                      ? 'bg-[#7a5823] text-white border-[#7a5823]'
                      : 'bg-[#111111] text-white border-[#111111]'
                    : 'bg-transparent text-[#111111] border-[#e5e5e2] hover:border-[#111111]'
                }`}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Collection Edit */}
      <div className="pt-5 border-t border-[#e5e5e2]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5f5e5e] mb-3">
          Collection Edit
        </p>
        <div className="space-y-1.5">
          {(
            [
              { id: 'all', label: 'All Pieces' },
              { id: 'new-arrivals', label: 'New Arrivals' },
              { id: 'best-sellers', label: 'Best Sellers' },
              { id: 'trending', label: 'Trending Now' },
              { id: 'offers', label: 'Special Offers' },
            ] as { id: CuratedFilter; label: string }[]
          ).map((item) => {
            const active = filters.curated === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, curated: item.id }))}
                className={`w-full min-h-[40px] flex items-center justify-between px-3 py-2 text-xs rounded-[4px] border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#111111] text-white border-[#111111]'
                    : 'bg-transparent text-[#111111] border-[#e5e5e2] hover:border-[#111111]'
                }`}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Size Filter */}
      <div className="pt-5 border-t border-[#e5e5e2]">
        <div className="flex items-center justify-between mb-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5f5e5e]">
            Size
          </p>
          <button
            type="button"
            onClick={() => openSizeGuide('tops')}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#7a5823] hover:text-[#111111] underline underline-offset-2 py-1 cursor-pointer"
          >
            <Ruler className="w-3 h-3" />
            <span>Size Guide</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setFilters((prev) => ({ ...prev, size: 'all' }))}
            className={`min-h-[38px] px-3 py-1.5 text-xs rounded-[4px] border transition-colors cursor-pointer ${
              filters.size === 'all'
                ? 'bg-[#111111] text-white border-[#111111]'
                : 'border-[#e5e5e2] text-[#111111] hover:border-[#111111]'
            }`}
          >
            All
          </button>
          {ADULT_SIZES.map((sz: ProductSize) => {
            const active = filters.size === sz;
            return (
              <button
                key={sz}
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, size: sz }))}
                className={`min-h-[38px] min-w-[44px] px-2.5 py-1.5 text-xs rounded-[4px] border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#111111] text-white border-[#111111]'
                    : 'border-[#e5e5e2] text-[#111111] hover:border-[#111111]'
                }`}
              >
                {sz}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div className="pt-5 border-t border-[#e5e5e2]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5f5e5e] mb-3">
          Price Range
        </p>
        <div className="space-y-1.5">
          {(
            [
              { id: 'all', label: 'All Prices' },
              { id: 'under-150', label: 'Under $150' },
              { id: '150-300', label: '$150 – $300' },
              { id: 'over-300', label: '$300 & Above' },
            ] as { id: PriceRangeFilter; label: string }[]
          ).map((range) => {
            const active = filters.priceRange === range.id;
            return (
              <button
                key={range.id}
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, priceRange: range.id }))}
                className={`w-full min-h-[40px] text-left px-3 py-2 text-xs rounded-[4px] border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#111111] text-white border-[#111111]'
                    : 'border-[#e5e5e2] text-[#111111] hover:border-[#111111]'
                }`}
              >
                {range.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Color Filter */}
      <div className="pt-5 border-t border-[#e5e5e2]">
        <div className="flex items-center justify-between mb-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5f5e5e]">
            Color Palette
          </p>
          {filters.color !== 'all' && (
            <button
              type="button"
              onClick={() => setFilters((prev) => ({ ...prev, color: 'all' }))}
              className="text-[11px] text-[#7a5823] hover:text-[#111111] underline cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {availableColors.map((color) => {
            const active = filters.color === color.name;
            return (
              <button
                key={color.name}
                type="button"
                onClick={() =>
                  setFilters((prev) => ({
                    ...prev,
                    color: active ? 'all' : color.name,
                  }))
                }
                title={color.name}
                className={`min-h-[36px] inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[4px] border text-[11px] transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#111111] text-white border-[#111111]'
                    : 'bg-white text-[#111111] border-[#e5e5e2] hover:border-[#111111]'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full border border-black/15 shrink-0"
                  style={{ backgroundColor: color.hex }}
                />
                <span>{color.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetFilters}
          className="w-full min-h-[44px] h-11 border border-[#111111] rounded-[4px] text-xs font-semibold uppercase tracking-[0.08em] inline-flex items-center justify-center gap-2 hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset All Filters</span>
        </button>
      )}
    </div>
  );

  return (
    <section id="catalog-section" className="py-10 sm:py-12 md:py-16 border-b border-[#e5e5e2]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Heading + Traditional / Western Corner Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-[#e5e5e2]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#7a5823] font-semibold">
              {filters.corner === 'traditional'
                ? 'Pakistani & Indian Heritage'
                : filters.corner === 'western'
                ? 'Contemporary Atelier Tailoring'
                : 'Complete Women’s Wardrobe'}
            </p>
            <h2 className="font-editorial text-[24px] sm:text-[28px] md:text-[36px] leading-[1.2] text-[#111111] mt-1">
              {filters.corner === 'traditional'
                ? 'Traditional Wear Corner'
                : filters.corner === 'western'
                ? 'Western Wear Corner'
                : 'Traditional & Western Catalog'}
            </h2>
          </div>

          {/* Dedicated Corner Switcher Tabs */}
          <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-2 pb-1 sm:pb-0 max-w-full">
            {(
              [
                { id: 'all', label: `All (${PRODUCTS.length})` },
                { id: 'traditional', label: `Traditional Corner (${traditionalCount})` },
                { id: 'western', label: `Western Corner (${westernCount})` },
              ] as { id: WearCorner | 'all'; label: string }[]
            ).map((tab) => {
              const active = filters.corner === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleCornerChange(tab.id)}
                  className={`min-h-[42px] px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] rounded-[4px] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? tab.id === 'traditional'
                        ? 'bg-[#7a5823] text-white border-[#7a5823]'
                        : 'bg-[#111111] text-white border-[#111111]'
                      : 'bg-white text-[#111111] border-[#e5e5e2] hover:border-[#111111]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Adaptive Category Filter Strip */}
        <div className="py-3.5 sm:py-4 border-b border-[#e5e5e2] flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setFilters((prev) => ({ ...prev, category: 'all' }))}
            className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-[4px] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filters.category === 'all'
                ? 'bg-[#111111] text-white border-[#111111]'
                : 'bg-white text-[#444748] border-[#e5e5e2] hover:border-[#111111] hover:text-[#111111]'
            }`}
          >
            All Categories
          </button>
          {visibleCategories.map((cat) => {
            const active = filters.category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, category: cat }))}
                className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-[4px] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#111111] text-white border-[#111111]'
                    : 'bg-white text-[#444748] border-[#e5e5e2] hover:border-[#111111] hover:text-[#111111]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Results Count + Mobile Filter Button + Sort */}
        <div className="py-4 sm:py-5 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden min-h-[42px] h-10 px-4 border border-[#111111] rounded-[4px] text-xs font-semibold uppercase tracking-[0.08em] inline-flex items-center gap-2 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}</span>
            </button>
            <p className="text-xs text-[#5f5e5e] tabular-nums">
              Showing <span className="font-semibold text-[#111111]">{filteredProducts.length}</span>{' '}
              {filteredProducts.length === 1 ? 'garment' : 'garments'}
            </p>
          </div>

          <div className="flex items-center gap-2.5 ml-auto">
            <label htmlFor="sort-select" className="text-[11px] sm:text-xs uppercase tracking-[0.08em] text-[#5f5e5e] whitespace-nowrap">
              Sort
            </label>
            <select
              id="sort-select"
              value={filters.sortBy}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  sortBy: e.target.value as SortOption,
                }))
              }
              className="min-h-[42px] h-10 px-3 bg-white border border-[#e5e5e2] focus:border-[#111111] rounded-[4px] text-xs font-medium text-[#111111] focus:outline-none cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="newest">New Arrivals</option>
              <option value="bestsellers">Best Sellers</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Active Filter Summary Controls */}
        {activeFilterCount > 0 && (
          <div className="pb-5 flex flex-wrap items-center gap-2">
            {filters.corner !== 'all' && (
              <button
                type="button"
                onClick={() => handleCornerChange('all')}
                className="min-h-[34px] px-2.5 py-1 bg-white border border-[#e5e5e2] hover:border-[#111111] rounded-[4px] text-[11px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span className="capitalize">{filters.corner} Corner</span>
                <X className="w-3 h-3" />
              </button>
            )}
            {filters.category !== 'all' && (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, category: 'all' }))}
                className="min-h-[34px] px-2.5 py-1 bg-white border border-[#e5e5e2] hover:border-[#111111] rounded-[4px] text-[11px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>{filters.category}</span>
                <X className="w-3 h-3" />
              </button>
            )}
            {filters.size !== 'all' && (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, size: 'all' }))}
                className="min-h-[34px] px-2.5 py-1 bg-white border border-[#e5e5e2] hover:border-[#111111] rounded-[4px] text-[11px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Size {filters.size}</span>
                <X className="w-3 h-3" />
              </button>
            )}
            {filters.color !== 'all' && (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, color: 'all' }))}
                className="min-h-[34px] px-2.5 py-1 bg-white border border-[#e5e5e2] hover:border-[#111111] rounded-[4px] text-[11px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>{filters.color}</span>
                <X className="w-3 h-3" />
              </button>
            )}
            {filters.priceRange !== 'all' && (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, priceRange: 'all' }))}
                className="min-h-[34px] px-2.5 py-1 bg-white border border-[#e5e5e2] hover:border-[#111111] rounded-[4px] text-[11px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>{filters.priceRange}</span>
                <X className="w-3 h-3" />
              </button>
            )}
            {filters.curated !== 'all' && (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, curated: 'all' }))}
                className="min-h-[34px] px-2.5 py-1 bg-white border border-[#e5e5e2] hover:border-[#111111] rounded-[4px] text-[11px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span className="capitalize">{filters.curated.replace('-', ' ')}</span>
                <X className="w-3 h-3" />
              </button>
            )}
            {filters.searchQuery.trim() && (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, searchQuery: '' }))}
                className="min-h-[34px] px-2.5 py-1 bg-white border border-[#e5e5e2] hover:border-[#111111] rounded-[4px] text-[11px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>&ldquo;{filters.searchQuery}&rdquo;</span>
                <X className="w-3 h-3" />
              </button>
            )}
            <button
              type="button"
              onClick={resetFilters}
              className="min-h-[34px] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#7a5823] hover:text-[#111111] underline cursor-pointer"
            >
              Clear All
            </button>
          </div>
        )}

        {/* Main Sidebar + Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className="hidden lg:block lg:col-span-3 border border-[#e5e5e2] bg-white rounded-[4px] p-5 sticky top-24">
            {renderFilterSidebarContent()}
          </aside>

          <div className="lg:col-span-9 min-w-0">
            {filteredProducts.length === 0 ? (
              <div className="border border-[#e5e5e2] bg-white rounded-[4px] p-8 sm:p-12 text-center">
                <p className="font-editorial text-xl sm:text-2xl text-[#111111]">
                  No garments match your current selection
                </p>
                <p className="text-xs sm:text-sm text-[#5f5e5e] mt-2 max-w-md mx-auto">
                  Adjust your size, corner, category, or color criteria to explore the full collection.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 min-h-[44px] h-11 px-6 bg-[#111111] text-white rounded-[4px] text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 gap-3.5 sm:gap-6 md:gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelectProduct={onSelectProduct}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Filter Wardrobe"
        >
          <div
            className="fixed inset-0 bg-[#111111]/30"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative w-full max-w-sm bg-white h-[100dvh] border-l border-[#e5e5e2] flex flex-col">
            <div className="h-14 sm:h-16 px-5 border-b border-[#e5e5e2] flex items-center justify-between shrink-0">
              <span className="text-xs font-semibold uppercase tracking-[0.1em]">
                Filter Wardrobe
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="w-10 h-10 -mr-2 flex items-center justify-center hover:bg-[#f4f4f2] rounded-full cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto overscroll-contain flex-1">
              {renderFilterSidebarContent()}
            </div>
            <div className="p-4 sm:p-5 border-t border-[#e5e5e2] bg-white shrink-0">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full min-h-[44px] h-12 bg-[#111111] text-white rounded-[4px] text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
              >
                Show {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'Result' : 'Results'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
