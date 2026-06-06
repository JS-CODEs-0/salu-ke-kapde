"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, ArrowRight, ArrowLeft, CreditCard, Landmark, Truck } from "lucide-react";
import { useStore, CartItem } from "@/lib/store";
import { getProductSvgUri } from "@/lib/mockData";

export default function CheckoutPage() {
  const router = useRouter();

  // Store states
  const cart = useStore((state) => state.cart);
  const clearCart = useStore((state) => state.clearCart);
  const addOrder = useStore((state) => state.addOrder);
  const appliedCoupon = useStore((state) => state.appliedCoupon);
  const isHydrated = useStore((state) => state.isHydrated);

  // Checkout Wizard States
  const [step, setStep] = useState<number>(1);
  const [orderId, setOrderId] = useState<string>("");

  // Step 1 Form fields
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    pincode: "",
    city: "",
    state: ""
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Step 2 Payment method
  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'upi' | 'cod'>('razorpay');
  const [isProcessingPayment, setIsProcessingPayment] = useState<boolean>(false);
  const [showRazorpayModal, setShowRazorpayModal] = useState<boolean>(false);

  // Load user default address if available
  const currentUser = useStore((state) => state.currentUser);
  useEffect(() => {
    if (currentUser && currentUser.addresses && currentUser.addresses.length > 0) {
      const addr = currentUser.addresses[0];
      setFormData({
        name: addr.name || currentUser.name,
        phone: addr.phone || "",
        address: addr.address || "",
        pincode: addr.pincode || "",
        city: addr.city || "",
        state: addr.state || ""
      });
    }
  }, [currentUser]);

  if (!isHydrated) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center select-none">
        <p className="text-heading font-display text-ink animate-pulse">INITIATING SECURE CHECKOUT...</p>
      </div>
    );
  }

  // Redirect if cart is empty and not on success step
  if (cart.length === 0 && step < 3) {
    return (
      <div className="max-w-md mx-auto text-center py-16 px-4 select-none">
        <h1 className="text-heading font-display text-ink mb-3">NO ITEMS FOR CHECKOUT</h1>
        <Link
          href="/shop"
          className="bg-citra-orange text-ink font-dm-sans text-body font-medium px-8 py-3 rounded-full-2 border border-ink/10 hover:opacity-90 transition-all uppercase"
        >
          BACK TO SHOP
        </Link>
      </div>
    );
  }

  // Total calculations
  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const isFreeShipping = subtotal >= 999 || (appliedCoupon?.freeShipping ?? false);
  const shipping = !isFreeShipping ? 99 : 0;
  const discountPercent = appliedCoupon ? appliedCoupon.discountPercent : 0;
  const discount = Math.round(subtotal * (discountPercent / 100));
  const total = Math.max(0, subtotal + shipping - discount);

  // Form Validations
  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = "NAME IS REQUIRED";
    if (!formData.phone.trim() || formData.phone.length < 10) errors.phone = "VALID 10-DIGIT PHONE REQUIRED";
    if (!formData.address.trim()) errors.address = "DELIVERY ADDRESS IS REQUIRED";
    if (!formData.pincode.trim() || formData.pincode.length !== 6) errors.pincode = "VALID 6-DIGIT PINCODE REQUIRED";
    if (!formData.city.trim()) errors.city = "CITY IS REQUIRED";
    if (!formData.state.trim()) errors.state = "STATE IS REQUIRED";
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setStep(2);
    }
  };

  // Process placing the order
  const handlePlaceOrder = () => {
    if (paymentMethod === 'razorpay') {
      setShowRazorpayModal(true);
    } else {
      processFinalOrder();
    }
  };

  const processFinalOrder = () => {
    setIsProcessingPayment(true);
    
    // Simulate API delay
    setTimeout(() => {
      const generatedId = `SKK-${Math.floor(100000 + Math.random() * 900000)}`;
      
      // Save order in Zustand state
      addOrder({
        id: generatedId,
        items: [...cart],
        subtotal,
        shipping,
        discount,
        total,
        shippingAddress: formData,
        status: 'processing',
        paymentMethod,
        createdAt: new Date().toISOString()
      });

      setOrderId(generatedId);
      setIsProcessingPayment(false);
      setShowRazorpayModal(false);
      clearCart();
      setStep(3);
    }, 1500);
  };

  return (
    <div className="max-w-(--page-max-width) mx-auto px-4 select-none pt-4 space-y-10">
      
      {/* Header & Steps Tracker */}
      <div className="border-b border-ink/20 pb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-display font-display text-ink tracking-wider mb-2">
            CHECKOUT
          </h1>
          <p className="text-body-sm text-ink/70 uppercase">
            SECURING YOUR RAW STREETWEAR SUPPLY
          </p>
        </div>

        {/* Wizard Steps indicator */}
        <div className="flex items-center gap-2 text-caption font-bold tracking-wide">
          <span className={`px-3 py-1 rounded-tags border ${step >= 1 ? "bg-ink text-paper-white border-ink" : "border-ink/20 text-ink/40"}`}>
            1. DELIVERY
          </span>
          <span className="text-ink/30">→</span>
          <span className={`px-3 py-1 rounded-tags border ${step >= 2 ? "bg-ink text-paper-white border-ink" : "border-ink/20 text-ink/40"}`}>
            2. PAYMENT
          </span>
          <span className="text-ink/30">→</span>
          <span className={`px-3 py-1 rounded-tags border ${step >= 3 ? "bg-ink text-paper-white border-ink" : "border-ink/20 text-ink/40"}`}>
            3. CONFIRM
          </span>
        </div>
      </div>

      {step < 3 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ================= LEFT COLUMN: STEP PAGES ================= */}
          <div className="lg:col-span-8 bg-cream-card border border-ink/20 rounded-3xl-3 p-8">
            
            {/* STEP 1: DELIVERY ADDRESS */}
            {step === 1 && (
              <form onSubmit={handleStep1Submit} className="space-y-6">
                <h2 className="text-heading font-display text-ink tracking-wide border-b border-ink/10 pb-4 mb-4">
                  SHIPPING & DELIVERY
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className="text-caption text-ink/60 font-semibold uppercase block pl-2">RECIPIENT FULL NAME</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="ENTER FULL NAME..."
                      className="bg-white border border-ink rounded-full px-5 py-3 w-full text-body-sm font-dm-sans focus:outline-none focus:border-2"
                    />
                    {formErrors.name && <p className="text-[10px] text-citra-orange font-bold uppercase pl-2">{formErrors.name}</p>}
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="text-caption text-ink/60 font-semibold uppercase block pl-2">CONTACT PHONE NUMBER</label>
                    <input
                      type="tel"
                      maxLength={10}
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, "") })}
                      placeholder="10-DIGIT MOBILE NUMBER..."
                      className="bg-white border border-ink rounded-full px-5 py-3 w-full text-body-sm font-dm-sans focus:outline-none focus:border-2"
                    />
                    {formErrors.phone && <p className="text-[10px] text-citra-orange font-bold uppercase pl-2">{formErrors.phone}</p>}
                  </div>
                </div>

                {/* Address */}
                <div className="space-y-1.5">
                  <label className="text-caption text-ink/60 font-semibold uppercase block pl-2">DELIVERY STREET ADDRESS</label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="HOUSE/FLAT NO, STREET, AREA, LANDMARK..."
                    className="bg-white border border-ink rounded-full px-5 py-3 w-full text-body-sm font-dm-sans focus:outline-none focus:border-2"
                  />
                  {formErrors.address && <p className="text-[10px] text-citra-orange font-bold uppercase pl-2">{formErrors.address}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Pincode */}
                  <div className="space-y-1.5">
                    <label className="text-caption text-ink/60 font-semibold uppercase block pl-2">PINCODE (6 DIGITS)</label>
                    <input
                      type="text"
                      maxLength={6}
                      value={formData.pincode}
                      onChange={(e) => setFormData({ ...formData, pincode: e.target.value.replace(/\D/g, "") })}
                      placeholder="110006..."
                      className="bg-white border border-ink rounded-full px-5 py-3 w-full text-body-sm font-dm-sans focus:outline-none focus:border-2"
                    />
                    {formErrors.pincode && <p className="text-[10px] text-citra-orange font-bold uppercase pl-2">{formErrors.pincode}</p>}
                  </div>

                  {/* City */}
                  <div className="space-y-1.5">
                    <label className="text-caption text-ink/60 font-semibold uppercase block pl-2">CITY</label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="DELHI..."
                      className="bg-white border border-ink rounded-full px-5 py-3 w-full text-body-sm font-dm-sans focus:outline-none focus:border-2"
                    />
                    {formErrors.city && <p className="text-[10px] text-citra-orange font-bold uppercase pl-2">{formErrors.city}</p>}
                  </div>

                  {/* State */}
                  <div className="space-y-1.5">
                    <label className="text-caption text-ink/60 font-semibold uppercase block pl-2">STATE</label>
                    <input
                      type="text"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      placeholder="DELHI..."
                      className="bg-white border border-ink rounded-full px-5 py-3 w-full text-body-sm font-dm-sans focus:outline-none focus:border-2"
                    />
                    {formErrors.state && <p className="text-[10px] text-citra-orange font-bold uppercase pl-2">{formErrors.state}</p>}
                  </div>
                </div>

                <div className="pt-4 border-t border-ink/10 flex justify-end">
                  <button
                    type="submit"
                    className="bg-citra-orange text-ink font-dm-sans text-body font-medium px-8 py-3 rounded-full-2 border border-ink/10 hover:opacity-90 active:scale-95 transition-all uppercase flex items-center gap-2 cursor-pointer"
                  >
                    CONTINUE TO PAYMENT <ArrowRight className="w-5 h-5 stroke-[2]" />
                  </button>
                </div>
              </form>
            )}

            {/* STEP 2: PAYMENT METHOD */}
            {step === 2 && (
              <div className="space-y-6">
                <h2 className="text-heading font-display text-ink tracking-wide border-b border-ink/10 pb-4 mb-4">
                  PAYMENT SELECTION
                </h2>

                <div className="space-y-4">
                  {/* Razorpay Option */}
                  <div
                    onClick={() => setPaymentMethod('razorpay')}
                    className={`border rounded-3xl-2 p-6 flex items-start gap-4 cursor-pointer select-none transition-all ${
                      paymentMethod === 'razorpay'
                        ? "border-citra-orange bg-white border-2"
                        : "border-ink/20 hover:border-ink"
                    }`}
                  >
                    <div className="p-2 bg-citra-orange/10 text-citra-orange rounded-full mt-0.5 border border-citra-orange/20">
                      <CreditCard className="w-6 h-6 stroke-[2]" />
                    </div>
                    <div>
                      <h3 className="text-body font-bold text-ink uppercase">RAZORPAY INTEGRATION</h3>
                      <p className="text-caption text-ink/60 uppercase mt-1 leading-normal">
                        PAY SECURELY WITH CREDIT CARD, DEBIT CARD, NET BANKING, OR IN-APP UPI WALLETS.
                      </p>
                    </div>
                  </div>

                  {/* UPI Option */}
                  <div
                    onClick={() => setPaymentMethod('upi')}
                    className={`border rounded-3xl-2 p-6 flex items-start gap-4 cursor-pointer select-none transition-all ${
                      paymentMethod === 'upi'
                        ? "border-citra-orange bg-white border-2"
                        : "border-ink/20 hover:border-ink"
                    }`}
                  >
                    <div className="p-2 bg-ink/5 text-ink rounded-full mt-0.5 border border-ink/15">
                      <Landmark className="w-6 h-6 stroke-[2]" />
                    </div>
                    <div>
                      <h3 className="text-body font-bold text-ink uppercase">UPI DIRECT DEBIT</h3>
                      <p className="text-caption text-ink/60 uppercase mt-1 leading-normal">
                        SCAN CODE OR INPUT GPay / PHONEPE / PAYTM ADDRESS FOR QUICK DIRECT DEPOSITS.
                      </p>
                    </div>
                  </div>

                  {/* COD Option */}
                  <div
                    onClick={() => setPaymentMethod('cod')}
                    className={`border rounded-3xl-2 p-6 flex items-start gap-4 cursor-pointer select-none transition-all ${
                      paymentMethod === 'cod'
                        ? "border-citra-orange bg-white border-2"
                        : "border-ink/20 hover:border-ink"
                    }`}
                  >
                    <div className="p-2 bg-ink/5 text-ink rounded-full mt-0.5 border border-ink/15">
                      <Truck className="w-6 h-6 stroke-[2]" />
                    </div>
                    <div>
                      <h3 className="text-body font-bold text-ink uppercase">CASH ON DELIVERY (COD)</h3>
                      <p className="text-caption text-ink/60 uppercase mt-1 leading-normal">
                        PAY CASH DIRECTLY TO OUR COURIER PARTNER ONCE THE SHIPMENT IS DELIVERED. (₹0 COD FEE).
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-ink/10 flex justify-between items-center">
                  <button
                    onClick={() => setStep(1)}
                    className="flex items-center gap-2 text-body-sm font-dm-sans font-medium text-ink/70 hover:text-ink transition-colors uppercase"
                  >
                    <ArrowLeft className="w-4 h-4 stroke-[2.5]" /> BACK TO SHIPPING
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={isProcessingPayment}
                    className="bg-citra-orange text-ink font-dm-sans text-body font-medium px-8 py-3 rounded-full-2 border border-ink/10 hover:opacity-90 active:scale-95 transition-all uppercase flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isProcessingPayment ? "PROCESSING..." : `PLACE ORDER (₹${total.toLocaleString("en-IN")})`}
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* ================= RIGHT COLUMN: ORDER PREVIEW ================= */}
          <div className="lg:col-span-4 bg-cream-card border border-ink/20 rounded-3xl-3 p-6 space-y-6">
            <span className="text-caption font-dm-sans text-citra-orange font-bold uppercase tracking-wider block">
              ORDER ITEMS PREVIEW
            </span>
            <div className="divide-y divide-ink/10 max-h-80 overflow-y-auto pr-1">
              {cart.map((item, i) => (
                <div key={i} className="flex gap-4 py-3 first:pt-0 last:pb-0 items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-concrete-canvas rounded-2xl overflow-hidden flex items-center justify-center p-1 border border-ink/10">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={getProductSvgUri(item.product.imageGenType, item.selectedColor.hex)}
                        alt={item.product.name}
                        className="object-contain w-full h-full select-none"
                      />
                    </div>
                    <div>
                      <h4 className="text-body-sm font-display text-ink uppercase line-clamp-1 leading-none">
                        {item.product.name}
                      </h4>
                      <p className="text-[10px] text-ink/50 font-bold uppercase">
                        {item.selectedSize} | {item.selectedColor.name} | QTY: {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="text-body-sm font-bold text-ink">
                    ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                  </span>
                </div>
              ))}
            </div>

            {/* Calculations summaries */}
            <div className="border-t border-ink/10 pt-4 space-y-2 text-caption text-ink/75 font-semibold uppercase">
              <div className="flex justify-between">
                <span>SUBTOTAL</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span>SHIPPING</span>
                <span>{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
              </div>
              {appliedCoupon && (
                <div className="flex justify-between text-citra-orange font-bold">
                  <span>DISCOUNT ({appliedCoupon.code})</span>
                  <span>- ₹{discount.toLocaleString("en-IN")}</span>
                </div>
              )}
              <div className="flex justify-between text-body-sm text-ink font-bold pt-2 border-t border-ink/10">
                <span>GRAND TOTAL</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* STEP 3: SUCCESS CONFIRMATION */}
      {step === 3 && (
        <div className="bg-cream-card border border-ink/20 rounded-3xl-3 p-12 text-center max-w-2xl mx-auto space-y-8 select-none">
          <div className="inline-flex text-citra-orange bg-citra-orange/10 p-3 rounded-full border border-citra-orange/20">
            <CheckCircle2 className="w-16 h-16 stroke-[1.5]" />
          </div>

          <div className="space-y-3">
            <span className="text-caption font-dm-sans bg-hazard-yellow text-ink border border-ink/20 px-3 py-1 rounded-tags uppercase font-bold tracking-wider">
              ORDER CONFIRMED &amp; REGISTERED
            </span>
            <p className="text-caption text-ink/50 uppercase font-semibold">ORDER TRACKING ID</p>
            <h2 className="text-display-xl font-display text-ink leading-none tracking-tracking-display-xl uppercase break-all">
              {orderId}
            </h2>
            <p className="text-subheading text-ink/80 font-medium max-w-md mx-auto uppercase">
              WE HAVE INITIATED PACKING. YOUR ORDER WILL SHIP FROM DELHI CHANDNI CHOWK WITHIN 24 HOURS.
            </p>
          </div>

          {/* Delivery Recap summary */}
          <div className="bg-white border border-ink/15 rounded-2xl p-6 text-left max-w-md mx-auto space-y-3 font-dm-sans text-body-sm text-ink/80">
            <h3 className="font-display text-subheading text-ink border-b border-ink/10 pb-2 tracking-wide">SHIPPING DETAILS</h3>
            <p><strong>NAME:</strong> {formData.name}</p>
            <p><strong>PHONE:</strong> {formData.phone}</p>
            <p><strong>DELIVERY TO:</strong> {formData.address}, {formData.city}, {formData.state} - {formData.pincode}</p>
            <p><strong>PAYMENT METHOD:</strong> {paymentMethod.toUpperCase()}</p>
            <p><strong>GRAND TOTAL CHARGED:</strong> ₹{total.toLocaleString("en-IN")}</p>
          </div>

          <div className="pt-4 border-t border-ink/10">
            <button
              onClick={() => router.push("/shop")}
              className="bg-citra-orange text-ink font-dm-sans text-body font-medium px-8 py-3.5 rounded-full-2 border border-ink/10 hover:opacity-90 active:scale-95 transition-all uppercase"
            >
              CONTINUE SHOPPING DROPS
            </button>
          </div>
        </div>
      )}

      {/* ================= SIMULATED RAZORPAY GATEWAY MODAL ================= */}
      {showRazorpayModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 select-none">
          {/* Overlay */}
          <div className="absolute inset-0 bg-ink/80 backdrop-blur-xs" />
          
          {/* Simulated Panel (Brutalist print styling) */}
          <div className="relative bg-cream-card border-2 border-ink rounded-3xl-3 max-w-md w-full p-8 z-10 space-y-6">
            <div className="flex justify-between items-center border-b border-ink/10 pb-3">
              <span className="font-display text-heading-sm text-ink tracking-wide">RAZORPAY GATEWAY</span>
              <span className="text-caption font-dm-sans bg-citra-orange text-ink px-3 py-1 rounded-tags font-bold uppercase">SECURE</span>
            </div>

            {/* Merchant info */}
            <div className="flex items-center justify-between bg-white border border-ink/15 rounded-xl p-4">
              <div>
                <h4 className="text-body font-bold text-ink uppercase">SALU KE KAPDE</h4>
                <p className="text-[10px] text-ink/50 font-semibold uppercase">PAYMENT FOR DELHI CLOTHING DROP</p>
              </div>
              <span className="text-subheading font-display text-citra-orange font-bold">₹{total.toLocaleString("en-IN")}</span>
            </div>

            {/* Dummy Payment form */}
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] text-ink/50 font-bold uppercase pl-2">SIMULATED CARD NUMBER</label>
                <input
                  type="text"
                  maxLength={19}
                  placeholder="4111 2222 3333 4444"
                  className="bg-white border border-ink rounded-full px-4 py-2 w-full text-body-sm font-dm-sans placeholder:text-ink/30 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-ink/50 font-bold uppercase pl-2">EXPIRY</label>
                  <input
                    type="text"
                    maxLength={5}
                    placeholder="MM/YY"
                    className="bg-white border border-ink rounded-full px-4 py-2 w-full text-body-sm font-dm-sans placeholder:text-ink/30 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-ink/50 font-bold uppercase pl-2">CVV</label>
                  <input
                    type="password"
                    maxLength={3}
                    placeholder="123"
                    className="bg-white border border-ink rounded-full px-4 py-2 w-full text-body-sm font-dm-sans placeholder:text-ink/30 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="bg-hazard-yellow/20 border border-hazard-yellow text-[10px] text-ink/75 font-semibold uppercase rounded-2xl p-3 leading-normal">
              * THIS IS A MOCK GATEWAY SIMULATING THE PRODUCTION INTEGRATION VIA ENVIRONMENT VARIABLE CONFIGURATIONS. CLICK COMPLETE TO PROCEED.
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-2 border-t border-ink/10">
              <button
                disabled={isProcessingPayment}
                onClick={() => setShowRazorpayModal(false)}
                className="w-1/2 bg-transparent border border-ink text-ink py-2.5 rounded-full-2 font-medium uppercase font-dm-sans text-body-sm text-center cursor-pointer disabled:opacity-50"
              >
                CANCEL
              </button>
              <button
                disabled={isProcessingPayment}
                onClick={processFinalOrder}
                className="w-1/2 bg-citra-orange text-ink py-2.5 rounded-full-2 font-medium uppercase font-dm-sans text-body-sm text-center border border-ink/10 cursor-pointer disabled:opacity-50"
              >
                {isProcessingPayment ? "PLACING..." : "COMPLETE PAY"}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
