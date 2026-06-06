"use client";

import { useState } from "react";
import { X } from "lucide-react";

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  categoryType: 'clothing' | 'footwear';
}

export default function SizeGuideModal({ isOpen, onClose, categoryType }: SizeGuideModalProps) {
  const [unit, setUnit] = useState<'inches' | 'cm'>('inches');
  const [activeTab, setActiveTab] = useState<'clothing' | 'footwear'>(categoryType);

  if (!isOpen) return null;

  const clothingSizes = [
    { size: "XS", chest: { inches: "32-34", cm: "81-86" }, waist: { inches: "26-28", cm: "66-71" }, hip: { inches: "32-34", cm: "81-86" } },
    { size: "S", chest: { inches: "35-37", cm: "89-94" }, waist: { inches: "29-31", cm: "74-79" }, hip: { inches: "35-37", cm: "89-94" } },
    { size: "M", chest: { inches: "38-40", cm: "96-102" }, waist: { inches: "32-34", cm: "81-86" }, hip: { inches: "38-40", cm: "96-102" } },
    { size: "L", chest: { inches: "41-43", cm: "104-109" }, waist: { inches: "35-37", cm: "89-94" }, hip: { inches: "41-43", cm: "104-109" } },
    { size: "XL", chest: { inches: "44-46", cm: "112-117" }, waist: { inches: "38-40", cm: "96-102" }, hip: { inches: "44-46", cm: "112-117" } },
    { size: "XXL", chest: { inches: "47-49", cm: "119-124" }, waist: { inches: "41-43", cm: "104-109" }, hip: { inches: "47-49", cm: "119-124" } },
    { size: "XXXL", chest: { inches: "50-52", cm: "127-132" }, waist: { inches: "44-46", cm: "112-117" }, hip: { inches: "50-52", cm: "127-132" } },
  ];

  const footwearSizes = [
    { uk: "UK 6", us: "US 7", eu: "EU 40", footLength: { inches: "9.8", cm: "24.9" } },
    { uk: "UK 7", us: "US 8", eu: "EU 41", footLength: { inches: "10.0", cm: "25.4" } },
    { uk: "UK 8", us: "US 9", eu: "EU 42", footLength: { inches: "10.3", cm: "26.2" } },
    { uk: "UK 9", us: "US 10", eu: "EU 43", footLength: { inches: "10.6", cm: "26.9" } },
    { uk: "UK 10", us: "US 11", eu: "EU 44", footLength: { inches: "10.9", cm: "27.6" } },
    { uk: "UK 11", us: "US 12", eu: "EU 45", footLength: { inches: "11.1", cm: "28.3" } },
    { uk: "UK 12", us: "US 13", eu: "EU 46", footLength: { inches: "11.4", cm: "29.0" } },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark Overlay */}
      <div 
        onClick={onClose} 
        className="absolute inset-0 bg-ink/60 backdrop-blur-xs transition-opacity" 
      />

      {/* Modal Container */}
      <div className="relative bg-cream-card border border-ink rounded-3xl-3 w-full max-w-2xl p-8 z-10 select-none">
        
        {/* Close Button: ghost button top-right */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full border border-ink hover:bg-citra-orange hover:text-ink transition-colors"
          aria-label="Close modal"
        >
          <X className="w-4 h-4 stroke-[2.5]" />
        </button>

        {/* Title */}
        <h2 className="text-heading font-display tracking-wider text-ink mb-6">
          SIZE GUIDE
        </h2>

        {/* Tab Controls */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setActiveTab('clothing')}
            className={`px-5 py-2.5 rounded-full-2 border text-body-sm font-medium transition-all ${
              activeTab === 'clothing'
                ? "bg-citra-orange text-ink border-ink"
                : "bg-transparent text-ink border-ink/30 hover:border-ink"
            }`}
          >
            CLOTHING
          </button>
          <button
            onClick={() => setActiveTab('footwear')}
            className={`px-5 py-2.5 rounded-full-2 border text-body-sm font-medium transition-all ${
              activeTab === 'footwear'
                ? "bg-citra-orange text-ink border-ink"
                : "bg-transparent text-ink border-ink/30 hover:border-ink"
            }`}
          >
            FOOTWEAR
          </button>
        </div>

        {/* Unit Selector */}
        <div className="flex items-center justify-end gap-2 mb-4">
          <span className="text-caption text-ink/60 font-medium">UNIT:</span>
          <button
            onClick={() => setUnit('inches')}
            className={`px-3 py-1 rounded-full-2 border text-[11px] font-bold transition-all ${
              unit === 'inches'
                ? "bg-ink text-paper-white border-ink"
                : "bg-transparent text-ink border-ink/30 hover:border-ink"
            }`}
          >
            INCHES
          </button>
          <button
            onClick={() => setUnit('cm')}
            className={`px-3 py-1 rounded-full-2 border text-[11px] font-bold transition-all ${
              unit === 'cm'
                ? "bg-ink text-paper-white border-ink"
                : "bg-transparent text-ink border-ink/30 hover:border-ink"
            }`}
          >
            CM
          </button>
        </div>

        {/* Measurements Tables */}
        <div className="border border-ink rounded-2xl overflow-hidden bg-white">
          {activeTab === 'clothing' ? (
            <table className="w-full text-left text-body-sm border-collapse">
              <thead>
                <tr className="bg-cream-card border-b border-ink">
                  <th className="py-3 px-4 font-display text-subheading tracking-wide">SIZE</th>
                  <th className="py-3 px-4 font-display text-subheading tracking-wide">CHEST</th>
                  <th className="py-3 px-4 font-display text-subheading tracking-wide">WAIST</th>
                  <th className="py-3 px-4 font-display text-subheading tracking-wide">HIP</th>
                </tr>
              </thead>
              <tbody>
                {clothingSizes.map((row, i) => (
                  <tr key={i} className="border-b border-ink/10 last:border-0 font-medium">
                    <td className="py-2.5 px-4 font-display text-subheading text-citra-orange">{row.size}</td>
                    <td className="py-2.5 px-4">{unit === 'inches' ? row.chest.inches : row.chest.cm}</td>
                    <td className="py-2.5 px-4">{unit === 'inches' ? row.waist.inches : row.waist.cm}</td>
                    <td className="py-2.5 px-4">{unit === 'inches' ? row.hip.inches : row.hip.cm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-left text-body-sm border-collapse">
              <thead>
                <tr className="bg-cream-card border-b border-ink">
                  <th className="py-3 px-4 font-display text-subheading tracking-wide">UK</th>
                  <th className="py-3 px-4 font-display text-subheading tracking-wide">US</th>
                  <th className="py-3 px-4 font-display text-subheading tracking-wide">EU</th>
                  <th className="py-3 px-4 font-display text-subheading tracking-wide">FOOT LENGTH</th>
                </tr>
              </thead>
              <tbody>
                {footwearSizes.map((row, i) => (
                  <tr key={i} className="border-b border-ink/10 last:border-0 font-medium">
                    <td className="py-2.5 px-4 font-display text-subheading text-citra-orange">{row.uk}</td>
                    <td className="py-2.5 px-4 font-display text-subheading">{row.us}</td>
                    <td className="py-2.5 px-4 font-display text-subheading">{row.eu}</td>
                    <td className="py-2.5 px-4">{unit === 'inches' ? row.footLength.inches : row.footLength.cm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Footer info */}
        <p className="text-caption text-ink/60 mt-4 leading-relaxed">
          * Fit fits slightly oversized in hoodies and t-shirts to support the streetwear drape. If you prefer a tighter fit, size down by one.
        </p>
      </div>
    </div>
  );
}
