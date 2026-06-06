"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Truck, RotateCcw, ShieldCheck, Award, Sparkles } from "lucide-react";
import { PRODUCTS, getProductSvgUri } from "@/lib/mockData";
import ProductCard from "@/components/ProductCard";

export default function HomePage() {
  // Get first 4 products for featured section
  const featuredProducts = PRODUCTS.filter(p => p.tags.includes("best seller")).slice(0, 4);
  
  // Flagship product for New Drop editorial overlap (Salu Heavy Oversized Hoodie)
  const newDropProduct = PRODUCTS.find(p => p.id === "skk-001") || PRODUCTS[0];

  const categories = [
    { label: "MEN", tag: "STREET", href: "/shop?gender=men" },
    { label: "WOMEN", tag: "CHIC", href: "/shop?gender=women" },
    { label: "KIDS", tag: "MINI", href: "/shop?gender=kids" },
    { label: "NEW DROP", tag: "HOT", href: "/shop?tag=new drop" },
    { label: "SALE", tag: "DEALS", href: "/shop?tag=sale" }
  ];

  return (
    <div className="space-y-20 max-w-(--page-max-width) mx-auto px-4 overflow-hidden">
      
      {/* 1. HERO SECTION (Full-bleed feeling) */}
      <section className="relative w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8">
        
        {/* Left/Top Content Column */}
        <div className="lg:col-span-7 z-10 flex flex-col justify-center select-none">
          <span className="text-caption font-dm-sans bg-hazard-yellow text-ink border border-ink/20 px-3 py-1 rounded-tags w-fit mb-6 uppercase tracking-wider">
            DELHI STREETWEAR CULTURE
          </span>
          <h1 className="text-display-xl font-display text-ink leading-display-xl tracking-tracking-display-xl mb-6">
            WEAR WHAT<br />YOU ARE.
          </h1>
          <p className="text-subheading text-ink/80 max-w-md mb-8">
            This is not an algorithm-driven design. This is raw, unapologetic, printed zine culture meets modern fashion drop culture. Grounded, real, and local.
          </p>
          <div className="flex gap-4">
            <Link
              href="/shop"
              className="bg-citra-orange text-ink font-dm-sans text-body font-medium px-8 py-3 rounded-full-2 hover:opacity-90 active:scale-95 transition-all uppercase flex items-center gap-2 border border-ink/10"
            >
              SHOP COLLECTION <ArrowRight className="w-5 h-5 stroke-[2.5]" />
            </Link>
            <Link
              href="/about"
              className="bg-transparent text-ink font-dm-sans text-body font-medium px-8 py-3 rounded-full-2 border border-ink hover:bg-ink hover:text-paper-white active:scale-95 transition-all uppercase"
            >
              OUR STORY
            </Link>
          </div>
        </div>

        {/* Right/Bottom Halftone Panel Column */}
        <div className="lg:col-span-5 relative w-full flex items-center justify-center">
          {/* Halftone SVG Panel from Specs */}
          <div className="w-full relative z-0">
            <svg width="100%" height="450" style={{ borderRadius: "40px", overflow: "hidden" }} className="border border-ink/20">
              <defs>
                <pattern id="dots" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                  <circle cx="5" cy="5" r="2.5" fill="white" />
                </pattern>
                <linearGradient id="halftone-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--color-citra-orange)" />
                  <stop offset="100%" stopColor="var(--color-ion-violet)" />
                </linearGradient>
                <mask id="dot-mask">
                  <rect width="100%" height="100%" fill="url(#dots)" />
                </mask>
              </defs>
              {/* Halftone background art */}
              <rect width="100%" height="100%" fill="url(#halftone-grad)" mask="url(#dot-mask)" />
            </svg>
            
            {/* Embedded raw overlay text mimicking print catalog */}
            <div className="absolute top-8 left-8 text-paper-white select-none">
              <p className="text-display font-display leading-none opacity-20">SKK-01</p>
              <p className="text-caption font-dm-sans opacity-45">DROP 2026 / DELHI MARKET</p>
            </div>
            
            <div className="absolute bottom-8 right-8 text-paper-white text-right select-none">
              <p className="text-heading font-display tracking-widest leading-none text-citra-orange">RAW STUFF</p>
              <p className="text-caption font-dm-sans opacity-70">FLAT PRINTED NO SHADOWS</p>
            </div>
          </div>
        </div>

      </section>

      {/* 2. TRUST/LOGO STRIP (Additions from DESIGN.md) */}
      <section className="w-full">
        <div className="bg-white rounded-3xl-3 border border-ink/20 flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-ink/20 py-8 px-6 w-full justify-between items-center select-none">
          <div className="flex items-center gap-4 py-4 md:py-0 px-6 w-full justify-center">
            <Truck className="w-6 h-6 text-citra-orange stroke-[2]" />
            <span className="text-subheading font-display tracking-wide text-ink">FREE SHIPPING ABOVE ₹999</span>
          </div>
          <div className="flex items-center gap-4 py-4 md:py-0 px-6 w-full justify-center">
            <RotateCcw className="w-6 h-6 text-citra-orange stroke-[2]" />
            <span className="text-subheading font-display tracking-wide text-ink">EASY 30-DAY RETURNS</span>
          </div>
          <div className="flex items-center gap-4 py-4 md:py-0 px-6 w-full justify-center">
            <ShieldCheck className="w-6 h-6 text-citra-orange stroke-[2]" />
            <span className="text-subheading font-display tracking-wide text-ink">SECURE PAYMENTS</span>
          </div>
          <div className="flex items-center gap-4 py-4 md:py-0 px-6 w-full justify-center">
            <Award className="w-6 h-6 text-citra-orange stroke-[2]" />
            <span className="text-subheading font-display tracking-wide text-ink">100% AUTHENTIC GARMENTS</span>
          </div>
          <div className="flex items-center gap-4 py-4 md:py-0 px-6 w-full justify-center">
            <Sparkles className="w-6 h-6 text-citra-orange stroke-[2]" />
            <span className="text-subheading font-display tracking-wide text-ink">HANDCRAFTED IN INDIA</span>
          </div>
        </div>
      </section>

      {/* 3. CATEGORY STRIP */}
      <section className="space-y-6">
        <h2 className="text-heading-lg font-display text-ink tracking-wider">
          CHOOSE YOUR VIBE
        </h2>
        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-ink/30 scrollbar-track-transparent">
          {categories.map((cat, idx) => (
            <Link
              key={idx}
              href={cat.href}
              className="flex-shrink-0 bg-cream-card rounded-3xl-3 border border-ink/20 p-8 w-64 flex flex-col justify-between hover:border-citra-orange transition-colors group cursor-pointer"
            >
              <span className="bg-hazard-yellow text-ink text-caption font-dm-sans font-normal px-2.5 py-0.5 rounded-tags w-fit border border-ink/10 uppercase select-none mb-12">
                {cat.tag}
              </span>
              <div className="flex justify-between items-end">
                <span className="text-heading font-display text-ink group-hover:text-citra-orange transition-colors">
                  {cat.label}
                </span>
                <ArrowRight className="w-6 h-6 text-ink group-hover:text-citra-orange group-hover:translate-x-1 transition-all" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS (4-column grid) */}
      <section className="space-y-8">
        <div className="flex justify-between items-end border-b border-ink/20 pb-4">
          <h2 className="text-heading-lg font-display text-ink tracking-wider">
            FEATURED DROPS
          </h2>
          <Link href="/shop" className="text-body-sm font-dm-sans font-medium text-ink hover:text-citra-orange underline flex items-center gap-1">
            VIEW ALL PRODUCT DROPS <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      </section>

      {/* 5. STATS STRIP (4-up grid layout) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-citra-orange rounded-3xl-3 p-6 text-paper-white flex flex-col justify-between h-40 border border-ink/10">
          <span className="text-body-sm font-dm-sans text-paper-white uppercase tracking-wider">CURATED streetwear</span>
          <span className="text-heading font-display text-paper-white">2000+ STYLES</span>
        </div>
        <div className="bg-citra-orange rounded-3xl-3 p-6 text-paper-white flex flex-col justify-between h-40 border border-ink/10">
          <span className="text-body-sm font-dm-sans text-paper-white uppercase tracking-wider">SELECT DIVISIONS</span>
          <span className="text-heading font-display text-paper-white">3 CATEGORIES</span>
        </div>
        <div className="bg-citra-orange rounded-3xl-3 p-6 text-paper-white flex flex-col justify-between h-40 border border-ink/10">
          <span className="text-body-sm font-dm-sans text-paper-white uppercase tracking-wider">DELIVERY IN INDIA</span>
          <span className="text-heading font-display text-paper-white">FREE OVER ₹999</span>
        </div>
        <div className="bg-citra-orange rounded-3xl-3 p-6 text-paper-white flex flex-col justify-between h-40 border border-ink/10">
          <span className="text-body-sm font-dm-sans text-paper-white uppercase tracking-wider">RETURNS ASSURANCE</span>
          <span className="text-heading font-display text-paper-white">EASY 30-DAY</span>
        </div>
      </section>

      {/* 6. EDITORIAL NEW DROP SECTION (Asymmetric layout) */}
      <section className="relative bg-cream-card rounded-3xl-3 border border-ink/20 p-8 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-12 select-none overflow-hidden">
        
        {/* Halftone Dot Art in Background */}
        <div className="absolute top-0 right-0 w-80 h-full opacity-5 pointer-events-none">
          <svg width="100%" height="100%">
            <pattern id="section-dots" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="3" fill="var(--color-ink)"/>
            </pattern>
            <rect width="100%" height="100%" fill="url(#section-dots)"/>
          </svg>
        </div>

        {/* Left Column: Asymmetric Overlapping Text */}
        <div className="w-full lg:w-1/2 z-10 flex flex-col justify-center">
          <span className="bg-citra-orange text-paper-white text-caption font-dm-sans font-normal px-3 py-1 rounded-tags w-fit border border-ink/10 uppercase mb-4 tracking-wider">
            EXCLUSIVE DROPS
          </span>
          <h2 className="text-display font-display text-ink leading-display tracking-tracking-display mb-6">
            NEW<br />
            <span className="text-citra-orange">DROP</span>
          </h2>
          <p className="text-subheading text-ink/80 max-w-sm mb-8 font-medium">
            Explore our flagship heavy-grade hoodie drop. Tightly knit cotton fleece designed, stamped, and print-finished locally. Offset proportions, real details.
          </p>
          <Link
            href={`/product/${newDropProduct.id}`}
            className="bg-ink text-paper-white font-dm-sans text-body font-medium px-8 py-3 rounded-full-2 hover:bg-citra-orange hover:text-ink active:scale-95 transition-all uppercase w-fit"
          >
            BUY FLAGSHIP DROPS
          </Link>
        </div>

        {/* Right Column: Overlapping product image card */}
        <div className="w-full lg:w-1/2 flex justify-center items-center relative z-10 mt-6 lg:mt-0">
          <div className="relative transform rotate-2 hover:rotate-0 transition-transform duration-300 w-full max-w-sm bg-cream-card border-2 border-ink p-6 rounded-3xl-3 shadow-none">
            <div className="aspect-video w-full bg-concrete-canvas border border-ink/10 rounded-2xl overflow-hidden mb-4 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getProductSvgUri(newDropProduct.imageGenType, newDropProduct.colors[0].hex)}
                alt={newDropProduct.name}
                className="object-contain w-full h-full p-2 select-none"
              />
            </div>
            <span className="bg-hazard-yellow text-ink text-caption font-dm-sans font-normal px-2.5 py-0.5 rounded-tags w-fit border border-ink/10 uppercase mb-3 block">
              {newDropProduct.category}
            </span>
            <h3 className="text-heading-sm font-display text-ink mb-1 uppercase">
              {newDropProduct.name}
            </h3>
            <div className="flex justify-between items-center mt-3">
              <span className="text-subheading font-dm-sans text-ink">
                ₹{newDropProduct.price.toLocaleString("en-IN")}
              </span>
              <Link 
                href={`/product/${newDropProduct.id}`} 
                className="bg-citra-orange text-ink font-dm-sans text-body-sm font-medium px-4 py-1.5 rounded-full-2 hover:opacity-90 transition-opacity uppercase"
              >
                GRAB DROP
              </Link>
            </div>
          </div>
        </div>

      </section>
      
    </div>
  );
}
