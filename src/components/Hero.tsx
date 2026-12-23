import React from 'react';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onExploreAll: () => void;
  onExploreNewArrivals: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreAll, onExploreNewArrivals }) => {
  return (
    <section className="border-b border-[#e5e5e2] bg-[#f9f9f7]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-5 sm:py-8 lg:py-12">
        <div className="relative overflow-hidden rounded-[4px] border border-[#e5e5e2] bg-[#111111] sm:bg-[#f4f4f2]">
          <div className="aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/8.2] w-full relative">
            <SafeImage
              src={IMAGES.heroCampaign}
              alt="Noir Étoile Atelier Autumn-Winter architectural wool outerwear campaign"
              className="w-full h-full object-cover object-center"
              loading="eager"
            />
            <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-[#111111]/35 to-transparent" />
          </div>

          <div className="p-5 sm:p-8 md:p-10 lg:p-14 sm:absolute sm:inset-x-0 sm:bottom-0 flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 bg-[#111111] sm:bg-transparent">
            <div className="max-w-2xl text-white">
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#e5e2e1] mb-2 sm:mb-3">
                Autumn / Winter 2026 · Women&apos;s Atelier
              </p>
              <h1 className="font-editorial text-[28px] sm:text-[42px] lg:text-[56px] leading-[1.12] tracking-[-0.02em] text-balance">
                Architectural Form, Quiet Luxury
              </h1>
              <p className="mt-3 sm:mt-4 text-xs sm:text-base text-[#e5e2e1] max-w-xl leading-relaxed">
                Handloom Pakistani &amp; Indian heritage couture alongside precision-tailored Western silhouettes crafted exclusively for the modern woman&apos;s wardrobe.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={onExploreAll}
                className="min-h-[44px] h-11 sm:h-12 px-6 bg-white text-[#111111] hover:bg-[#f4f4f2] rounded-[4px] text-xs font-semibold uppercase tracking-[0.08em] inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onExploreNewArrivals}
                className="min-h-[44px] h-11 sm:h-12 px-6 border border-white/80 text-white hover:bg-white hover:text-[#111111] rounded-[4px] text-xs font-semibold uppercase tracking-[0.08em] inline-flex items-center justify-center transition-colors whitespace-nowrap cursor-pointer"
              >
                New Arrivals
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
