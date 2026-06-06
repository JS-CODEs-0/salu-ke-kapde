"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="space-y-20 max-w-(--page-max-width) mx-auto px-4 select-none pt-4">
      
      {/* 1. Page Header */}
      <div className="border-b border-ink/20 pb-6">
        <h1 className="text-display font-display text-ink tracking-wider mb-2">
          OUR STORY
        </h1>
        <p className="text-body-sm text-ink/70 uppercase">
          HOW A CHANDNI CHOWK GRID BECAME A STREETWEAR LABEL.
        </p>
      </div>

      {/* 2. Editorial Layout Column Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Side: Editorial Column */}
        <div className="lg:col-span-7 space-y-8 text-body leading-relaxed text-ink/90 font-medium">
          <p className="text-subheading text-ink font-bold uppercase">
            WE ARE NOT AN ALGORITHM. WE DO NOT DESIGN FOR THE META-OPTIMIZED FEEDS.
          </p>
          <p>
            Salu Ke Kapde was born in the narrow, chaotic corridors of Chandni Chowk, Delhi. It began as a small print run of 50 screen-printed heavy t-shirts, dried on the roof of a small textile shop. We wanted to make garments that felt like they had weight — clothing that stood up on its own, with seams that weren&apos;t rushed and ink that actually smelled like printer ink.
          </p>
          <p>
            We draw inspiration from 90s xerox zine culture, skate print-sheets, hazard warnings, and the unapologetic confidence of street market vendors who scream their prices. Our design language is brutalist, flat, and printed. We use no shadows. We use no gradients. We only use citra orange to highlight what is active.
          </p>
          <p>
            Every garment in our catalog is built with loopback cotton fleece and heavyweight combed cotton. We design, weave, and print locally. Salu Ke Kapde is Delhi streetwear, made for people who dress for themselves.
          </p>
        </div>

        {/* Right Side: Big Editorial Pull Quote */}
        <div className="lg:col-span-5 bg-citra-orange text-paper-white rounded-3xl-3 p-8 border border-ink/10 flex flex-col justify-between min-h-[350px]">
          <span className="text-caption font-dm-sans text-paper-white/60 tracking-widest uppercase block mb-8">
            SALU MANIFESTO // 01
          </span>
          <blockquote className="text-heading font-display text-paper-white leading-none uppercase tracking-wide mb-8">
            &quot;WEAR WHAT YOU ARE. IF YOU DON&apos;T KNOW WHO YOU ARE, WEAR SOMETHING HEAVY SO YOU AT LEAST REMEMBER YOU EXIST.&quot;
          </blockquote>
          <span className="text-caption font-dm-sans text-paper-white/85 font-bold uppercase block text-right">
            — THE CHANDNI CHOWK TEAM
          </span>
        </div>

      </section>

      {/* 3. Mid-Page Halftone Accent Strip */}
      <section className="w-full">
        <div className="relative bg-cream-card rounded-3xl-3 border border-ink/20 p-12 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden">
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <svg width="100%" height="100%">
              <pattern id="about-dots" width="15" height="15" patternUnits="userSpaceOnUse">
                <circle cx="7.5" cy="7.5" r="2" fill="var(--color-ink)"/>
              </pattern>
              <rect width="100%" height="100%" fill="url(#about-dots)"/>
            </svg>
          </div>
          <div className="z-10">
            <h3 className="text-heading-lg font-display text-ink leading-none mb-2 uppercase">100% RAW COTTON</h3>
            <p className="text-body-sm text-ink/75 uppercase font-semibold">ALL CLOTHING SOURCE MATERIALS ARE WEAVED LOCALLY.</p>
          </div>
          <Link
            href="/shop"
            className="z-10 bg-citra-orange text-ink font-dm-sans text-body font-medium px-8 py-3 rounded-full-2 border border-ink/10 hover:opacity-90 active:scale-95 transition-all uppercase flex items-center gap-2"
          >
            DISCOVER THE LATEST DROP <ArrowRight className="w-5 h-5 stroke-[2.5]" />
          </Link>
        </div>
      </section>

    </div>
  );
}
