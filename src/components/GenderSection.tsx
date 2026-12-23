import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { IMAGES, PRODUCTS } from '../data/catalog';
import { ProductCategory, WearCorner } from '../types/store';
import { SafeImage } from './SafeImage';

interface CategorySpotlightSectionProps {
  onSelectCorner: (corner: WearCorner, category?: ProductCategory | 'all') => void;
}

const TRADITIONAL_CORNER_CARDS: {
  category: ProductCategory;
  title: string;
  subtitle: string;
  image: string;
}[] = [
  {
    category: 'Sarees',
    title: 'Sarees',
    subtitle: 'Kanjivaram zari, Banarasi brocade & hand-painted organza',
    image: IMAGES.tealBanarasiSaree,
  },
  {
    category: 'Lehengas',
    title: 'Lehengas',
    subtitle: 'Zardozi bridal silk & emerald velvet dabka ensembles',
    image: IMAGES.magentaBridalLehenga,
  },
  {
    category: 'Maxis',
    title: 'Maxis & Anarkalis',
    subtitle: 'Flowing organza kalidar, chikankari & peshwas gowns',
    image: IMAGES.pistachioAnarkaliMaxi,
  },
  {
    category: 'Shalwar Kameez',
    title: 'Sharara & Suits',
    subtitle: 'Tilla ghararas, raw silk kurtas & mirror-work suits',
    image: IMAGES.peachGoldSharara,
  },
];

const WESTERN_CORNER_CARDS: {
  category: ProductCategory;
  title: string;
  subtitle: string;
  image: string;
}[] = [
  {
    category: 'Dresses',
    title: 'Dresses',
    subtitle: 'Emerald bias mulberry silk, velvet & crepe silhouettes',
    image: IMAGES.emeraldSilkDress,
  },
  {
    category: 'Jackets',
    title: 'Jackets & Coats',
    subtitle: 'Sage linen blazers, lambskin & double-faced camel wool',
    image: IMAGES.sageLinenBlazer,
  },
  {
    category: 'Trousers',
    title: 'Tailored Trousers',
    subtitle: 'Cobalt sapphire & Biella virgin wool pleats',
    image: IMAGES.cobaltTrousers,
  },
  {
    category: 'Formal Wear',
    title: 'Formal & Suits',
    subtitle: 'Midnight navy double-breasted wool pantsuits',
    image: IMAGES.navyFormalSuit,
  },
];

export const CategorySpotlightSection: React.FC<CategorySpotlightSectionProps> = ({
  onSelectCorner,
}) => {
  const traditionalCount = PRODUCTS.filter((p) => p.corner === 'traditional').length;
  const westernCount = PRODUCTS.filter((p) => p.corner === 'western').length;

  return (
    <div className="border-b border-[#e5e5e2]">
      {/* Corner 1: Traditional Wear Corner */}
      <section className="py-10 sm:py-12 md:py-16 bg-white border-b border-[#e5e5e2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8 pb-5 border-b border-[#e5e5e2]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#7a5823] font-semibold">
                Corner 01 · Pakistani &amp; Indian Heritage ({traditionalCount} Pieces)
              </p>
              <h2 className="font-editorial text-[24px] sm:text-[28px] md:text-[36px] leading-[1.2] text-[#111111] mt-1">
                The Traditional Wear Corner
              </h2>
              <p className="text-xs sm:text-sm text-[#5f5e5e] mt-1.5 max-w-xl leading-relaxed">
                Handloom Banarasi &amp; Kanjivaram sarees, bridal zardozi lehengas, flowing anarkali maxis, and artisanal Pakistani gharara suits.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectCorner('traditional', 'all')}
              className="w-full sm:w-auto min-h-[44px] h-11 px-5 bg-[#7a5823] text-white hover:bg-[#60410d] rounded-[4px] text-xs font-semibold uppercase tracking-[0.08em] inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Enter Traditional Corner</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 md:gap-6">
            {TRADITIONAL_CORNER_CARDS.map((card) => {
              const count = PRODUCTS.filter(
                (p) => p.corner === 'traditional' && p.category === card.category
              ).length;
              return (
                <button
                  key={card.category}
                  type="button"
                  onClick={() => onSelectCorner('traditional', card.category)}
                  className="group text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#111111] rounded-[4px] cursor-pointer min-w-0"
                >
                  <div className="aspect-[3/4] overflow-hidden rounded-[4px] bg-[#f4f4f2] border border-[#e5e5e2] relative">
                    <SafeImage
                      src={card.image}
                      alt={`Traditional ${card.title}`}
                      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/75 via-transparent to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5 flex items-end justify-between gap-2 text-white">
                      <div className="min-w-0">
                        <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.08em] text-[#ffddb3] tabular-nums">
                          {count} {count === 1 ? 'Piece' : 'Pieces'}
                        </p>
                        <h3 className="font-editorial text-base sm:text-2xl mt-0.5 leading-tight truncate">
                          {card.title}
                        </h3>
                      </div>
                      <span className="w-7 h-7 sm:w-9 sm:h-9 rounded-[4px] bg-white/90 text-[#111111] flex items-center justify-center shrink-0 group-hover:bg-white transition-colors">
                        <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </span>
                    </div>
                  </div>
                  <p className="mt-2 sm:mt-3 text-[11px] sm:text-xs text-[#5f5e5e] leading-relaxed line-clamp-2">
                    {card.subtitle}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Corner 2: Western Wear Corner */}
      <section className="py-10 sm:py-12 md:py-16 bg-[#f9f9f7]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8 pb-5 border-b border-[#e5e5e2]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#5f5e5e] font-semibold">
                Corner 02 · Contemporary Atelier ({westernCount} Pieces)
              </p>
              <h2 className="font-editorial text-[24px] sm:text-[28px] md:text-[36px] leading-[1.2] text-[#111111] mt-1">
                The Western Wear Corner
              </h2>
              <p className="text-xs sm:text-sm text-[#5f5e5e] mt-1.5 max-w-xl leading-relaxed">
                Architectural evening dresses, mulberry silk shirting, Biella wool tailoring, Japanese selvedge denim, and cashmere knitwear.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectCorner('western', 'all')}
              className="w-full sm:w-auto min-h-[44px] h-11 px-5 bg-[#111111] text-white hover:bg-[#2a2a2a] rounded-[4px] text-xs font-semibold uppercase tracking-[0.08em] inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Enter Western Corner</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 md:gap-6">
            {WESTERN_CORNER_CARDS.map((card) => {
              const count = PRODUCTS.filter(
                (p) => p.corner === 'western' && p.category === card.category
              ).length;
              return (
                <button
                  key={card.category}
                  type="button"
                  onClick={() => onSelectCorner('western', card.category)}
                  className="group text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#111111] rounded-[4px] cursor-pointer min-w-0"
                >
                  <div className="aspect-[3/4] overflow-hidden rounded-[4px] bg-[#f4f4f2] border border-[#e5e5e2] relative">
                    <SafeImage
                      src={card.image}
                      alt={`Western ${card.title}`}
                      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/75 via-transparent to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5 flex items-end justify-between gap-2 text-white">
                      <div className="min-w-0">
                        <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.08em] text-[#e5e2e1] tabular-nums">
                          {count} {count === 1 ? 'Piece' : 'Pieces'}
                        </p>
                        <h3 className="font-editorial text-base sm:text-2xl mt-0.5 leading-tight truncate">
                          {card.title}
                        </h3>
                      </div>
                      <span className="w-7 h-7 sm:w-9 sm:h-9 rounded-[4px] bg-white/90 text-[#111111] flex items-center justify-center shrink-0 group-hover:bg-white transition-colors">
                        <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </span>
                    </div>
                  </div>
                  <p className="mt-2 sm:mt-3 text-[11px] sm:text-xs text-[#5f5e5e] leading-relaxed line-clamp-2">
                    {card.subtitle}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
