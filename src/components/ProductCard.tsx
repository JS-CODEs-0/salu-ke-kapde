"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ShoppingBag } from "lucide-react";
import { Product, getProductSvgUri } from "@/lib/mockData";
import { useStore } from "@/lib/store";

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const toggleWishlist = useStore((state) => state.toggleWishlist);
  const wishlist = useStore((state) => state.wishlist);
  const addToCart = useStore((state) => state.addToCart);
  const isHydrated = useStore((state) => state.isHydrated);

  const isInWishlist = isHydrated && wishlist.includes(product.id);
  const primaryColor = product.colors[0];

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      product,
      selectedSize: product.sizes[0],
      selectedColor: product.colors[0],
      quantity: 1,
    });
  };

  const isNew = product.tags.includes("new drop");
  const isSale = product.tags.includes("sale");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: [0.25, 0.1, 0.25, 1] }}
      className="group relative flex flex-col bg-cream-card rounded-3xl-3 border border-ink/10 overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* ——— IMAGE AREA ——— */}
      <div className="relative aspect-square w-full bg-concrete-canvas overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={getProductSvgUri(product.imageGenType, primaryColor.hex)}
          alt={product.name}
          className="object-contain w-full h-full p-6 select-none transition-transform duration-500 group-hover:scale-105"
        />

        {/* ——— BADGE CLUSTER (top-left) ——— */}
        <div className="absolute top-4 left-4 flex flex-col gap-1.5">
          {isNew && (
            <span className="bg-citra-orange text-paper-white text-caption font-dm-sans font-medium px-2.5 py-1 rounded-tags uppercase tracking-wide leading-none">
              NEW
            </span>
          )}
          {isSale && (
            <span className="bg-ink text-paper-white text-caption font-dm-sans font-medium px-2.5 py-1 rounded-tags uppercase tracking-wide leading-none">
              SALE
            </span>
          )}
        </div>

        {/* ——— WISHLIST (top-right) ——— */}
        <button
          onClick={handleWishlistClick}
          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-cream-card/90 border border-ink/10 text-ink hover:scale-110 active:scale-95 transition-all duration-150"
          aria-label={isInWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isInWishlist
                ? "fill-citra-orange text-citra-orange stroke-[2]"
                : "text-ink/50 hover:text-citra-orange stroke-[2]"
            }`}
          />
        </button>

        {/* ——— QUICK ADD OVERLAY ——— */}
        <div
          className={`absolute inset-x-0 bottom-0 flex justify-center pb-4 transition-all duration-250 ${
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
          }`}
        >
          <button
            onClick={handleAddToCart}
            className="bg-ink text-paper-white font-dm-sans text-caption font-medium px-5 py-2.5 rounded-full-2 border border-ink/10 hover:bg-citra-orange hover:text-ink active:scale-95 transition-all uppercase flex items-center gap-2 tracking-wide"
          >
            <ShoppingBag className="w-3.5 h-3.5 stroke-[2]" />
            QUICK ADD
          </button>
        </div>
      </div>

      {/* ——— CARD BODY ——— */}
      <div className="flex flex-col flex-1 p-5 gap-3 border-t border-ink/8">
        {/* Category tag */}
        <span className="bg-hazard-yellow text-ink text-caption font-dm-sans font-medium px-2.5 py-0.5 rounded-tags border border-ink/10 uppercase w-fit tracking-wide">
          {product.category}
        </span>

        {/* Name */}
        <Link href={`/product/${product.id}`} className="block flex-1">
          <h3 className="text-heading-sm font-display text-ink group-hover:text-citra-orange transition-colors duration-150 line-clamp-2 leading-tight">
            {product.name}
          </h3>
        </Link>

        {/* Price + CTA row */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex flex-col">
            <span className="text-subheading font-dm-sans font-medium text-ink leading-tight">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
          </div>
          <Link
            href={`/product/${product.id}`}
            className="text-caption font-dm-sans font-medium text-ink/50 hover:text-citra-orange transition-colors uppercase tracking-wide flex items-center gap-1"
          >
            VIEW →
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
