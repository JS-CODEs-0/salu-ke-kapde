"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Filter, X, RefreshCw, ChevronDown, Check } from "lucide-react";
import { PRODUCTS, CATEGORIES, GENDERS, TAGS, Product } from "@/lib/mockData";
import ProductCard from "@/components/ProductCard";
import { useStore } from "@/lib/store";

// Master color list derived from styling config (No raw hex values outside variables)
const FILTER_COLORS = [
  { name: "Citra Orange", variable: "var(--color-citra-orange)", hex: "#fc5000" },
  { name: "Near Black", variable: "var(--color-ink)", hex: "#070607" },
  { name: "Paper White", variable: "var(--color-paper-white)", hex: "#ffffff" },
  { name: "Concrete Canvas", variable: "var(--color-concrete-canvas)", hex: "#e2e2df" },
  { name: "Hazard Yellow", variable: "var(--color-hazard-yellow)", hex: "#f5f28e" },
  { name: "Ion Violet", variable: "var(--color-ion-violet)", hex: "#524ae9" }
];

const CLOTHING_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];
const FOOTWEAR_SIZES = ["UK6", "UK7", "UK8", "UK9", "UK10", "UK11", "UK12"];

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const products = useStore((state) => state.products);

  // States
  const [selectedGender, setSelectedGender] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string[]>([]);
  const [selectedSize, setSelectedSize] = useState<string[]>([]);
  const [selectedColor, setSelectedColor] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(6000);
  const [sortBy, setSortBy] = useState<string>("default");
  
  const [showMobileFilters, setShowMobileFilters] = useState<boolean>(false);
  const [visibleCount, setVisibleCount] = useState<number>(6);

  // Read search params on mount or when they change
  useEffect(() => {
    const genderParam = searchParams.get("gender");
    const categoryParam = searchParams.get("category");
    const tagParam = searchParams.get("tag");

    if (genderParam) setSelectedGender([genderParam]);
    if (categoryParam) setSelectedCategory([categoryParam]);
    if (tagParam) {
      // If filtering by tag (e.g. sale, new drop), we can handle it
      // Let's filter products with this tag
    }
  }, [searchParams]);

  // Handle individual toggles
  const toggleFilter = (value: string, list: string[], setList: (v: string[]) => void) => {
    if (list.includes(value)) {
      setList(list.filter(item => item !== value));
    } else {
      setList([...list, value]);
    }
    setVisibleCount(6); // Reset pagination
  };

  // Reset all filters
  const resetFilters = () => {
    setSelectedGender([]);
    setSelectedCategory([]);
    setSelectedSize([]);
    setSelectedColor([]);
    setMaxPrice(6000);
    setSortBy("default");
    router.replace("/shop");
  };

  // Filter & Sort logic
  const tagParam = searchParams.get("tag");
  const filteredProducts = products.filter(product => {
    // Gender check
    if (selectedGender.length > 0 && !selectedGender.includes(product.gender)) return false;
    
    // Category check
    if (selectedCategory.length > 0 && !selectedCategory.includes(product.category)) return false;
    
    // Size check
    if (selectedSize.length > 0) {
      const hasSize = product.sizes.some(size => selectedSize.includes(size));
      if (!hasSize) return false;
    }
    
    // Color check
    if (selectedColor.length > 0) {
      const hasColor = product.colors.some(col => selectedColor.includes(col.name));
      if (!hasColor) return false;
    }
    
    // Price check
    if (product.price > maxPrice) return false;

    // Tag check (from URL parameters)
    if (tagParam && !product.tags.includes(tagParam as any)) return false;

    return true;
  }).sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "name-asc") return a.name.localeCompare(b.name);
    return 0; // Default or unsorted
  });

  return (
    <div className="space-y-10 max-w-(--page-max-width) mx-auto px-4 select-none pt-4">
      
      {/* Title block */}
      <div className="border-b border-ink/20 pb-6">
        <h1 className="text-display font-display text-ink tracking-wider mb-2">
          THE CATALOG
        </h1>
        <p className="text-body-sm text-ink/70 max-w-sm uppercase">
          RAW DELIVERIES FROM DELHI TO YOUR DOORSTEP.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* ================= SIDEBAR FILTERS (DESKTOP) ================= */}
        <aside className="hidden lg:block lg:col-span-3 bg-cream-card border border-ink/20 rounded-3xl-3 p-6 space-y-6">
          <div className="flex justify-between items-center border-b border-ink/10 pb-4">
            <span className="text-subheading font-display text-ink tracking-wider">FILTERS</span>
            <button 
              onClick={resetFilters}
              className="text-caption font-dm-sans hover:text-citra-orange underline flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" /> RESET ALL
            </button>
          </div>

          {/* GENDER FILTER */}
          <div className="space-y-3">
            <span className="text-body-sm font-display text-ink uppercase tracking-wide block">GENDER</span>
            <div className="space-y-2">
              {GENDERS.map(g => (
                <label key={g.id} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={selectedGender.includes(g.id)}
                    onChange={() => toggleFilter(g.id, selectedGender, setSelectedGender)}
                    className="accent-citra-orange w-4 h-4 border-ink"
                  />
                  <span className="text-body-sm text-ink/80 group-hover:text-ink transition-colors uppercase font-medium">
                    {g.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* CATEGORIES FILTER */}
          <div className="space-y-3 pt-4 border-t border-ink/10">
            <span className="text-body-sm font-display text-ink uppercase tracking-wide block">CATEGORY</span>
            <div className="space-y-2">
              {CATEGORIES.map(c => (
                <label key={c.id} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={selectedCategory.includes(c.id)}
                    onChange={() => toggleFilter(c.id, selectedCategory, setSelectedCategory)}
                    className="accent-citra-orange w-4 h-4 border-ink"
                  />
                  <span className="text-body-sm text-ink/80 group-hover:text-ink transition-colors uppercase font-medium">
                    {c.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* CLOTHING SIZES */}
          <div className="space-y-3 pt-4 border-t border-ink/10">
            <span className="text-body-sm font-display text-ink uppercase tracking-wide block">CLOTHING SIZE</span>
            <div className="flex flex-wrap gap-2">
              {CLOTHING_SIZES.map(s => {
                const isActive = selectedSize.includes(s);
                return (
                  <button
                    key={s}
                    onClick={() => toggleFilter(s, selectedSize, setSelectedSize)}
                    className={`h-9 w-12 text-caption font-medium border rounded-full-2 transition-all ${
                      isActive 
                        ? "bg-citra-orange text-ink border-ink" 
                        : "bg-transparent text-ink border-ink/30 hover:border-ink"
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </div>

          {/* FOOTWEAR SIZES */}
          <div className="space-y-3 pt-4 border-t border-ink/10">
            <span className="text-body-sm font-display text-ink uppercase tracking-wide block">FOOTWEAR SIZE</span>
            <div className="flex flex-wrap gap-2">
              {FOOTWEAR_SIZES.map(s => {
                const isActive = selectedSize.includes(s);
                return (
                  <button
                    key={s}
                    onClick={() => toggleFilter(s, selectedSize, setSelectedSize)}
                    className={`h-9 px-3 text-caption font-medium border rounded-full-2 transition-all ${
                      isActive 
                        ? "bg-citra-orange text-ink border-ink" 
                        : "bg-transparent text-ink border-ink/30 hover:border-ink"
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </div>

          {/* COLOR SWATCHES FILTER */}
          <div className="space-y-3 pt-4 border-t border-ink/10">
            <span className="text-body-sm font-display text-ink uppercase tracking-wide block">COLOR SWATCHES</span>
            <div className="flex flex-wrap gap-2.5">
              {FILTER_COLORS.map(c => {
                const isActive = selectedColor.includes(c.name);
                return (
                  <button
                    key={c.name}
                    onClick={() => toggleFilter(c.name, selectedColor, setSelectedColor)}
                    className="w-8 h-8 rounded-full border border-ink/20 relative cursor-pointer"
                    style={{ 
                      backgroundColor: c.variable,
                      border: isActive ? "2px solid var(--color-citra-orange)" : "1px solid var(--color-ink)" 
                    }}
                    title={c.name}
                  >
                    {isActive && (
                      <span className="absolute inset-0 flex items-center justify-center">
                        <Check className={`w-4 h-4 ${c.name === "Paper White" ? "text-ink" : "text-white"}`} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* PRICE SLIDER */}
          <div className="space-y-3 pt-4 border-t border-ink/10">
            <div className="flex justify-between items-center">
              <span className="text-body-sm font-display text-ink uppercase tracking-wide">MAX PRICE</span>
              <span className="text-body-sm font-dm-sans text-citra-orange font-bold">₹{maxPrice}</span>
            </div>
            <input
              type="range"
              min="500"
              max="10000"
              step="500"
              value={maxPrice}
              onChange={(e) => {
                setMaxPrice(Number(e.target.value));
                setVisibleCount(6);
              }}
              className="w-full accent-citra-orange bg-ink/10 h-1.5 rounded-full appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-caption text-ink/40 font-medium">
              <span>₹500</span>
              <span>₹10,000</span>
            </div>
          </div>

          {/* SORT BY */}
          <div className="space-y-3 pt-4 border-t border-ink/10">
            <span className="text-body-sm font-display text-ink uppercase tracking-wide block">SORT BY</span>
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setVisibleCount(6);
              }}
              className="w-full border border-ink rounded-full px-4 py-2.5 text-body-sm font-dm-sans bg-white focus:outline-none"
            >
              <option value="default">DEFAULT DROP ORDER</option>
              <option value="price-asc">PRICE: LOW TO HIGH</option>
              <option value="price-desc">PRICE: HIGH TO LOW</option>
              <option value="name-asc">NAME: A-Z</option>
            </select>
          </div>
        </aside>

        {/* ================= PRODUCTS GRID & CONTROLS ================= */}
        <section className="col-span-1 lg:col-span-9 space-y-6">
          
          {/* Controls Bar & Mobile Filters Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-cream-card rounded-3xl-2 border border-ink/20 p-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowMobileFilters(true)}
                className="lg:hidden flex items-center gap-2 bg-ink text-paper-white px-5 py-2.5 rounded-full-2 text-body-sm uppercase hover:opacity-90 cursor-pointer"
              >
                <Filter className="w-4 h-4" /> FILTERS
              </button>
              <span className="text-body-sm text-ink/60 font-medium uppercase">
                SHOWING {Math.min(filteredProducts.length, visibleCount)} OF {filteredProducts.length} PRODUCTS
              </span>
            </div>
            
            <div className="flex items-center gap-3">
              <span className="hidden md:inline text-body-sm text-ink/60 font-medium uppercase">SORT DROPS:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-ink rounded-full px-4 py-1.5 text-body-sm font-dm-sans bg-white focus:outline-none"
              >
                <option value="default">DEFAULT ORDER</option>
                <option value="price-asc">PRICE: LOW TO HIGH</option>
                <option value="price-desc">PRICE: HIGH TO LOW</option>
                <option value="name-asc">NAME: A-Z</option>
              </select>
            </div>
          </div>

          {/* ACTIVE FILTER PILLS (Hazard Yellow Pills above Grid) */}
          <div className="flex flex-wrap gap-2.5">
            {selectedGender.map(g => (
              <span key={g} className="bg-hazard-yellow text-ink border border-ink/20 rounded-tags px-3.5 py-1 text-caption uppercase flex items-center gap-1.5">
                {g} <X className="w-3.5 h-3.5 cursor-pointer text-ink/65 hover:text-ink" onClick={() => toggleFilter(g, selectedGender, setSelectedGender)} />
              </span>
            ))}
            {selectedCategory.map(c => (
              <span key={c} className="bg-hazard-yellow text-ink border border-ink/20 rounded-tags px-3.5 py-1 text-caption uppercase flex items-center gap-1.5">
                {c} <X className="w-3.5 h-3.5 cursor-pointer text-ink/65 hover:text-ink" onClick={() => toggleFilter(c, selectedCategory, setSelectedCategory)} />
              </span>
            ))}
            {selectedSize.map(s => (
              <span key={s} className="bg-hazard-yellow text-ink border border-ink/20 rounded-tags px-3.5 py-1 text-caption uppercase flex items-center gap-1.5">
                SIZE: {s} <X className="w-3.5 h-3.5 cursor-pointer text-ink/65 hover:text-ink" onClick={() => toggleFilter(s, selectedSize, setSelectedSize)} />
              </span>
            ))}
            {selectedColor.map(col => (
              <span key={col} className="bg-hazard-yellow text-ink border border-ink/20 rounded-tags px-3.5 py-1 text-caption uppercase flex items-center gap-1.5">
                {col} <X className="w-3.5 h-3.5 cursor-pointer text-ink/65 hover:text-ink" onClick={() => toggleFilter(col, selectedColor, setSelectedColor)} />
              </span>
            ))}
            {maxPrice < 10000 && (
              <span className="bg-hazard-yellow text-ink border border-ink/20 rounded-tags px-3.5 py-1 text-caption uppercase flex items-center gap-1.5">
                UNDER ₹{maxPrice} <X className="w-3.5 h-3.5 cursor-pointer text-ink/65 hover:text-ink" onClick={() => setMaxPrice(10000)} />
              </span>
            )}
            {tagParam && (
              <span className="bg-hazard-yellow text-ink border border-ink/20 rounded-tags px-3.5 py-1 text-caption uppercase flex items-center gap-1.5">
                TAG: {tagParam} <X className="w-3.5 h-3.5 cursor-pointer text-ink/65 hover:text-ink" onClick={() => router.replace("/shop")} />
              </span>
            )}
            {(selectedGender.length > 0 || selectedCategory.length > 0 || selectedSize.length > 0 || selectedColor.length > 0 || maxPrice < 10000 || tagParam) && (
              <button 
                onClick={resetFilters}
                className="bg-ink text-paper-white border border-ink rounded-tags px-3.5 py-1 text-caption uppercase flex items-center gap-1 cursor-pointer hover:bg-citra-orange hover:text-ink hover:border-citra-orange transition-colors"
              >
                CLEAR ALL
              </button>
            )}
          </div>

          {/* Product Cards Grid: 3-column desktop, 2-column tablet, 1-column mobile */}
          {filteredProducts.length === 0 ? (
            <div className="bg-cream-card rounded-3xl-3 border border-ink/25 p-12 text-center select-none">
              <p className="text-heading font-display text-ink mb-2">NO PRODUCTS MATCH THE FILTERS</p>
              <p className="text-body-sm text-ink/60 uppercase">TRY WIDENING YOUR CRITERIA OR RESET ALL FILTERS.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.slice(0, visibleCount).map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </div>
          )}

          {/* Load More Button (Infinite scroll fallback) */}
          {filteredProducts.length > visibleCount && (
            <div className="flex justify-center pt-8">
              <button
                onClick={() => setVisibleCount(visibleCount + 6)}
                className="bg-citra-orange text-ink font-dm-sans text-body font-medium px-8 py-3 rounded-full-2 border border-ink/10 hover:opacity-90 active:scale-95 transition-all uppercase"
              >
                LOAD MORE ITEMS
              </button>
            </div>
          )}

        </section>
      </div>

      {/* ================= MOBILE FILTERS SHEET (SLIDE OVER) ================= */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-ink/60" onClick={() => setShowMobileFilters(false)} />
          <div className="relative bg-cream-card w-80 max-w-full h-full p-6 overflow-y-auto z-10 flex flex-col justify-between border-l border-ink">
            <div>
              <div className="flex justify-between items-center border-b border-ink/10 pb-4 mb-6">
                <span className="text-subheading font-display text-ink tracking-wider">MOBILE FILTERS</span>
                <button 
                  onClick={() => setShowMobileFilters(false)}
                  className="p-1 rounded-full border border-ink text-ink hover:bg-citra-orange hover:text-ink transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* GENDER */}
              <div className="space-y-3 mb-6">
                <span className="text-body-sm font-display text-ink uppercase tracking-wide block">GENDER</span>
                <div className="space-y-2">
                  {GENDERS.map(g => (
                    <label key={g.id} className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={selectedGender.includes(g.id)}
                        onChange={() => toggleFilter(g.id, selectedGender, setSelectedGender)}
                        className="accent-citra-orange w-4 h-4"
                      />
                      <span className="text-body-sm text-ink/80 uppercase font-medium">{g.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* CATEGORIES */}
              <div className="space-y-3 mb-6 pt-4 border-t border-ink/10">
                <span className="text-body-sm font-display text-ink uppercase tracking-wide block">CATEGORY</span>
                <div className="space-y-2">
                  {CATEGORIES.map(c => (
                    <label key={c.id} className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={selectedCategory.includes(c.id)}
                        onChange={() => toggleFilter(c.id, selectedCategory, setSelectedCategory)}
                        className="accent-citra-orange w-4 h-4"
                      />
                      <span className="text-body-sm text-ink/80 uppercase font-medium">{c.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* CLOTHING SIZES */}
              <div className="space-y-3 mb-6 pt-4 border-t border-ink/10">
                <span className="text-body-sm font-display text-ink uppercase tracking-wide block">CLOTHING SIZE</span>
                <div className="flex flex-wrap gap-2">
                  {CLOTHING_SIZES.map(s => {
                    const isActive = selectedSize.includes(s);
                    return (
                      <button
                        key={s}
                        onClick={() => toggleFilter(s, selectedSize, setSelectedSize)}
                        className={`h-9 w-12 text-caption font-medium border rounded-full-2 transition-all ${
                          isActive 
                            ? "bg-citra-orange text-ink border-ink" 
                            : "bg-transparent text-ink border-ink/30 hover:border-ink"
                        }`}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* FOOTWEAR SIZES */}
              <div className="space-y-3 mb-6 pt-4 border-t border-ink/10">
                <span className="text-body-sm font-display text-ink uppercase tracking-wide block">FOOTWEAR SIZE</span>
                <div className="flex flex-wrap gap-2">
                  {FOOTWEAR_SIZES.map(s => {
                    const isActive = selectedSize.includes(s);
                    return (
                      <button
                        key={s}
                        onClick={() => toggleFilter(s, selectedSize, setSelectedSize)}
                        className={`h-9 px-3 text-caption font-medium border rounded-full-2 transition-all ${
                          isActive 
                            ? "bg-citra-orange text-ink border-ink" 
                            : "bg-transparent text-ink border-ink/30 hover:border-ink"
                        }`}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* COLORS */}
              <div className="space-y-3 mb-6 pt-4 border-t border-ink/10">
                <span className="text-body-sm font-display text-ink uppercase tracking-wide block">COLORS</span>
                <div className="flex flex-wrap gap-2">
                  {FILTER_COLORS.map(c => {
                    const isActive = selectedColor.includes(c.name);
                    return (
                      <button
                        key={c.name}
                        onClick={() => toggleFilter(c.name, selectedColor, setSelectedColor)}
                        className="w-8 h-8 rounded-full border border-ink/20 relative"
                        style={{ 
                          backgroundColor: c.variable,
                          border: isActive ? "2px solid var(--color-citra-orange)" : "1px solid var(--color-ink)" 
                        }}
                      >
                        {isActive && (
                          <span className="absolute inset-0 flex items-center justify-center">
                            <Check className={`w-4 h-4 ${c.name === "Paper White" ? "text-ink" : "text-white"}`} />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* PRICE RANGE */}
              <div className="space-y-3 mb-6 pt-4 border-t border-ink/10">
                <div className="flex justify-between items-center">
                  <span className="text-body-sm font-display text-ink uppercase tracking-wide">MAX PRICE</span>
                  <span className="text-body-sm font-dm-sans text-citra-orange font-bold">₹{maxPrice}</span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="10000"
                  step="500"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-citra-orange bg-ink/10 h-1.5 rounded-full appearance-none"
                />
              </div>
            </div>

            <div className="space-y-3 border-t border-ink/10 pt-4">
              <button
                onClick={() => setShowMobileFilters(false)}
                className="w-full bg-citra-orange text-ink py-3 rounded-full-2 font-medium uppercase font-dm-sans text-body-sm text-center border border-ink/10"
              >
                APPLY FILTERS
              </button>
              <button
                onClick={() => {
                  resetFilters();
                  setShowMobileFilters(false);
                }}
                className="w-full bg-transparent border border-ink text-ink py-3 rounded-full-2 font-medium uppercase font-dm-sans text-body-sm text-center"
              >
                RESET ALL
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={
      <div className="min-h-[50vh] flex flex-col items-center justify-center select-none">
        <p className="text-heading font-display text-ink animate-pulse">LOADING DROP CATALOG...</p>
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}
