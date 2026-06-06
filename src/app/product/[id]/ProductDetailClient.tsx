"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Heart, ShoppingBag, ArrowLeft, Star, HelpCircle } from "lucide-react";
import { PRODUCTS, getProductSvgUri, Product } from "@/lib/mockData";
import { useStore } from "@/lib/store";
import ProductCard from "@/components/ProductCard";
import Accordion from "@/components/Accordion";
import SizeGuideModal from "@/components/SizeGuideModal";
import React from "react";

interface Props {
  id: string;
}

export default function ProductDetailClient({ id }: Props) {
  const router = useRouter();

  // Store actions/states
  const products = useStore((state) => state.products);
  const addToCart = useStore((state) => state.addToCart);
  const toggleWishlist = useStore((state) => state.toggleWishlist);
  const wishlist = useStore((state) => state.wishlist);
  const isHydrated = useStore((state) => state.isHydrated);

  // Find product
  const product = products.find((p) => p.id === id);

  // States
  const [selectedColor, setSelectedColor] = useState<{ name: string; hex: string } | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);
  const [activeThumbIndex, setActiveThumbIndex] = useState<number>(0);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState<boolean>(false);
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({});

  // Set default swatch & size once product is loaded
  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0]);
      setSelectedSize(product.sizes[0] || "");
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-4 select-none">
        <h1 className="text-display font-display text-ink mb-4">PRODUCT NOT FOUND</h1>
        <button
          onClick={() => router.push("/shop")}
          className="bg-citra-orange text-ink font-dm-sans text-body font-medium px-6 py-2.5 rounded-full-2 border border-ink/10 hover:opacity-90 active:scale-95 transition-all uppercase"
        >
          BACK TO SHOP
        </button>
      </div>
    );
  }

  const isInWishlist = isHydrated && wishlist.includes(product.id);
  const activeColor = selectedColor || product.colors[0];

  // Helper to handle adding to cart
  const handleAddToCart = () => {
    if (!activeColor) return;
    addToCart({
      product,
      selectedSize,
      selectedColor: activeColor,
      quantity,
    });
  };

  // Image Zoom calculation on hover
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: "scale(1.8)",
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({
      transform: "scale(1)",
      transformOrigin: "center center",
    });
  };

  // Multiple view templates (Angles)
  const productAngles = [
    { label: "FRONT VIEW", suffix: "front" },
    { label: "BACK VIEW", suffix: "back" },
    { label: "DETAIL SHOT", suffix: "detail" },
    { label: "LABEL CLOSE-UP", suffix: "label" },
  ];

  // Filter 4 related products
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // If not enough related in category, fill with featured
  if (relatedProducts.length < 4) {
    const ids = new Set(relatedProducts.map((p) => p.id));
    const extra = products
      .filter((p) => p.id !== product.id && !ids.has(p.id))
      .slice(0, 4 - relatedProducts.length);
    relatedProducts.push(...extra);
  }

  // Type for Size Guide
  const isShoes = product.category === "footwear";

  return (
    <div className="space-y-16 max-w-(--page-max-width) mx-auto px-4 select-none pt-4">
      {/* Back Link */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-body-sm font-dm-sans font-medium text-ink/70 hover:text-ink hover:gap-1.5 transition-all uppercase"
      >
        <ArrowLeft className="w-4 h-4 stroke-[2.5]" /> BACK TO PREVIOUS
      </button>

      {/* Main product card layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* ================= LEFT COLUMN: IMAGES GALLERY ================= */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Display Image Container with Hover Zoom */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="aspect-video md:aspect-[4/3] w-full bg-cream-card rounded-3xl-3 border border-ink/20 overflow-hidden relative flex items-center justify-center cursor-zoom-in"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={getProductSvgUri(product.imageGenType, activeColor?.hex || "#f7f6f2")}
              alt={`${product.name} - Display`}
              className="object-contain w-full h-full p-8 transition-transform duration-100 ease-out select-none"
              style={zoomStyle}
            />

            {/* Float angle badge */}
            <span className="absolute bottom-6 left-6 bg-ink text-paper-white text-caption font-dm-sans px-3 py-1 rounded-tags border border-paper-white/10 uppercase font-medium">
              {productAngles[activeThumbIndex].label}
            </span>
          </div>

          {/* Thumbnails strip below */}
          <div className="grid grid-cols-4 gap-4">
            {productAngles.map((angle, idx) => {
              const isActive = activeThumbIndex === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveThumbIndex(idx)}
                  className={`aspect-video bg-cream-card rounded-2xl border transition-all overflow-hidden flex items-center justify-center p-2 cursor-pointer ${
                    isActive
                      ? "border-citra-orange border-2"
                      : "border-ink/20 hover:border-ink"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getProductSvgUri(product.imageGenType, activeColor?.hex || "#f7f6f2")}
                    alt={`Thumbnail ${idx}`}
                    className={`object-contain w-full h-full select-none ${
                      idx === 1 ? "scale-x-[-1]" : idx === 2 ? "rotate-90" : idx === 3 ? "scale-[0.85]" : ""
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* ================= RIGHT COLUMN: DETAILS & FORMS ================= */}
        <div className="lg:col-span-5 bg-cream-card border border-ink/20 rounded-3xl-3 p-8 space-y-8">
          {/* Header titles */}
          <div>
            <span className="text-caption font-dm-sans text-citra-orange font-medium uppercase tracking-wider block mb-2">
              SALU DIVISION — {product.category}
            </span>
            <h1 className="text-[48px] font-display text-ink leading-[0.94] tracking-wide mb-3 uppercase">
              {product.name}
            </h1>

            {/* Star ratings */}
            <div className="flex items-center gap-1.5 mb-2">
              <div className="flex text-citra-orange">
                <Star className="w-4 h-4 fill-citra-orange" />
                <Star className="w-4 h-4 fill-citra-orange" />
                <Star className="w-4 h-4 fill-citra-orange" />
                <Star className="w-4 h-4 fill-citra-orange" />
                <Star className="w-4 h-4 fill-citra-orange" />
              </div>
              <span className="text-caption text-ink/60 font-medium">5.0 (42 REVIEWS)</span>
            </div>

            {/* Price */}
            <div className="text-2xl font-bold font-dm-sans text-ink">
              ₹{product.price.toLocaleString("en-IN")}
            </div>
          </div>

          {/* Color swatch selector */}
          <div className="space-y-3">
            <span className="text-body-sm font-display text-ink uppercase tracking-wide block">
              COLOR SWATCH:{" "}
              <span className="text-citra-orange font-dm-sans font-bold">{activeColor?.name}</span>
            </span>
            <div className="flex gap-3">
              {product.colors.map((col, idx) => {
                const isActive = activeColor?.name === col.name;
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedColor(col);
                      setActiveThumbIndex(0);
                    }}
                    className="w-10 h-10 rounded-full border border-ink/20 relative cursor-pointer hover:scale-105 transition-transform"
                    style={{
                      backgroundColor: col.hex,
                      border: isActive
                        ? "2px solid var(--color-citra-orange)"
                        : "1px solid var(--color-ink)",
                    }}
                    title={col.name}
                  >
                    {isActive && (
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            col.name === "Paper White" ? "bg-ink" : "bg-white"
                          }`}
                        />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size selector */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-body-sm font-display text-ink uppercase tracking-wide">
                SELECT SIZE
              </span>
              <button
                onClick={() => setIsSizeGuideOpen(true)}
                className="text-caption font-dm-sans text-ink/70 hover:text-citra-orange underline flex items-center gap-1 cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5" /> SIZE GUIDE
              </button>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {product.sizes.map((sz) => {
                const isActive = selectedSize === sz;
                return (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`h-10 px-4 text-caption font-bold border rounded-full-2 transition-all cursor-pointer ${
                      isActive
                        ? "bg-citra-orange text-paper-white border-citra-orange"
                        : "bg-transparent text-ink border-ink/30 hover:border-ink"
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity Selector & Stock Info */}
          <div className="space-y-3 pt-4 border-t border-ink/10">
            <span className="text-body-sm font-display text-ink uppercase tracking-wide block">
              QUANTITY
            </span>
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-ink rounded-full bg-white overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 hover:bg-ink/5 text-ink font-bold text-body cursor-pointer"
                >
                  -
                </button>
                <input
                  type="text"
                  readOnly
                  value={quantity}
                  className="w-12 text-center text-body-sm font-bold border-0 bg-transparent text-ink outline-none"
                />
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="px-4 py-2 hover:bg-ink/5 text-ink font-bold text-body cursor-pointer"
                >
                  +
                </button>
              </div>
              <span className="text-caption text-ink/50 font-medium uppercase">
                {product.stock} ITEMS AVAILABLE IN DELHI WAREHOUSE
              </span>
            </div>
          </div>

          {/* Actions CTA buttons */}
          <div className="space-y-3 pt-4 border-t border-ink/10">
            {/* Add to Cart button (Citra Orange filled) */}
            <button
              onClick={handleAddToCart}
              className="w-full bg-citra-orange text-ink font-dm-sans text-body font-medium py-3 rounded-full-2 border border-ink/10 hover:opacity-90 active:scale-[0.98] transition-all uppercase flex items-center justify-center gap-2 cursor-pointer select-none"
            >
              <ShoppingBag className="w-5 h-5 stroke-[2]" /> ADD TO CART BAG
            </button>

            {/* Add to Wishlist (Ghost button) */}
            <button
              onClick={() => toggleWishlist(product.id)}
              className="w-full bg-transparent border border-ink text-ink font-dm-sans text-body font-medium py-3 rounded-full-2 hover:bg-ink hover:text-paper-white active:scale-[0.98] transition-all uppercase flex items-center justify-center gap-2 cursor-pointer select-none"
            >
              <Heart
                className={`w-5 h-5 stroke-[2] ${
                  isInWishlist ? "fill-citra-orange text-citra-orange stroke-citra-orange" : ""
                }`}
              />
              {isInWishlist ? "WISHLISTED" : "ADD TO WISHLIST"}
            </button>
          </div>

          {/* Accordion list */}
          <div className="pt-4 border-t border-ink/10">
            <Accordion title="PRODUCT DESCRIPTION" defaultOpen={true}>
              <p className="mb-3 leading-relaxed">{product.description}</p>
              <ul className="list-disc pl-4 space-y-1.5 uppercase text-[11px] tracking-wide text-ink/75 font-semibold">
                <li>Heavyweight 100% Cotton construction</li>
                <li>Preshrunk &amp; double-stitch structured</li>
                <li>Delhi streetwear signature print labels</li>
                <li>Ethically manufactured in India</li>
              </ul>
            </Accordion>

            <Accordion title="SHIPPING & LOGISTICS">
              <p className="leading-relaxed mb-2">
                All garments are shipped directly from our warehouse in Chandni Chowk, Delhi.
              </p>
              <ul className="list-disc pl-4 space-y-1 text-[11px] uppercase font-semibold text-ink/75">
                <li>DELHI NCR: Same-day or 24-hour delivery.</li>
                <li>METRO CITIES: 2-3 working days.</li>
                <li>REST OF INDIA: 3-5 working days.</li>
                <li>Free shipping applies on all orders above ₹999.</li>
              </ul>
            </Accordion>

            <Accordion title="RETURNS & EXCHANGES POLICY">
              <p className="leading-relaxed mb-2">
                We accept returns and size exchanges within 30 days of delivery. No questions asked.
              </p>
              <ul className="list-disc pl-4 space-y-1 text-[11px] uppercase font-semibold text-ink/75">
                <li>Garment must be unworn with original tags attached.</li>
                <li>Reverse pickup is arranged free of charge.</li>
                <li>Exchanges are processed immediately based on stock.</li>
                <li>Refunds go directly back to your payment mode.</li>
              </ul>
            </Accordion>
          </div>
        </div>
      </div>

      {/* ================= BELOW FOLD: RECOMMENDED ITEMS ================= */}
      <section className="space-y-8 pt-12 border-t border-ink/10">
        <h2 className="text-heading-lg font-display text-ink tracking-wider uppercase">
          YOU MIGHT ALSO LIKE
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((p, idx) => (
            <ProductCard key={p.id} product={p} index={idx} />
          ))}
        </div>
      </section>

      {/* Size Guide Modal Overlay */}
      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
        categoryType={isShoes ? "footwear" : "clothing"}
      />
    </div>
  );
}
