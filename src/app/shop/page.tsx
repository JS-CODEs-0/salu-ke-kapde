"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Filter, X, RefreshCw, Check, ChevronDown } from "lucide-react";
import { PRODUCTS, CATEGORIES, GENDERS, TAGS, Product } from "@/lib/mockData";
import ProductCard from "@/components/ProductCard";
import { useStore } from "@/lib/store";

const FILTER_COLORS = [
  { name: "Citra Orange", variable: "var(--color-citra-orange)", hex: "#fc5000" },
  { name: "Near Black", variable: "var(--color-ink)", hex: "#070607" },
  { name: "Paper White", variable: "var(--color-paper-white)", hex: "#ffffff" },
  { name: "Concrete Canvas", variable: "var(--color-concrete-canvas)", hex: "#e2e2df" },
  { name: "Hazard Yellow", variable: "var(--color-hazard-yellow)", hex: "#f5f28e" },
  { name: "Ion Violet", variable: "var(--color-ion-violet)", hex: "#524ae9" },
];

const CLOTHING_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];
const FOOTWEAR_SIZES = ["UK6", "UK7", "UK8", "UK9", "UK10", "UK11", "UK12"];

/** Reusable accordion section for sidebar filters */
function FilterAccordion({
  title,
  children,
  defaultOpen = true,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-t border-ink/10 pt-5">
      <button
        className="w-full flex items-center justify-between mb-4 group"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="text-caption font-dm-sans text-ink/50 uppercase tracking-[0.15em] font-medium">
          {title}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-ink/40 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && <div>{children}</div>}
    </div>
  );
}

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const products = useStore((state) => state.products);

  const [selectedGender, setSelectedGender] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string[]>([]);
  const [selectedSize, setSelectedSize] = useState<string[]>([]);
  const [selectedColor, setSelectedColor] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(10000);
  const [sortBy, setSortBy] = useState<string>("default");
  const [showMobileFilters, setShowMobileFilters] = useState<boolean>(false);
  const [visibleCount, setVisibleCount] = useState<number>(12);

  useEffect(() => {
    const genderParam = searchParams.get("gender");
    const categoryParam = searchParams.get("category");
    if (genderParam) setSelectedGender([genderParam]);
    if (categoryParam) setSelectedCategory([categoryParam]);
  }, [searchParams]);

  const toggleFilter = (value: string, list: string[], setList: (v: string[]) => void) => {
    setList(list.includes(value) ? list.filter((i) => i !== value) : [...list, value]);
    setVisibleCount(12);
  };

  const resetFilters = () => {
    setSelectedGender([]);
    setSelectedCategory([]);
    setSelectedSize([]);
    setSelectedColor([]);
    setMaxPrice(10000);
    setSortBy("default");
    router.replace("/shop");
  };

  const tagParam = searchParams.get("tag");
  const filteredProducts = products
    .filter((product) => {
      if (selectedGender.length > 0 && !selectedGender.includes(product.gender)) return false;
      if (selectedCategory.length > 0 && !selectedCategory.includes(product.category)) return false;
      if (selectedSize.length > 0 && !product.sizes.some((s) => selectedSize.includes(s))) return false;
      if (selectedColor.length > 0 && !product.colors.some((c) => selectedColor.includes(c.name))) return false;
      if (product.price > maxPrice) return false;
      if (tagParam && !product.tags.includes(tagParam as any)) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "name-asc") return a.name.localeCompare(b.name);
      return 0;
    });

  const hasActiveFilters =
    selectedGender.length > 0 ||
    selectedCategory.length > 0 ||
    selectedSize.length > 0 ||
    selectedColor.length > 0 ||
    maxPrice < 10000 ||
    !!tagParam;

  /** Sidebar filter panel — shared between desktop and mobile */
  const FilterPanel = () => (
    <div className="flex flex-col gap-5">
      {/* Reset row */}
      <div className="flex items-center justify-between">
        <span className="text-subheading font-display text-ink tracking-wide">FILTERS</span>
        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="flex items-center gap-1.5 text-caption font-dm-sans text-ink/50 hover:text-citra-orange transition-colors uppercase tracking-wide font-medium"
          >
            <RefreshCw className="w-3 h-3" /> RESET
          </button>
        )}
      </div>

      {/* GENDER */}
      <FilterAccordion title="Gender">
        <div className="flex flex-col gap-3">
          {GENDERS.map((g) => (
            <label key={g.id} className="flex items-center gap-3 cursor-pointer group">
              <div
                className={`w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 transition-all ${
                  selectedGender.includes(g.id)
                    ? "bg-citra-orange border-citra-orange"
                    : "border-ink/30 group-hover:border-ink"
                }`}
              >
                {selectedGender.includes(g.id) && <Check className="w-3 h-3 text-ink stroke-[3]" />}
              </div>
              <input
                type="checkbox"
                checked={selectedGender.includes(g.id)}
                onChange={() => toggleFilter(g.id, selectedGender, setSelectedGender)}
                className="sr-only"
              />
              <span className="text-body-sm text-ink/70 group-hover:text-ink transition-colors uppercase font-medium tracking-wide">
                {g.label}
              </span>
            </label>
          ))}
        </div>
      </FilterAccordion>

      {/* CATEGORY */}
      <FilterAccordion title="Category">
        <div className="flex flex-col gap-3">
          {CATEGORIES.map((c) => (
            <label key={c.id} className="flex items-center gap-3 cursor-pointer group">
              <div
                className={`w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 transition-all ${
                  selectedCategory.includes(c.id)
                    ? "bg-citra-orange border-citra-orange"
                    : "border-ink/30 group-hover:border-ink"
                }`}
              >
                {selectedCategory.includes(c.id) && <Check className="w-3 h-3 text-ink stroke-[3]" />}
              </div>
              <input
                type="checkbox"
                checked={selectedCategory.includes(c.id)}
                onChange={() => toggleFilter(c.id, selectedCategory, setSelectedCategory)}
                className="sr-only"
              />
              <span className="text-body-sm text-ink/70 group-hover:text-ink transition-colors uppercase font-medium tracking-wide">
                {c.label}
              </span>
            </label>
          ))}
        </div>
      </FilterAccordion>

      {/* CLOTHING SIZE */}
      <FilterAccordion title="Clothing Size">
        <div className="flex flex-wrap gap-2">
          {CLOTHING_SIZES.map((s) => {
            const active = selectedSize.includes(s);
            return (
              <button
                key={s}
                onClick={() => toggleFilter(s, selectedSize, setSelectedSize)}
                className={`h-9 w-11 text-caption font-medium border rounded-full-2 transition-all font-dm-sans ${
                  active ? "bg-citra-orange text-ink border-citra-orange" : "bg-transparent text-ink/60 border-ink/20 hover:border-ink hover:text-ink"
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </FilterAccordion>

      {/* FOOTWEAR SIZE */}
      <FilterAccordion title="Footwear Size" defaultOpen={false}>
        <div className="flex flex-wrap gap-2">
          {FOOTWEAR_SIZES.map((s) => {
            const active = selectedSize.includes(s);
            return (
              <button
                key={s}
                onClick={() => toggleFilter(s, selectedSize, setSelectedSize)}
                className={`h-9 px-3 text-caption font-medium border rounded-full-2 transition-all font-dm-sans ${
                  active ? "bg-citra-orange text-ink border-citra-orange" : "bg-transparent text-ink/60 border-ink/20 hover:border-ink hover:text-ink"
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </FilterAccordion>

      {/* COLOR SWATCHES */}
      <FilterAccordion title="Color" defaultOpen={false}>
        <div className="flex flex-wrap gap-2.5">
          {FILTER_COLORS.map((c) => {
            const active = selectedColor.includes(c.name);
            return (
              <button
                key={c.name}
                onClick={() => toggleFilter(c.name, selectedColor, setSelectedColor)}
                className="relative w-9 h-9 rounded-full transition-transform hover:scale-110 active:scale-95"
                style={{
                  backgroundColor: c.variable,
                  border: active ? "3px solid var(--color-citra-orange)" : "2px solid rgba(7,6,7,0.2)",
                  outline: active ? "2px solid var(--color-cream-card)" : "none",
                  outlineOffset: "-4px",
                }}
                title={c.name}
              >
                {active && (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <Check className={`w-4 h-4 ${c.name === "Paper White" || c.name === "Hazard Yellow" || c.name === "Concrete Canvas" ? "text-ink" : "text-white"} stroke-[3]`} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </FilterAccordion>

      {/* PRICE RANGE */}
      <FilterAccordion title="Max Price">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-caption text-ink/50 font-medium uppercase tracking-wide">Up to</span>
            <span className="text-body-sm font-dm-sans text-citra-orange font-medium tabular-nums">
              ₹{maxPrice.toLocaleString("en-IN")}
            </span>
          </div>
          <input
            type="range"
            min="500"
            max="10000"
            step="500"
            value={maxPrice}
            onChange={(e) => { setMaxPrice(Number(e.target.value)); setVisibleCount(12); }}
            className="w-full"
            aria-label="Maximum price filter"
          />
          <div className="flex justify-between text-caption text-ink/35 font-medium">
            <span>₹500</span>
            <span>₹10,000</span>
          </div>
        </div>
      </FilterAccordion>

      {/* SORT BY */}
      <FilterAccordion title="Sort By">
        <select
          value={sortBy}
          onChange={(e) => { setSortBy(e.target.value); setVisibleCount(12); }}
          className="w-full border border-ink/20 rounded-full px-4 py-2.5 text-body-sm font-dm-sans bg-cream-card text-ink focus:outline-none focus:border-citra-orange transition-colors"
        >
          <option value="default">DEFAULT ORDER</option>
          <option value="price-asc">PRICE: LOW TO HIGH</option>
          <option value="price-desc">PRICE: HIGH TO LOW</option>
          <option value="name-asc">NAME: A–Z</option>
        </select>
      </FilterAccordion>
    </div>
  );

  return (
    <div style={{ maxWidth: "var(--page-max-width)", margin: "0 auto", padding: "0 40px 100px" }}>

      {/* ——— PAGE HEADER ——— */}
      <div className="py-16 border-b border-ink/10 mb-12">
        <span className="text-caption font-dm-sans text-ink/50 uppercase tracking-[0.2em] block mb-3">
          All Products
        </span>
        <h1 className="font-display text-ink tracking-wider" style={{ fontSize: "clamp(56px, 8vw, 96px)", lineHeight: 0.94 }}>
          THE CATALOG
        </h1>
        <p className="text-body-sm text-ink/55 mt-4 uppercase tracking-wide font-medium">
          Raw deliveries from Delhi to your doorstep.
        </p>
      </div>

      {/* ——— LAYOUT: SIDEBAR + GRID ——— */}
      <div className="flex gap-12 items-start">

        {/* ——— DESKTOP SIDEBAR (280px) ——— */}
        <aside
          className="hidden lg:block flex-shrink-0 sticky top-28"
          style={{ width: "280px" }}
          aria-label="Product filters"
        >
          <div className="bg-cream-card border border-ink/10 rounded-3xl-3 p-8">
            <FilterPanel />
          </div>
        </aside>

        {/* ——— MAIN PRODUCTS AREA ——— */}
        <section className="flex-1 min-w-0 space-y-8" aria-label="Product catalog">

          {/* Controls bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-cream-card rounded-3xl-2 border border-ink/10 px-6 py-4">
            <div className="flex items-center gap-4">
              {/* Mobile filter button */}
              <button
                onClick={() => setShowMobileFilters(true)}
                className="lg:hidden flex items-center gap-2 bg-ink text-paper-white px-4 py-2.5 rounded-full-2 text-caption font-dm-sans uppercase hover:bg-citra-orange hover:text-ink transition-all font-medium tracking-wide"
              >
                <Filter className="w-3.5 h-3.5" /> FILTERS
              </button>
              <span className="text-caption text-ink/50 font-medium uppercase tracking-wide">
                {Math.min(filteredProducts.length, visibleCount)} of {filteredProducts.length} products
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden md:block text-caption text-ink/40 uppercase tracking-wide font-medium">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-ink/20 rounded-full px-4 py-2 text-caption font-dm-sans bg-transparent text-ink focus:outline-none focus:border-citra-orange transition-colors font-medium"
              >
                <option value="default">DEFAULT</option>
                <option value="price-asc">PRICE ↑</option>
                <option value="price-desc">PRICE ↓</option>
                <option value="name-asc">NAME A–Z</option>
              </select>
            </div>
          </div>

          {/* Active filter pills */}
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2.5">
              {selectedGender.map((g) => (
                <span key={g} className="bg-hazard-yellow text-ink border border-ink/15 rounded-tags px-3.5 py-1.5 text-caption uppercase flex items-center gap-1.5 font-medium tracking-wide">
                  {g} <X className="w-3 h-3 cursor-pointer" onClick={() => toggleFilter(g, selectedGender, setSelectedGender)} />
                </span>
              ))}
              {selectedCategory.map((c) => (
                <span key={c} className="bg-hazard-yellow text-ink border border-ink/15 rounded-tags px-3.5 py-1.5 text-caption uppercase flex items-center gap-1.5 font-medium tracking-wide">
                  {c} <X className="w-3 h-3 cursor-pointer" onClick={() => toggleFilter(c, selectedCategory, setSelectedCategory)} />
                </span>
              ))}
              {selectedSize.map((s) => (
                <span key={s} className="bg-hazard-yellow text-ink border border-ink/15 rounded-tags px-3.5 py-1.5 text-caption uppercase flex items-center gap-1.5 font-medium tracking-wide">
                  SIZE {s} <X className="w-3 h-3 cursor-pointer" onClick={() => toggleFilter(s, selectedSize, setSelectedSize)} />
                </span>
              ))}
              {selectedColor.map((col) => (
                <span key={col} className="bg-hazard-yellow text-ink border border-ink/15 rounded-tags px-3.5 py-1.5 text-caption uppercase flex items-center gap-1.5 font-medium tracking-wide">
                  {col} <X className="w-3 h-3 cursor-pointer" onClick={() => toggleFilter(col, selectedColor, setSelectedColor)} />
                </span>
              ))}
              {maxPrice < 10000 && (
                <span className="bg-hazard-yellow text-ink border border-ink/15 rounded-tags px-3.5 py-1.5 text-caption uppercase flex items-center gap-1.5 font-medium tracking-wide">
                  UNDER ₹{maxPrice.toLocaleString("en-IN")} <X className="w-3 h-3 cursor-pointer" onClick={() => setMaxPrice(10000)} />
                </span>
              )}
              {tagParam && (
                <span className="bg-hazard-yellow text-ink border border-ink/15 rounded-tags px-3.5 py-1.5 text-caption uppercase flex items-center gap-1.5 font-medium tracking-wide">
                  {tagParam} <X className="w-3 h-3 cursor-pointer" onClick={() => router.replace("/shop")} />
                </span>
              )}
              <button
                onClick={resetFilters}
                className="bg-ink text-paper-white border border-ink rounded-tags px-3.5 py-1.5 text-caption uppercase flex items-center gap-1.5 font-medium tracking-wide hover:bg-citra-orange hover:text-ink hover:border-citra-orange transition-colors"
              >
                CLEAR ALL
              </button>
            </div>
          )}

          {/* Product grid */}
          {filteredProducts.length === 0 ? (
            <div className="bg-cream-card rounded-3xl-3 border border-ink/10 p-16 text-center select-none">
              <p className="text-heading font-display text-ink mb-3">NO PRODUCTS FOUND</p>
              <p className="text-body-sm text-ink/50 uppercase tracking-wide mb-8">Try widening your criteria or reset all filters.</p>
              <button
                onClick={resetFilters}
                className="bg-citra-orange text-ink font-dm-sans text-body-sm font-medium px-6 py-3 rounded-full-2 uppercase tracking-wide hover:opacity-90 transition-opacity"
              >
                RESET FILTERS
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.slice(0, visibleCount).map((product, idx) => (
                  <ProductCard key={product.id} product={product} index={idx} />
                ))}
              </div>

              {filteredProducts.length > visibleCount && (
                <div className="flex justify-center pt-8">
                  <button
                    onClick={() => setVisibleCount(visibleCount + 12)}
                    className="bg-citra-orange text-ink font-dm-sans text-body font-medium px-10 py-4 rounded-full-2 border border-ink/10 hover:opacity-90 active:scale-95 transition-all uppercase tracking-wide"
                  >
                    LOAD MORE ITEMS
                  </button>
                </div>
              )}
            </>
          )}

        </section>
      </div>

      {/* ——— MOBILE FILTERS SHEET ——— */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="Filter products">
          <div className="absolute inset-0 bg-ink/50" onClick={() => setShowMobileFilters(false)} />
          <div className="relative bg-cream-card w-[320px] max-w-full h-full p-8 overflow-y-auto z-10 flex flex-col border-r border-ink ml-auto">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
              <span className="text-subheading font-display text-ink tracking-wide">FILTERS</span>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="p-2 rounded-full border border-ink/20 text-ink hover:bg-citra-orange hover:text-ink hover:border-citra-orange transition-all"
                aria-label="Close filters"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1">
              <FilterPanel />
            </div>

            <div className="pt-6 space-y-3 border-t border-ink/10 mt-6">
              <button
                onClick={() => setShowMobileFilters(false)}
                className="w-full bg-citra-orange text-ink py-3.5 rounded-full-2 font-dm-sans font-medium uppercase tracking-wide text-body-sm border border-ink/10"
              >
                APPLY FILTERS ({filteredProducts.length})
              </button>
              <button
                onClick={() => { resetFilters(); setShowMobileFilters(false); }}
                className="w-full bg-transparent border border-ink text-ink py-3.5 rounded-full-2 font-dm-sans font-medium uppercase tracking-wide text-body-sm"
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
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 select-none">
          <p className="text-heading font-display text-ink animate-pulse tracking-wider">
            LOADING CATALOG...
          </p>
          <div className="flex gap-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full bg-citra-orange animate-bounce"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
