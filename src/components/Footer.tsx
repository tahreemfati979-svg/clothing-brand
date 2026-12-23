import React from 'react';
import { Instagram, Globe, Mail } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCategory, WearCorner } from '../types/store';

interface FooterProps {
  onSelectCorner: (corner: WearCorner, category?: ProductCategory | 'all') => void;
  onNavigateCatalog: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCorner,
  onNavigateCatalog,
}) => {
  const { openSizeGuide, setIsCartOpen, setIsWishlistOpen } = useStore();

  return (
    <footer className="bg-[#f9f9f7] text-[#111111]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-10 sm:py-12 md:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-4 space-y-4">
            <p className="font-editorial text-2xl tracking-[-0.02em]">NOIR ÉTOILE</p>
            <p className="text-xs sm:text-sm text-[#5f5e5e] leading-relaxed max-w-sm">
              Two distinct women&apos;s corners: South Asian handloom heritage craft alongside European architectural tailoring.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="#instagram"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateCatalog();
                }}
                aria-label="Instagram"
                className="w-10 h-10 border border-[#e5e5e2] hover:border-[#111111] rounded-[4px] flex items-center justify-center text-[#111111] transition-colors"
              >
                <Instagram className="w-4 h-4 stroke-[1.5]" />
              </a>
              <a
                href="#journal"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateCatalog();
                }}
                aria-label="Atelier Global"
                className="w-10 h-10 border border-[#e5e5e2] hover:border-[#111111] rounded-[4px] flex items-center justify-center text-[#111111] transition-colors"
              >
                <Globe className="w-4 h-4 stroke-[1.5]" />
              </a>
              <a
                href="mailto:concierge@noiretoile-atelier.com"
                aria-label="Email Client Concierge"
                className="w-10 h-10 border border-[#e5e5e2] hover:border-[#111111] rounded-[4px] flex items-center justify-center text-[#111111] transition-colors"
              >
                <Mail className="w-4 h-4 stroke-[1.5]" />
              </a>
            </div>
          </div>

          {/* Traditional Corner */}
          <div className="col-span-1 lg:col-span-3 space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7a5823]">
              Traditional Corner
            </p>
            <ul className="space-y-1.5 text-xs sm:text-sm">
              {(
                [
                  { label: 'Sarees', category: 'Sarees' as const },
                  { label: 'Lehengas', category: 'Lehengas' as const },
                  { label: 'Maxis & Anarkalis', category: 'Maxis' as const },
                  { label: 'Shalwar Kameez & Sharara', category: 'Shalwar Kameez' as const },
                  { label: 'Traditional Kurtas', category: 'Traditional Wear' as const },
                ] as const
              ).map((item) => (
                <li key={item.category}>
                  <button
                    type="button"
                    onClick={() => onSelectCorner('traditional', item.category)}
                    className="py-1 text-left text-[#444748] hover:text-[#111111] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Western Corner */}
          <div className="col-span-1 lg:col-span-3 space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5f5e5e]">
              Western Corner
            </p>
            <ul className="space-y-1.5 text-xs sm:text-sm">
              {(
                [
                  { label: 'Dresses & Gowns', category: 'Dresses' as const },
                  { label: 'Jackets & Coats', category: 'Jackets' as const },
                  { label: 'Trousers & Denim', category: 'Trousers' as const },
                  { label: 'Shirts & Cashmere Tops', category: 'Tops' as const },
                  { label: 'Formal Suits', category: 'Formal Wear' as const },
                ] as const
              ).map((item) => (
                <li key={item.category}>
                  <button
                    type="button"
                    onClick={() => onSelectCorner('western', item.category)}
                    className="py-1 text-left text-[#444748] hover:text-[#111111] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Client Care */}
          <div className="col-span-2 lg:col-span-2 space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5f5e5e]">
              Client Care
            </p>
            <ul className="space-y-1.5 text-xs sm:text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => openSizeGuide('tops')}
                  className="py-1 text-left text-[#444748] hover:text-[#111111] transition-colors cursor-pointer"
                >
                  Tops &amp; Dresses Size Guide
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openSizeGuide('bottoms')}
                  className="py-1 text-left text-[#444748] hover:text-[#111111] transition-colors cursor-pointer"
                >
                  Trousers &amp; Denim Guide
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(true)}
                  className="py-1 text-left text-[#444748] hover:text-[#111111] transition-colors cursor-pointer"
                >
                  Shopping Bag
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setIsWishlistOpen(true)}
                  className="py-1 text-left text-[#444748] hover:text-[#111111] transition-colors cursor-pointer"
                >
                  Saved Wishlist
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 pt-6 border-t border-[#e5e5e2] flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-xs text-[#5f5e5e]">
          <p>© {new Date().getFullYear()} Noir Étoile Atelier. All rights reserved.</p>
          <p>Complimentary returns within 30 days · Carbon-neutral worldwide dispatch</p>
        </div>
      </div>
    </footer>
  );
};
