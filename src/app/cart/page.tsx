"use client";

import { useState } from "react";
import Link from "next/link";
import { Trash2, ShoppingBag, ArrowRight, ArrowLeft, Percent } from "lucide-react";
import { getProductSvgUri } from "@/lib/mockData";
import { useStore } from "@/lib/store";

export default function CartPage() {
  const cart = useStore((state) => state.cart);
  const updateQuantity = useStore((state) => state.updateQuantity);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const appliedCoupon = useStore((state) => state.appliedCoupon);
  const applyCoupon = useStore((state) => state.applyCoupon);
  const removeCoupon = useStore((state) => state.removeCoupon);
  const isHydrated = useStore((state) => state.isHydrated);

  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState("");

  if (!isHydrated) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center select-none">
        <p className="text-heading font-display text-ink animate-pulse">LOADING YOUR CART BAG...</p>
      </div>
    );
  }

  // Calculate totals
  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  
  // Free shipping above ₹999 or if coupon grants it
  const isFreeShipping = subtotal >= 999 || (appliedCoupon?.freeShipping ?? false);
  const shipping = subtotal > 0 && !isFreeShipping ? 99 : 0;
  
  // Calculate discount
  const discountPercent = appliedCoupon ? appliedCoupon.discountPercent : 0;
  const discount = Math.round(subtotal * (discountPercent / 100));
  
  const total = Math.max(0, subtotal + shipping - discount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError("");
    if (!couponInput.trim()) return;
    
    const result = applyCoupon(couponInput);
    if (!result.success) {
      setCouponError(result.message);
    } else {
      setCouponInput("");
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-md mx-auto text-center py-16 px-4 select-none">
        <div className="inline-flex p-4 rounded-full bg-cream-card border border-ink/10 mb-6 text-citra-orange">
          <ShoppingBag className="w-12 h-12 stroke-[1.5]" />
        </div>
        <h1 className="text-heading font-display text-ink mb-3">YOUR CART IS EMPTY</h1>
        <p className="text-body-sm text-ink/70 mb-8 uppercase">
          YOU HAVEN&apos;T ADDED ANY DELHI STREETWEAR DROPS YET.
        </p>
        <Link
          href="/shop"
          className="bg-citra-orange text-ink font-dm-sans text-body font-medium px-8 py-3 rounded-full-2 border border-ink/10 hover:opacity-90 active:scale-95 transition-all uppercase inline-flex items-center gap-2"
        >
          START SHOPPING <ArrowRight className="w-4 h-4 stroke-[2]" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-(--page-max-width) mx-auto px-4 select-none pt-4 space-y-10">
      
      {/* Title */}
      <div className="border-b border-ink/20 pb-6">
        <h1 className="text-display font-display text-ink tracking-wider mb-2">
          YOUR BAG
        </h1>
        <p className="text-body-sm text-ink/70 uppercase">
          {cart.reduce((acc, i) => acc + i.quantity, 0)} ITEMS PREPPED FOR PACKING
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* ================= LINE ITEMS (Left Col) ================= */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map((item, idx) => (
            <div
              key={`${item.product.id}-${item.selectedSize}-${item.selectedColor.hex}`}
              className="bg-cream-card rounded-3xl-3 border border-ink/20 p-6 flex flex-col sm:flex-row items-center justify-between gap-6"
            >
              
              {/* Product Info Group */}
              <div className="flex items-center gap-6 w-full sm:w-auto">
                {/* Image (Linked Color) */}
                <div className="w-24 h-24 bg-concrete-canvas rounded-2xl border border-ink/15 overflow-hidden flex items-center justify-center p-2 flex-shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getProductSvgUri(item.product.imageGenType, item.selectedColor.hex)}
                    alt={item.product.name}
                    className="object-contain w-full h-full select-none"
                  />
                </div>

                {/* Meta details */}
                <div className="space-y-1">
                  <Link href={`/product/${item.product.id}`} className="hover:text-citra-orange transition-colors">
                    <h3 className="text-heading-sm font-display text-ink line-clamp-1 leading-none">
                      {item.product.name}
                    </h3>
                  </Link>
                  <p className="text-caption text-ink/60 font-semibold uppercase flex items-center gap-3">
                    <span>SIZE: <strong className="text-ink">{item.selectedSize}</strong></span>
                    <span>COLOR: <strong className="text-ink">{item.selectedColor.name}</strong></span>
                  </p>
                  <div className="text-body-sm font-bold text-ink">
                    ₹{item.product.price.toLocaleString("en-IN")}
                  </div>
                </div>
              </div>

              {/* Quantity Stepper & Actions Group */}
              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 pt-4 sm:pt-0">
                {/* Stepper */}
                <div className="flex items-center border border-ink rounded-full bg-white overflow-hidden">
                  <button
                    onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor.hex, item.quantity - 1)}
                    className="px-3 py-1.5 hover:bg-ink/5 text-ink font-bold text-body cursor-pointer"
                  >
                    -
                  </button>
                  <input
                    type="text"
                    readOnly
                    value={item.quantity}
                    className="w-10 text-center text-body-sm font-bold border-0 bg-transparent text-ink outline-none"
                  />
                  <button
                    onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor.hex, item.quantity + 1)}
                    className="px-3 py-1.5 hover:bg-ink/5 text-ink font-bold text-body cursor-pointer"
                  >
                    +
                  </button>
                </div>

                {/* Subtotal */}
                <div className="text-body-sm font-bold text-ink w-20 text-right">
                  ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                </div>

                {/* Remove button */}
                <button
                  onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor.hex)}
                  className="p-2 border border-ink text-ink rounded-full hover:bg-citra-orange hover:text-ink transition-colors cursor-pointer"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4 stroke-[2]" />
                </button>
              </div>

            </div>
          ))}

          {/* Continue shopping link */}
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-body-sm font-dm-sans font-medium text-ink/70 hover:text-ink transition-colors uppercase pt-4"
          >
            <ArrowLeft className="w-4 h-4 stroke-[2.5]" /> CONTINUE SHOPPING
          </Link>
        </div>

        {/* ================= ORDER SUMMARY (Right Col) ================= */}
        <div className="lg:col-span-4 bg-cream-card border border-ink/20 rounded-3xl-3 p-8 space-y-6">
          <h2 className="text-heading font-display text-ink tracking-wider border-b border-ink/10 pb-4">
            SUMMARY
          </h2>

          <div className="space-y-4 text-body-sm font-medium border-b border-ink/10 pb-4">
            <div className="flex justify-between items-center text-ink/80">
              <span>BAG SUBTOTAL</span>
              <span>₹{subtotal.toLocaleString("en-IN")}</span>
            </div>
            
            <div className="flex justify-between items-center text-ink/80">
              <span>SHIPPING & LOGISTICS</span>
              <span>{shipping === 0 ? "FREE SHIPPING" : `₹${shipping}`}</span>
            </div>

            {appliedCoupon && (
              <div className="flex justify-between items-center text-citra-orange">
                <div className="flex items-center gap-1.5">
                  <span>DISCOUNT ({appliedCoupon.code})</span>
                  <span className="bg-hazard-yellow text-ink border border-ink/20 text-[9px] font-bold px-2 py-0.5 rounded-tags">
                    SUCCESS
                  </span>
                </div>
                <span>- ₹{discount.toLocaleString("en-IN")}</span>
              </div>
            )}
          </div>

          {/* Coupon discount Form */}
          <div className="space-y-2">
            <span className="text-caption text-ink/60 font-semibold uppercase block">PROMO DISCOUNT CODE</span>
            {appliedCoupon ? (
              <div className="flex items-center justify-between bg-white border border-ink rounded-full px-4 py-2 text-body-sm font-dm-sans">
                <span className="flex items-center gap-2 text-ink font-bold">
                  <Percent className="w-4 h-4 text-citra-orange" /> {appliedCoupon.code}
                </span>
                <button
                  onClick={removeCoupon}
                  className="text-caption text-ink/50 hover:text-citra-orange underline cursor-pointer"
                >
                  REMOVE
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  placeholder="ENTER PROMO CODE..."
                  value={couponInput}
                  onChange={(e) => {
                    setCouponInput(e.target.value);
                    setCouponError("");
                  }}
                  className="bg-white border border-ink rounded-full px-4 py-2 w-full text-body-sm font-dm-sans uppercase placeholder:text-ink/30 focus:outline-none focus:border-2"
                />
                <button
                  type="submit"
                  className="bg-transparent border border-ink text-ink text-caption font-bold px-6 py-2 rounded-full-2 hover:bg-ink hover:text-paper-white active:scale-95 transition-all uppercase cursor-pointer"
                >
                  APPLY
                </button>
              </form>
            )}
            {couponError && (
              <p className="text-caption text-citra-orange font-bold uppercase pl-2">{couponError}</p>
            )}
            <p className="text-[10px] text-ink/50 font-semibold uppercase leading-tight pl-2">
              * DEMO CODES: DELHI50 (50% OFF) | SALU10 (10% OFF) | FREESHIP (FREE SHIPPING)
            </p>
          </div>

          {/* Grand Total */}
          <div className="flex justify-between items-end pt-4 border-t border-ink/10">
            <span className="text-body-sm font-display text-ink uppercase tracking-wide">GRAND TOTAL</span>
            <span className="text-heading font-display text-ink leading-none">
              ₹{total.toLocaleString("en-IN")}
            </span>
          </div>

          {/* Checkout CTA */}
          <Link
            href="/checkout"
            className="w-full bg-citra-orange text-ink font-dm-sans text-body font-medium py-3.5 rounded-full-2 border border-ink/10 hover:opacity-90 active:scale-[0.98] transition-all uppercase flex items-center justify-center gap-2 cursor-pointer text-center select-none"
          >
            PROCEED TO CHECKOUT <ArrowRight className="w-5 h-5 stroke-[2]" />
          </Link>

        </div>

      </div>

    </div>
  );
}
