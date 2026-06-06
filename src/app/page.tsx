"use client";

import Link from "next/link";
import { ArrowRight, Truck, RotateCcw, ShieldCheck, Award, Sparkles } from "lucide-react";
import { PRODUCTS, getProductSvgUri } from "@/lib/mockData";
import ProductCard from "@/components/ProductCard";

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.tags.includes("best seller")).slice(0, 4);
  const newDropProduct = PRODUCTS.find((p) => p.id === "skk-001") || PRODUCTS[0];

  const categories = [
    { label: "MEN", sub: "Street Culture", href: "/shop?gender=men" },
    { label: "WOMEN", sub: "Chic Drops", href: "/shop?gender=women" },
    { label: "KIDS", sub: "Mini Fits", href: "/shop?gender=kids" },
    { label: "NEW DROP", sub: "Just Landed", href: "/shop?tag=new drop" },
    { label: "SALE", sub: "Select Deals", href: "/shop?tag=sale" },
  ];

  const trustItems = [
    { icon: <Truck className="w-6 h-6 stroke-[1.75]" />, title: "FREE SHIPPING", sub: "Above ₹999" },
    { icon: <RotateCcw className="w-6 h-6 stroke-[1.75]" />, title: "EASY RETURNS", sub: "30-Day Window" },
    { icon: <ShieldCheck className="w-6 h-6 stroke-[1.75]" />, title: "SECURE PAYMENTS", sub: "100% Safe" },
    { icon: <Award className="w-6 h-6 stroke-[1.75]" />, title: "100% AUTHENTIC", sub: "Verified Garments" },
    { icon: <Sparkles className="w-6 h-6 stroke-[1.75]" />, title: "HANDCRAFTED", sub: "Made in India" },
  ];

  return (
    <div>

      {/* ================================================================
          1. HERO SECTION
          ================================================================ */}
      <section aria-label="Hero" className="relative overflow-hidden">
        <div
          style={{ maxWidth: "var(--page-max-width)", margin: "0 auto", padding: "80px 40px 100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center"
        >

          {/* LEFT — Editorial Content (40%) */}
          <div className="lg:col-span-5 z-10 flex flex-col gap-8 select-none">

            {/* Eyebrow */}
            <div className="flex items-center gap-3">
              <span className="w-8 h-[2px] bg-citra-orange flex-shrink-0" />
              <span className="text-caption font-dm-sans text-ink/60 uppercase tracking-[0.2em]">
                Delhi Streetwear Culture · Drop 2026
              </span>
            </div>

            {/* Hero headline — responsive scale */}
            <div>
              <h1
                className="font-display text-ink leading-none tracking-wider"
                style={{
                  fontSize: "clamp(64px, 9vw, 120px)",
                  lineHeight: 0.92,
                  letterSpacing: "0.02em",
                }}
              >
                WEAR<br />
                WHAT<br />
                <span className="text-citra-orange">YOU ARE.</span>
              </h1>
            </div>

            {/* Description */}
            <p className="text-body text-ink/65 max-w-[380px] leading-relaxed font-medium">
              Not algorithm-driven. Not glossy. Raw, unapologetic print culture meets modern fashion drop culture. Grounded, real, and local.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Link
                href="/shop"
                className="bg-citra-orange text-ink font-dm-sans text-body font-medium px-8 py-4 rounded-full-2 hover:opacity-90 active:scale-95 transition-all uppercase flex items-center gap-2.5 border border-ink/10 tracking-wide"
              >
                SHOP COLLECTION <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </Link>
              <Link
                href="/about"
                className="bg-transparent text-ink font-dm-sans text-body font-medium px-8 py-4 rounded-full-2 border-2 border-ink hover:bg-ink hover:text-paper-white active:scale-95 transition-all uppercase tracking-wide"
              >
                OUR STORY
              </Link>
            </div>

            {/* Social proof strip */}
            <div className="flex items-center gap-6 pt-2 border-t border-ink/10">
              <div className="flex flex-col">
                <span className="text-heading-sm font-display text-ink">2000+</span>
                <span className="text-caption text-ink/50 uppercase tracking-wide font-medium">Styles</span>
              </div>
              <div className="w-px h-10 bg-ink/10" />
              <div className="flex flex-col">
                <span className="text-heading-sm font-display text-ink">3</span>
                <span className="text-caption text-ink/50 uppercase tracking-wide font-medium">Divisions</span>
              </div>
              <div className="w-px h-10 bg-ink/10" />
              <div className="flex flex-col">
                <span className="text-heading-sm font-display text-citra-orange">100%</span>
                <span className="text-caption text-ink/50 uppercase tracking-wide font-medium">Authentic</span>
              </div>
            </div>
          </div>

          {/* RIGHT — Halftone Hero Panel (60%) */}
          <div className="lg:col-span-7 relative flex items-center justify-center">
            {/* Main halftone panel */}
            <div
              className="relative w-full overflow-hidden border border-ink/10"
              style={{ borderRadius: "40px", height: "clamp(360px, 55vw, 600px)" }}
            >
              <svg width="100%" height="100%" className="absolute inset-0">
                <defs>
                  <pattern id="hero-dots" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse">
                    <circle cx="6" cy="6" r="2.8" fill="white" />
                  </pattern>
                  <linearGradient id="hero-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--color-citra-orange)" />
                    <stop offset="55%" stopColor="#d43800" />
                    <stop offset="100%" stopColor="var(--color-ion-violet)" />
                  </linearGradient>
                  <mask id="hero-dot-mask">
                    <rect width="100%" height="100%" fill="url(#hero-dots)" />
                  </mask>
                </defs>
                <rect width="100%" height="100%" fill="url(#hero-grad)" mask="url(#hero-dot-mask)" />
              </svg>

              {/* Catalog reference text overlay */}
              <div className="absolute top-8 left-8 text-paper-white select-none">
                <p className="font-display text-paper-white/15 uppercase tracking-widest" style={{ fontSize: "80px", lineHeight: 1 }}>01</p>
                <p className="text-caption font-dm-sans text-paper-white/40 uppercase tracking-[0.15em] mt-1">Drop 2026 · Delhi Market</p>
              </div>

              {/* Brand stamp — bottom right */}
              <div className="absolute bottom-8 right-8 text-right select-none">
                <p className="font-display text-citra-orange uppercase tracking-widest" style={{ fontSize: "clamp(28px, 3.5vw, 48px)", lineHeight: 1 }}>
                  RAW<br />STUFF
                </p>
                <p className="text-caption font-dm-sans text-paper-white/50 mt-1 uppercase tracking-wider">
                  Flat Printed · No Shadows
                </p>
              </div>

              {/* Decorative edition label */}
              <div className="absolute bottom-8 left-8 select-none">
                <div className="bg-paper-white/10 border border-paper-white/20 rounded-tags px-3 py-1.5">
                  <span className="text-caption font-dm-sans text-paper-white/70 uppercase tracking-widest">SKK-001</span>
                </div>
              </div>
            </div>

            {/* Floating product card — overlapping bottom-left */}
            <div
              className="absolute -bottom-6 -left-4 lg:-left-8 bg-cream-card border-2 border-ink rounded-3xl-2 p-4 w-56 z-20"
              style={{ transform: "rotate(-2deg)" }}
            >
              <div className="aspect-square w-full bg-concrete-canvas rounded-2xl overflow-hidden mb-3 flex items-center justify-center border border-ink/8">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getProductSvgUri(newDropProduct.imageGenType, newDropProduct.colors[0].hex)}
                  alt={newDropProduct.name}
                  className="object-contain w-full h-full p-3 select-none"
                />
              </div>
              <span className="bg-hazard-yellow text-ink text-caption px-2 py-0.5 rounded-tags uppercase font-medium tracking-wide block w-fit mb-2">
                {newDropProduct.category}
              </span>
              <p className="text-heading-sm font-display text-ink uppercase line-clamp-1 text-[18px]">
                {newDropProduct.name}
              </p>
              <p className="text-body-sm font-dm-sans text-ink mt-1">
                ₹{newDropProduct.price.toLocaleString("en-IN")}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ================================================================
          2. TRUST BAR
          ================================================================ */}
      <section aria-label="Trust indicators" style={{ padding: "0 40px 100px" }}>
        <div style={{ maxWidth: "var(--page-max-width)", margin: "0 auto" }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {trustItems.map((item, i) => (
              <div
                key={i}
                className="bg-cream-card rounded-3xl-3 border border-ink/10 p-6 flex flex-col items-start gap-3 hover:border-citra-orange/40 transition-colors duration-200"
              >
                <span className="text-citra-orange">{item.icon}</span>
                <div>
                  <p className="text-body-sm font-display text-ink uppercase tracking-wide leading-tight">{item.title}</p>
                  <p className="text-caption text-ink/50 font-medium mt-0.5">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          3. CATEGORY SECTION — Clean pill filters
          ================================================================ */}
      <section aria-label="Shop by category" className="bg-cream-card border-y border-ink/10">
        <div style={{ maxWidth: "var(--page-max-width)", margin: "0 auto", padding: "80px 40px" }}>

          {/* Section header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-caption font-dm-sans text-ink/50 uppercase tracking-[0.2em] block mb-3">Browse Collection</span>
              <h2 className="text-heading-lg font-display text-ink tracking-wider">
                CHOOSE YOUR VIBE
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-body-sm font-dm-sans text-ink/60 hover:text-citra-orange transition-colors flex items-center gap-1.5 uppercase tracking-wide font-medium"
            >
              VIEW ALL <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Category grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((cat, idx) => (
              <Link
                key={idx}
                href={cat.href}
                className="group relative bg-concrete-canvas rounded-3xl-3 border border-ink/10 p-6 flex flex-col justify-between min-h-[160px] hover:bg-ink hover:border-ink transition-all duration-250 overflow-hidden"
              >
                {/* Halftone corner detail */}
                <div className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-10 transition-opacity duration-300">
                  <svg width="100%" height="100%">
                    <pattern id={`cat-dots-${idx}`} width="8" height="8" patternUnits="userSpaceOnUse">
                      <circle cx="4" cy="4" r="1.5" fill="var(--color-citra-orange)" />
                    </pattern>
                    <rect width="100%" height="100%" fill={`url(#cat-dots-${idx})`} />
                  </svg>
                </div>

                <span className="text-caption font-dm-sans text-ink/50 group-hover:text-citra-orange/70 transition-colors uppercase tracking-[0.12em] font-medium">
                  {cat.sub}
                </span>

                <div className="flex items-end justify-between">
                  <span className="font-display text-ink group-hover:text-paper-white transition-colors leading-tight" style={{ fontSize: "clamp(22px, 2.5vw, 32px)" }}>
                    {cat.label}
                  </span>
                  <ArrowRight className="w-5 h-5 text-ink/30 group-hover:text-citra-orange group-hover:translate-x-1 transition-all duration-200" />
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* ================================================================
          4. FEATURED PRODUCTS — 4-column editorial grid
          ================================================================ */}
      <section aria-label="Featured products" style={{ padding: "100px 40px" }}>
        <div style={{ maxWidth: "var(--page-max-width)", margin: "0 auto" }}>

          {/* Section header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 pb-8 border-b border-ink/10">
            <div>
              <span className="text-caption font-dm-sans text-ink/50 uppercase tracking-[0.2em] block mb-3">Handpicked Selection</span>
              <h2 className="text-heading-lg font-display text-ink tracking-wider">
                FEATURED DROPS
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-body-sm font-dm-sans text-ink hover:text-citra-orange transition-colors flex items-center gap-1.5 uppercase tracking-wide font-medium underline underline-offset-4"
            >
              VIEW ALL DROPS <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 4-column product grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>

        </div>
      </section>

      {/* ================================================================
          5. STATS SECTION — 4 orange stat cards
          ================================================================ */}
      <section aria-label="Brand stats" className="bg-concrete-canvas">
        <div style={{ maxWidth: "var(--page-max-width)", margin: "0 auto", padding: "0 40px 100px" }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { label: "Curated Streetwear", value: "2000+", sub: "Unique Styles" },
              { label: "Select Divisions", value: "3", sub: "Categories" },
              { label: "India Delivery", value: "FREE", sub: "Above ₹999" },
              { label: "Returns Policy", value: "30-DAY", sub: "Easy Exchange" },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-citra-orange rounded-3xl-3 p-8 flex flex-col gap-4 border border-ink/10"
              >
                <span className="text-caption font-dm-sans text-paper-white/70 uppercase tracking-[0.15em] font-medium">{stat.label}</span>
                <div>
                  <span className="font-display text-paper-white leading-none block" style={{ fontSize: "clamp(40px, 4vw, 56px)" }}>
                    {stat.value}
                  </span>
                  <span className="text-body-sm text-paper-white/60 font-medium uppercase tracking-wide mt-1 block">{stat.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          6. EDITORIAL NEW DROP — Asymmetric feature section
          ================================================================ */}
      <section
        aria-label="New drop editorial"
        className="relative overflow-hidden"
        style={{ padding: "0 40px 120px" }}
      >
        <div style={{ maxWidth: "var(--page-max-width)", margin: "0 auto" }}>
          <div className="relative bg-cream-card rounded-3xl-3 border border-ink/15 overflow-hidden">

            {/* Background halftone pattern */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
              <svg width="100%" height="100%">
                <pattern id="editorial-dots" width="24" height="24" patternUnits="userSpaceOnUse">
                  <circle cx="12" cy="12" r="4" fill="var(--color-ink)" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#editorial-dots)" />
              </svg>
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-0">

              {/* LEFT — Copy block */}
              <div className="p-12 lg:p-16 flex flex-col justify-center gap-8">
                <div>
                  <span className="bg-citra-orange text-paper-white text-caption font-dm-sans font-medium px-3 py-1.5 rounded-tags uppercase tracking-wide inline-block mb-6">
                    EXCLUSIVE DROPS
                  </span>
                  <h2
                    className="font-display text-ink leading-none tracking-wider"
                    style={{ fontSize: "clamp(56px, 7vw, 96px)" }}
                  >
                    NEW<br />
                    <span className="text-citra-orange">DROP</span>
                  </h2>
                </div>

                <p className="text-body text-ink/65 max-w-sm leading-relaxed font-medium">
                  Explore our flagship heavy-grade hoodie drop. Tightly knit cotton fleece — designed, stamped, and print-finished locally. Offset proportions, real details.
                </p>

                <div className="flex flex-wrap gap-4">
                  <Link
                    href={`/product/${newDropProduct.id}`}
                    className="bg-ink text-paper-white font-dm-sans text-body font-medium px-8 py-4 rounded-full-2 hover:bg-citra-orange hover:text-ink active:scale-95 transition-all uppercase tracking-wide flex items-center gap-2"
                  >
                    BUY FLAGSHIP DROP <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </Link>
                </div>

                {/* Product quick-info */}
                <div className="flex items-center gap-6 pt-4 border-t border-ink/10">
                  <div>
                    <span className="text-heading-sm font-display text-ink">₹{newDropProduct.price.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {newDropProduct.sizes.slice(0, 5).map((s) => (
                      <span key={s} className="text-caption border border-ink/20 px-2 py-0.5 rounded-full font-dm-sans font-medium text-ink/60 uppercase">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* RIGHT — Product visual */}
              <div className="relative bg-concrete-canvas flex items-center justify-center p-12 lg:p-16 border-t lg:border-t-0 lg:border-l border-ink/10">
                <div
                  className="relative w-full max-w-xs bg-cream-card border-2 border-ink rounded-3xl-3 p-6 hover:rotate-0 transition-transform duration-300"
                  style={{ transform: "rotate(2deg)" }}
                >
                  <div className="aspect-square w-full bg-concrete-canvas rounded-2xl overflow-hidden mb-4 flex items-center justify-center border border-ink/8">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={getProductSvgUri(newDropProduct.imageGenType, newDropProduct.colors[0].hex)}
                      alt={newDropProduct.name}
                      className="object-contain w-full h-full p-4 select-none"
                    />
                  </div>

                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="tag mb-2 block">
                        {newDropProduct.category}
                      </span>
                      <h3 className="text-heading-sm font-display text-ink uppercase line-clamp-2 leading-tight">
                        {newDropProduct.name}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-ink/10">
                    <span className="text-subheading font-dm-sans text-ink font-medium">
                      ₹{newDropProduct.price.toLocaleString("en-IN")}
                    </span>
                    <Link
                      href={`/product/${newDropProduct.id}`}
                      className="bg-citra-orange text-ink font-dm-sans text-caption font-medium px-4 py-2 rounded-full-2 hover:opacity-90 transition-opacity uppercase tracking-wide"
                    >
                      GRAB IT
                    </Link>
                  </div>
                </div>

                {/* Corner catalog number */}
                <div className="absolute top-6 right-8 text-right select-none opacity-20">
                  <span className="font-display text-ink" style={{ fontSize: "64px", lineHeight: 1 }}>02</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
