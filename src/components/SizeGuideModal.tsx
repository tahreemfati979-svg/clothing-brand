import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  ADULT_SIZE_GUIDE_BOTTOMS,
  ADULT_SIZE_GUIDE_TOPS,
} from '../data/catalog';

export const SizeGuideModal: React.FC = () => {
  const { isSizeGuideOpen, setIsSizeGuideOpen, sizeGuideInitialTab } = useStore();
  const [activeTab, setActiveTab] = useState<'tops' | 'bottoms'>(
    sizeGuideInitialTab
  );
  const [unit, setUnit] = useState<'cm' | 'in'>('cm');

  useEffect(() => {
    setActiveTab(sizeGuideInitialTab);
  }, [sizeGuideInitialTab]);

  if (!isSizeGuideOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="size-guide-title"
    >
      <div
        className="fixed inset-0 bg-[#111111]/30"
        onClick={() => setIsSizeGuideOpen(false)}
      />

      <div className="relative w-full max-w-3xl bg-white border border-[#e5e5e2] rounded-[4px] max-h-[90dvh] flex flex-col overflow-hidden">
        <div className="px-4 sm:px-6 py-4 border-b border-[#e5e5e2] flex items-center justify-between shrink-0">
          <div>
            <p className="text-[10px] uppercase tracking-[0.12em] text-[#7a5823] font-semibold">
              Women&apos;s Atelier Fit Standards
            </p>
            <h2 id="size-guide-title" className="font-editorial text-xl sm:text-2xl text-[#111111]">
              Size &amp; Measurement Guide
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsSizeGuideOpen(false)}
            aria-label="Close size guide"
            className="w-10 h-10 -mr-2 flex items-center justify-center hover:bg-[#f4f4f2] rounded-full cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-4 sm:px-6 py-3 border-b border-[#e5e5e2] bg-[#f9f9f7] flex flex-wrap items-center justify-between gap-2.5 shrink-0">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'tops', label: 'Tops, Dresses & Outerwear' },
                { id: 'bottoms', label: 'Trousers & Denim' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[38px] px-3 py-1.5 text-xs font-medium rounded-[4px] border transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#111111] text-white border-[#111111]'
                    : 'bg-white text-[#444748] border-[#e5e5e2] hover:border-[#111111]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center border border-[#e5e5e2] rounded-[4px] bg-white p-0.5">
            {(['cm', 'in'] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setUnit(u)}
                className={`min-h-[32px] px-3 py-1 text-xs uppercase font-semibold rounded-[2px] cursor-pointer ${
                  unit === u ? 'bg-[#111111] text-white' : 'text-[#5f5e5e]'
                }`}
              >
                {u}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto overscroll-contain">
          {activeTab === 'tops' && (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-left border-collapse text-xs sm:text-sm tabular-nums">
                <thead>
                  <tr className="border-b border-[#111111] text-[11px] uppercase tracking-[0.08em] text-[#5f5e5e]">
                    <th className="py-2.5 pr-4 sticky left-0 bg-white">Size</th>
                    <th className="py-2.5 px-4">Bust / Chest ({unit})</th>
                    <th className="py-2.5 px-4">Waist ({unit})</th>
                    <th className="py-2.5 pl-4">Shoulder ({unit})</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e5e5e2]">
                  {ADULT_SIZE_GUIDE_TOPS.map((row) => (
                    <tr key={row.size}>
                      <td className="py-3 pr-4 font-semibold text-[#111111] sticky left-0 bg-white">
                        {row.size}
                      </td>
                      <td className="py-3 px-4 text-[#444748]">
                        {unit === 'cm' ? row.chestCm : row.chestIn}
                      </td>
                      <td className="py-3 px-4 text-[#444748]">
                        {unit === 'cm' ? row.waistCm : row.waistIn}
                      </td>
                      <td className="py-3 pl-4 text-[#444748]">
                        {unit === 'cm' ? row.shoulderCm : row.shoulderIn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'bottoms' && (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-left border-collapse text-xs sm:text-sm tabular-nums">
                <thead>
                  <tr className="border-b border-[#111111] text-[11px] uppercase tracking-[0.08em] text-[#5f5e5e]">
                    <th className="py-2.5 pr-4 sticky left-0 bg-white">Size</th>
                    <th className="py-2.5 px-4">Waist ({unit})</th>
                    <th className="py-2.5 px-4">Hip ({unit})</th>
                    <th className="py-2.5 pl-4">Inseam ({unit})</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e5e5e2]">
                  {ADULT_SIZE_GUIDE_BOTTOMS.map((row) => (
                    <tr key={row.size}>
                      <td className="py-3 pr-4 font-semibold text-[#111111] sticky left-0 bg-white">
                        {row.size}
                      </td>
                      <td className="py-3 px-4 text-[#444748]">
                        {unit === 'cm' ? row.waistCm : row.waistIn}
                      </td>
                      <td className="py-3 px-4 text-[#444748]">
                        {unit === 'cm' ? row.hipCm : row.hipIn}
                      </td>
                      <td className="py-3 pl-4 text-[#444748]">
                        {unit === 'cm' ? row.inseamCm : row.inseamIn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <p className="mt-5 text-xs text-[#5f5e5e] leading-relaxed border-t border-[#e5e5e2] pt-4">
            Body measurements reflect garment fit tolerances across Noir Étoile Atelier women&apos;s blocks. For tailored outerwear, choose your regular size for clean shoulder framing.
          </p>
        </div>
      </div>
    </div>
  );
};
