"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Plus } from "lucide-react";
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
    
    // Add default (first) size and color
    addToCart({
      product,
      selectedSize: product.sizes[0],
      selectedColor: product.colors[0],
      quantity: 1
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      className="group bg-cream-card rounded-3xl-3 border border-ink/20 p-6 flex flex-col justify-between h-full relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div>
        {/* Image / Vector Container (16:9 ratio, top corners rounded) */}
        <div className="relative aspect-video w-full bg-cream-card rounded-t-3xl-3 overflow-hidden border border-ink/10 mb-4 flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={getProductSvgUri(product.imageGenType, primaryColor.hex)}
            alt={product.name}
            className="object-contain w-full h-full p-2 select-none"
          />

          {/* Wishlist Button */}
          <button
            onClick={handleWishlistClick}
            className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-cream-card border border-ink/10 text-ink hover:scale-105 active:scale-95 transition-all"
            aria-label="Add to Wishlist"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                isInWishlist 
                  ? "fill-citra-orange text-citra-orange stroke-[2]" 
                  : "text-ink hover:text-citra-orange stroke-[2]"
              }`}
            />
          </button>

          {/* Hover Overlay Button */}
          <div className="absolute inset-0 bg-ink/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              onClick={handleAddToCart}
              className="bg-citra-orange text-ink font-dm-sans text-body-sm font-medium px-6 py-2.5 rounded-full-2 border border-ink/10 hover:opacity-90 active:scale-95 transition-all uppercase flex items-center gap-2"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" /> ADD TO CART
            </button>
          </div>
        </div>

        {/* Category tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="bg-hazard-yellow text-ink text-caption font-dm-sans font-normal px-2 py-0.5 rounded-tags border border-ink/10 uppercase select-none">
            {product.category}
          </span>
          {product.tags.includes("new drop") && (
            <span className="bg-citra-orange text-paper-white text-caption font-dm-sans font-normal px-2 py-0.5 rounded-tags border border-ink/10 uppercase select-none">
              NEW DROP
            </span>
          )}
          {product.tags.includes("sale") && (
            <span className="bg-ink text-paper-white text-caption font-dm-sans font-normal px-2 py-0.5 rounded-tags uppercase select-none">
              SALE
            </span>
          )}
        </div>

        {/* Product details */}
        <Link href={`/product/${product.id}`} className="block">
          <h3 className="text-heading-sm font-display text-ink group-hover:text-citra-orange transition-colors mb-1 line-clamp-1">
            {product.name}
          </h3>
        </Link>
      </div>

      <div className="flex items-center justify-between mt-4">
        <span className="text-subheading font-dm-sans text-ink">
          ₹{product.price.toLocaleString("en-IN")}
        </span>
        <Link
          href={`/product/${product.id}`}
          className="text-caption font-dm-sans font-medium hover:text-citra-orange underline uppercase"
        >
          DETAILS →
        </Link>
      </div>
    </motion.div>
  );
}
