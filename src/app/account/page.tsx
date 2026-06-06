"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Heart, MapPin, User, ChevronRight, Check } from "lucide-react";
import { useStore } from "@/lib/store";
import { PRODUCTS, getProductSvgUri } from "@/lib/mockData";
import ProductCard from "@/components/ProductCard";

type TabType = 'orders' | 'wishlist' | 'addresses' | 'profile';

export default function AccountPage() {
  const isHydrated = useStore((state) => state.isHydrated);
  const currentUser = useStore((state) => state.currentUser);
  const setCurrentUser = useStore((state) => state.setCurrentUser);
  const orders = useStore((state) => state.orders);
  const wishlist = useStore((state) => state.wishlist);

  const [activeTab, setActiveTab] = useState<TabType>('orders');
  const [profileName, setProfileName] = useState("");
  const [profileEmail, setProfileEmail] = useState("");
  const [newAddress, setNewAddress] = useState({
    name: "",
    phone: "",
    address: "",
    pincode: "",
    city: "",
    state: ""
  });
  const [addressFormOpen, setAddressFormOpen] = useState(false);

  // Initialize profile values once user loads
  useState(() => {
    if (currentUser) {
      setProfileName(currentUser.name);
      setProfileEmail(currentUser.email);
    }
  });

  if (!isHydrated) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center select-none">
        <p className="text-heading font-display text-ink animate-pulse">AUTHENTICATING USER PROFILE...</p>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="max-w-md mx-auto text-center py-16 px-4 select-none">
        <h1 className="text-heading font-display text-ink mb-3">ACCESS DENIED</h1>
        <p className="text-body-sm text-ink/70 mb-8 uppercase">
          PLEASE LOG IN TO VIEW YOUR PROFILE.
        </p>
        <Link
          href="/shop"
          className="bg-citra-orange text-ink font-dm-sans text-body font-medium px-8 py-3 rounded-full-2 border border-ink/10 hover:opacity-90 transition-all uppercase"
        >
          CONTINUE TO SHOP
        </Link>
      </div>
    );
  }

  // Get wishlist products
  const wishlistProducts = PRODUCTS.filter(p => wishlist.includes(p.id));

  // Handle Profile Update
  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentUser({
      ...currentUser,
      name: profileName,
      email: profileEmail
    });
    alert("Profile details updated successfully.");
  };

  // Handle adding new Address
  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddress.address || !newAddress.pincode || !newAddress.city) {
      alert("Please fill all address fields.");
      return;
    }
    const updatedAddresses = [...(currentUser.addresses || []), newAddress];
    setCurrentUser({
      ...currentUser,
      addresses: updatedAddresses
    });
    setNewAddress({
      name: "",
      phone: "",
      address: "",
      pincode: "",
      city: "",
      state: ""
    });
    setAddressFormOpen(false);
    alert("Address saved successfully.");
  };

  const getStatusBadgeClass = (status: string) => {
    if (status === 'processing') return 'bg-hazard-yellow text-ink border-ink/20';
    if (status === 'shipped') return 'bg-citra-orange text-paper-white border-ink/10';
    return 'bg-emerald-600 text-paper-white border-ink/10'; // Delivered: Green badge as per specs
  };

  return (
    <div className="max-w-(--page-max-width) mx-auto px-4 select-none pt-4 space-y-10">
      
      {/* Page Header */}
      <div className="border-b border-ink/20 pb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-display font-display text-ink tracking-wider mb-2">
            MY ACCOUNT
          </h1>
          <p className="text-body-sm text-ink/70 uppercase">
            WELCOME BACK, {currentUser.name.toUpperCase()} (ROLE: {currentUser.role.toUpperCase()})
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* ================= LEFT COLUMN: TAB NAVIGATION ================= */}
        <aside className="lg:col-span-3 bg-cream-card border border-ink/20 rounded-3xl-3 p-6 flex flex-col gap-3">
          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center gap-3 px-5 py-3 rounded-full-2 border text-body-sm font-medium transition-all ${
              activeTab === 'orders'
                ? "bg-citra-orange text-ink border-ink"
                : "bg-transparent text-ink border-ink/20 hover:border-ink"
            }`}
          >
            <ShoppingBag className="w-4 h-4" /> ORDER HISTORY ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('wishlist')}
            className={`w-full flex items-center gap-3 px-5 py-3 rounded-full-2 border text-body-sm font-medium transition-all ${
              activeTab === 'wishlist'
                ? "bg-citra-orange text-ink border-ink"
                : "bg-transparent text-ink border-ink/20 hover:border-ink"
            }`}
          >
            <Heart className="w-4 h-4" /> MY WISHLIST ({wishlist.length})
          </button>
          <button
            onClick={() => setActiveTab('addresses')}
            className={`w-full flex items-center gap-3 px-5 py-3 rounded-full-2 border text-body-sm font-medium transition-all ${
              activeTab === 'addresses'
                ? "bg-citra-orange text-ink border-ink"
                : "bg-transparent text-ink border-ink/20 hover:border-ink"
            }`}
          >
            <MapPin className="w-4 h-4" /> ADDRESS BOOK ({currentUser.addresses?.length || 0})
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full flex items-center gap-3 px-5 py-3 rounded-full-2 border text-body-sm font-medium transition-all ${
              activeTab === 'profile'
                ? "bg-citra-orange text-ink border-ink"
                : "bg-transparent text-ink border-ink/20 hover:border-ink"
            }`}
          >
            <User className="w-4 h-4" /> EDIT PROFILE
          </button>
        </aside>

        {/* ================= RIGHT COLUMN: TAB VIEWPORT ================= */}
        <section className="lg:col-span-9 bg-cream-card border border-ink/20 rounded-3xl-3 p-8 min-h-[400px]">
          
          {/* T1: ORDERS HISTORY */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h2 className="text-heading font-display text-ink tracking-wide border-b border-ink/10 pb-4">
                ORDER DROPS RECORD
              </h2>
              
              {orders.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-body font-bold text-ink/60 uppercase mb-4">NO COMPLETED ORDER DROPS FOUND.</p>
                  <Link
                    href="/shop"
                    className="bg-ink text-paper-white font-dm-sans text-body-sm font-medium px-6 py-2 rounded-full-2 hover:bg-citra-orange hover:text-ink transition-colors uppercase"
                  >
                    GO TO CATALOG
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="bg-white border border-ink/15 rounded-2xl p-6 space-y-4"
                    >
                      {/* Header details */}
                      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-3">
                        <div className="space-y-1">
                          <span className="text-caption text-ink/50 font-bold uppercase">ORDER NUMBER</span>
                          <h4 className="text-subheading font-display text-ink tracking-wide leading-none">{order.id}</h4>
                        </div>
                        <div>
                          <span className="text-caption text-ink/50 font-bold uppercase block text-right mb-1">STATUS</span>
                          <span className={`px-3 py-1 rounded-tags border text-[11px] font-bold uppercase ${getStatusBadgeClass(order.status)}`}>
                            {order.status}
                          </span>
                        </div>
                      </div>

                      {/* Items Row */}
                      <div className="divide-y divide-ink/5">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between py-2 first:pt-0 last:pb-0">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-concrete-canvas border border-ink/10 rounded overflow-hidden flex items-center justify-center p-1">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={getProductSvgUri(item.product.imageGenType, item.selectedColor.hex)}
                                  alt={item.product.name}
                                  className="object-contain w-full h-full select-none"
                                />
                              </div>
                              <div>
                                <p className="text-body-sm font-display text-ink uppercase leading-none">{item.product.name}</p>
                                <p className="text-[10px] text-ink/50 font-bold uppercase">
                                  {item.selectedSize} | {item.selectedColor.name} | QTY: {item.quantity}
                                </p>
                              </div>
                            </div>
                            <span className="text-body-sm font-bold text-ink">₹{(item.product.price * item.quantity).toLocaleString("en-IN")}</span>
                          </div>
                        ))}
                      </div>

                      {/* Total */}
                      <div className="flex justify-between items-center border-t border-ink/10 pt-3 text-caption text-ink/60 font-semibold uppercase">
                        <span>PLACED ON: {new Date(order.createdAt).toLocaleDateString("en-IN")}</span>
                        <span className="text-body-sm font-bold text-ink uppercase">
                          CHARGED TOTAL: <strong className="text-citra-orange text-body font-dm-sans font-bold">₹{order.total.toLocaleString("en-IN")}</strong>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* T2: WISHLIST */}
          {activeTab === 'wishlist' && (
            <div className="space-y-6">
              <h2 className="text-heading font-display text-ink tracking-wide border-b border-ink/10 pb-4">
                MY WISHLIST DROPS
              </h2>
              
              {wishlistProducts.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-body font-bold text-ink/60 uppercase mb-4">YOUR WISHLIST IS CURRENTLY EMPTY.</p>
                  <Link
                    href="/shop"
                    className="bg-ink text-paper-white font-dm-sans text-body-sm font-medium px-6 py-2 rounded-full-2 hover:bg-citra-orange hover:text-ink transition-colors uppercase"
                  >
                    DISCOVER ITEMS
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {wishlistProducts.map((p, idx) => (
                    <ProductCard key={p.id} product={p} index={idx} />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* T3: ADDRESSES */}
          {activeTab === 'addresses' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-ink/10 pb-4">
                <h2 className="text-heading font-display text-ink tracking-wide">
                  DELIVERY ADDRESS BOOK
                </h2>
                <button
                  onClick={() => setAddressFormOpen(!addressFormOpen)}
                  className="bg-ink text-paper-white font-dm-sans text-caption font-bold px-4 py-2 rounded-full-2 hover:bg-citra-orange hover:text-ink transition-colors uppercase cursor-pointer"
                >
                  {addressFormOpen ? "CANCEL" : "ADD NEW"}
                </button>
              </div>

              {/* Add Address Form */}
              {addressFormOpen && (
                <form onSubmit={handleAddAddress} className="bg-white border border-ink/15 rounded-2xl p-6 space-y-4 mb-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="RECIPIENT NAME..."
                      required
                      value={newAddress.name}
                      onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })}
                      className="bg-transparent border border-ink rounded-full px-4 py-2 text-body-sm focus:outline-none focus:border-2"
                    />
                    <input
                      type="tel"
                      placeholder="PHONE NUMBER..."
                      required
                      value={newAddress.phone}
                      onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value.replace(/\D/g, "") })}
                      className="bg-transparent border border-ink rounded-full px-4 py-2 text-body-sm focus:outline-none focus:border-2"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="STREET ADDRESS..."
                    required
                    value={newAddress.address}
                    onChange={(e) => setNewAddress({ ...newAddress, address: e.target.value })}
                    className="bg-transparent border border-ink rounded-full px-4 py-2 text-body-sm w-full focus:outline-none focus:border-2"
                  />
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input
                      type="text"
                      placeholder="PINCODE..."
                      required
                      value={newAddress.pincode}
                      onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value.replace(/\D/g, "") })}
                      className="bg-transparent border border-ink rounded-full px-4 py-2 text-body-sm focus:outline-none focus:border-2"
                    />
                    <input
                      type="text"
                      placeholder="CITY..."
                      required
                      value={newAddress.city}
                      onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                      className="bg-transparent border border-ink rounded-full px-4 py-2 text-body-sm focus:outline-none focus:border-2"
                    />
                    <input
                      type="text"
                      placeholder="STATE..."
                      required
                      value={newAddress.state}
                      onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                      className="bg-transparent border border-ink rounded-full px-4 py-2 text-body-sm focus:outline-none focus:border-2"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-citra-orange text-ink font-dm-sans text-caption font-bold px-6 py-2 rounded-full-2 border border-ink/10 hover:opacity-90 active:scale-95 transition-all uppercase cursor-pointer"
                  >
                    SAVE ADDRESS
                  </button>
                </form>
              )}

              {/* Addresses List */}
              {(!currentUser.addresses || currentUser.addresses.length === 0) ? (
                <p className="text-body-sm text-ink/50 uppercase font-semibold">NO SHIPPING ADDRESSES SAVED YET.</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {currentUser.addresses.map((addr, idx) => (
                    <div
                      key={idx}
                      className="bg-white border border-ink/15 rounded-2xl p-6 space-y-2 relative"
                    >
                      <h4 className="text-body-sm font-bold text-ink uppercase">{addr.name}</h4>
                      <p className="text-body-sm text-ink/75">{addr.address}</p>
                      <p className="text-caption text-ink/50 font-semibold uppercase">{addr.city}, {addr.state} - {addr.pincode}</p>
                      <p className="text-caption text-ink/50 font-semibold">PHONE: {addr.phone}</p>
                      {idx === 0 && (
                        <span className="absolute top-4 right-4 bg-hazard-yellow text-ink border border-ink/20 text-[9px] font-bold px-2 py-0.5 rounded-tags">
                          DEFAULT
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* T4: EDIT PROFILE */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <h2 className="text-heading font-display text-ink tracking-wide border-b border-ink/10 pb-4">
                EDIT MY PROFILE DETAILS
              </h2>

              <form onSubmit={handleProfileSave} className="space-y-4 max-w-md">
                <div className="space-y-1.5">
                  <label className="text-caption text-ink/60 font-semibold uppercase block pl-2">PROFILE NAME</label>
                  <input
                    type="text"
                    required
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="bg-white border border-ink rounded-full px-5 py-3 w-full text-body-sm font-dm-sans focus:outline-none focus:border-2"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-caption text-ink/60 font-semibold uppercase block pl-2">EMAIL ADDRESS</label>
                  <input
                    type="email"
                    required
                    value={profileEmail}
                    onChange={(e) => setProfileEmail(e.target.value)}
                    className="bg-white border border-ink rounded-full px-5 py-3 w-full text-body-sm font-dm-sans focus:outline-none focus:border-2"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-caption text-ink/60 font-semibold uppercase block pl-2">USER PRIVILEGES</label>
                  <input
                    type="text"
                    readOnly
                    value={currentUser.role.toUpperCase()}
                    className="bg-ink/5 border border-ink/20 rounded-full px-5 py-3 w-full text-body-sm font-dm-sans text-ink/50 focus:outline-none uppercase"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-citra-orange text-ink font-dm-sans text-caption font-bold px-8 py-3 rounded-full-2 border border-ink/10 hover:opacity-90 active:scale-95 transition-all uppercase cursor-pointer"
                >
                  SAVE PROFILE CHANGES
                </button>
              </form>
            </div>
          )}

        </section>
      </div>

    </div>
  );
}
