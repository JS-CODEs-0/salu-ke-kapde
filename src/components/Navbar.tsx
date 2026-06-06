"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ShoppingBag, User } from "lucide-react";
import { useStore } from "@/lib/store";

export default function Navbar() {
  const pathname = usePathname();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  const cart = useStore((state) => state.cart);
  const cartShake = useStore((state) => state.cartShake);
  const isHydrated = useStore((state) => state.isHydrated);

  const totalItems = isHydrated ? cart.reduce((acc, item) => acc + item.quantity, 0) : 0;

  const links = [
    { label: "HOME", path: "/" },
    { label: "SHOP", path: "/shop" },
    { label: "ABOUT", path: "/about" },
    { label: "FAQ", path: "/faq" },
    { label: "CONTACT", path: "/contact" }
  ];

  return (
    <header className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <div className="w-full max-w-(--page-max-width) flex justify-center">
        <nav className="pointer-events-auto flex items-center justify-between bg-cream-card border border-ink/20 px-6 py-2 rounded-full-2 w-full md:w-auto md:gap-12 transition-all duration-300">
          
          {/* Logo / Brand Name */}
          <Link href="/" className="text-heading-sm font-display tracking-wider text-ink select-none pr-2">
            SALU KE KAPDE
          </Link>

          {/* Links Grid */}
          <div className="hidden md:flex items-center gap-6">
            {links.map((link, idx) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={idx}
                  href={link.path}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={`relative px-1 py-1 text-body-sm font-medium tracking-tight transition-colors ${
                    isActive ? "text-ink" : "text-ink/70 hover:text-ink"
                  }`}
                >
                  {link.label}
                  
                  {/* Underline Slide-in */}
                  {hoveredIndex === idx && (
                    <motion.span
                      layoutId="navUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-citra-orange"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      style={{ originX: 0 }}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                  
                  {/* Active Permanent Dot/Underline (Subtle indicator) */}
                  {isActive && hoveredIndex !== idx && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-ink" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* User & Cart Action buttons */}
          <div className="flex items-center gap-4 pl-2">
            {/* Account Icon */}
            <Link 
              href="/account" 
              className={`p-1.5 rounded-full transition-colors ${
                pathname === "/account" ? "text-citra-orange" : "text-ink hover:text-citra-orange"
              }`}
              title="My Account"
            >
              <User className="w-5 h-5 stroke-[2]" />
            </Link>

            {/* Cart Button with Shake Action */}
            <Link href="/cart" className="relative p-1.5" title="Cart">
              <motion.div
                animate={cartShake ? { x: [0, -4, 4, -4, 4, 0] } : {}}
                transition={{ duration: 0.3 }}
                className="text-ink hover:text-citra-orange transition-colors"
              >
                <ShoppingBag className="w-5 h-5 stroke-[2]" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-citra-orange text-[9px] font-bold text-ink border border-ink/20">
                    {totalItems}
                  </span>
                )}
              </motion.div>
            </Link>

            {/* shop now CTA */}
            <Link
              href="/shop"
              className="bg-citra-orange text-ink text-body-sm font-medium px-4 py-2 rounded-full-2 hover:opacity-90 active:scale-95 transition-all text-center select-none uppercase"
            >
              SHOP NOW
            </Link>
          </div>
          
        </nav>
      </div>
    </header>
  );
}
