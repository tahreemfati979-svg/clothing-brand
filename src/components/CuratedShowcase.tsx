import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { IMAGES, PRODUCTS } from '../data/catalog';
import { CuratedFilter, Product } from '../types/store';
import { ProductCard } from './ProductCard';
import { SafeImage } from './SafeImage';

interface CuratedShowcaseProps {
  onSelectProduct: (product: Product) => void;
  onViewCollectionInCatalog: (curated: CuratedFilter) => void;
}

type ShowcaseTab = 'new-arrivals' | 'best-sellers' | 'trending' | 'featured' | 'offers';

const TABS: { id: ShowcaseTab; label: string; description: string }[] = [
  {
    id: 'new-arrivals',
    label: 'New Arrivals',
    description: 'First release pieces from the Autumn / Winter Atelier.',
  },
  {
    id: 'best-sellers',
    label: 'Best Sellers',
    description: 'Signature silhouettes most requested by our private clients.',
  },
  {
    id: 'trending',
    label: 'Trending Collections',
    description: 'Contemporary tailoring, heritage handlooms, and mineral fleece.',
  },
  {
    id: 'featured',
    label: 'Featured Products',
    description: 'Curated editorial highlights crafted in limited studio runs.',
  },
  {
    id: 'offers',
    label: 'Special Offers',
    description: 'Archive seasonal reductions across outerwear and knitwear.',
  },
];

export const CuratedShowcase: React.FC<CuratedShowcaseProps> = ({
  onSelectProduct,
  onViewCollectionInCatalog,
}) => {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('new-arrivals');

  const items = useMemo(() => {
    switch (activeTab) {
      case 'new-arrivals':
        return PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);
      case 'best-sellers':
        return PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);
      case 'trending':
        return PRODUCTS.filter((p) => p.isTrending).slice(0, 4);
      case 'featured':
        return PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);
      case 'offers':
        return PRODUCTS.filter((p) => typeof p.discountPrice === 'number').slice(0, 4);
    }
  }, [activeTab]);

  const activeMeta = TABS.find((t) => t.id === activeTab)!;

  return (
    <section className="py-10 sm:py-12 md:py-16 border-b border-[#e5e5e2]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header + Segmented Editorial Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-7 sm:mb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#7a5823] font-semibold">
              Curated Edits
            </p>
            <h2 className="font-editorial text-[24px] sm:text-[28px] md:text-[36px] leading-[1.2] text-[#111111] mt-1">
              {activeMeta.label}
            </h2>
            <p className="text-xs sm:text-sm text-[#5f5e5e] mt-1.5">{activeMeta.description}</p>
          </div>

          <div
            role="tablist"
            aria-label="Curated collections"
            className="flex overflow-x-auto no-scrollbar sm:flex-wrap gap-1.5 bg-[#f4f4f2] p-1 rounded-[4px] border border-[#e5e5e2] max-w-full"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[38px] px-3.5 py-2 text-xs font-medium rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#111111] text-white'
                      : 'text-[#444748] hover:text-[#111111]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-col Mobile / 4-col Desktop Product Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 md:gap-8">
          {items.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>

        <div className="mt-7 sm:mt-8 flex justify-end">
          <button
            type="button"
            onClick={() =>
              onViewCollectionInCatalog(
                activeTab === 'featured' ? 'all' : activeTab
              )
            }
            className="min-h-[40px] inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#111111] border-b border-[#111111] pb-1 hover:text-[#7a5823] hover:border-[#7a5823] transition-colors cursor-pointer"
          >
            <span>View Full {activeMeta.label} Edit</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Special Offers & Archive Spotlight */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 border border-[#e5e5e2] rounded-[4px] overflow-hidden bg-white items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-14 flex flex-col justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#7a5823] font-semibold">
                Seasonal Privilege · Up to 20% Off
              </p>
              <h3 className="font-editorial text-[24px] sm:text-[28px] md:text-[36px] leading-[1.18] text-[#111111] mt-2 text-balance">
                Private Archive &amp; Winter Tailoring Reductions
              </h3>
              <p className="mt-3 sm:mt-4 text-xs sm:text-sm md:text-base text-[#444748] leading-relaxed max-w-xl">
                Enjoy select seasonal reductions on double-faced cashmere coats, Banarasi silk sarees, and crepe silhouettes—plus an extra 15% studio privilege at checkout with code{' '}
                <span className="font-semibold text-[#111111] tracking-[0.04em]">
                  ATELIER15
                </span>.
              </p>
            </div>

            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => onViewCollectionInCatalog('offers')}
                className="min-h-[44px] h-12 px-6 bg-[#111111] text-white hover:bg-[#2a2a2a] rounded-[4px] text-xs font-semibold uppercase tracking-[0.08em] inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Shop Special Offers</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onViewCollectionInCatalog('trending')}
                className="min-h-[44px] h-12 px-6 border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white rounded-[4px] text-xs font-semibold uppercase tracking-[0.08em] inline-flex items-center justify-center transition-colors whitespace-nowrap cursor-pointer"
              >
                Explore Trending Edit
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#f4f4f2] aspect-[4/3] lg:aspect-auto lg:min-h-[340px]">
            <SafeImage
              src={IMAGES.woolOvercoat}
              alt="Double-faced burnished camel cashmere-wool overcoat on studio display"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
