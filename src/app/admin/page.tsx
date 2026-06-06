"use client";

import { useState } from "react";
import Link from "next/link";
import { BarChart3, Package, ShoppingCart, Plus, Edit2, Trash2, X, Check, Save } from "lucide-react";
import { useStore } from "@/lib/store";
import { Product, CATEGORIES, GENDERS, getProductSvgUri } from "@/lib/mockData";

type AdminTab = 'analytics' | 'products' | 'orders';

export default function AdminDashboard() {
  const isHydrated = useStore((state) => state.isHydrated);
  const products = useStore((state) => state.products);
  const addProduct = useStore((state) => state.addProduct);
  const updateProduct = useStore((state) => state.updateProduct);
  const deleteProduct = useStore((state) => state.deleteProduct);
  const orders = useStore((state) => state.orders);
  const updateOrderStatus = useStore((state) => state.updateOrderStatus);

  // Layout States
  const [activeTab, setActiveTab] = useState<AdminTab>('analytics');
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form States for Add/Edit
  const [formName, setFormName] = useState("");
  const [formDesc, setFormDesc] = useState("");
  const [formPrice, setFormPrice] = useState(1999);
  const [formStock, setFormStock] = useState(20);
  const [formCategory, setFormCategory] = useState<'tops' | 'bottoms' | 'outerwear' | 'footwear' | 'accessories' | 'sportswear'>('tops');
  const [formGender, setFormGender] = useState<'men' | 'women' | 'kids'>('men');
  const [formType, setFormType] = useState("tee");

  if (!isHydrated) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center select-none">
        <p className="text-heading font-display text-ink animate-pulse">AUTHORIZING ADMIN PANEL ACCESS...</p>
      </div>
    );
  }

  // Analytics Calculations
  const revenue = orders.reduce((acc, o) => acc + o.total, 0);
  const totalOrdersCount = orders.length;
  const productsCount = products.length;
  const mockUsersCount = 132; // Default mock user base

  // Reset form inputs
  const resetForm = () => {
    setFormName("");
    setFormDesc("");
    setFormPrice(1999);
    setFormStock(20);
    setFormCategory("tops");
    setFormGender("men");
    setFormType("tee");
    setEditingProduct(null);
  };

  // Open modal for new product
  const handleOpenAddModal = () => {
    resetForm();
    setIsFormModalOpen(true);
  };

  // Open modal for editing
  const handleOpenEditModal = (p: Product) => {
    setEditingProduct(p);
    setFormName(p.name);
    setFormDesc(p.description);
    setFormPrice(p.price);
    setFormStock(p.stock);
    setFormCategory(p.category);
    setFormGender(p.gender);
    setFormType(p.imageGenType);
    setIsFormModalOpen(true);
  };

  // Save product details
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formDesc.trim()) {
      alert("Name and description are required.");
      return;
    }

    if (editingProduct) {
      // Edit mode
      updateProduct({
        ...editingProduct,
        name: formName,
        description: formDesc,
        price: formPrice,
        stock: formStock,
        category: formCategory,
        gender: formGender,
        imageGenType: formType
      });
      alert(`Updated: ${formName}`);
    } else {
      // Add Mode
      const generatedId = `skk-custom-${Date.now()}`;
      addProduct({
        id: generatedId,
        name: formName,
        description: formDesc,
        price: formPrice,
        stock: formStock,
        category: formCategory,
        gender: formGender,
        tags: ["new drop"],
        colors: [
          { name: "Citra Orange", hex: "#fc5000" },
          { name: "Near Black", hex: "#070607" },
          { name: "Paper White", hex: "#ffffff" }
        ],
        sizes: formCategory === 'footwear' 
          ? ["UK7", "UK8", "UK9", "UK10", "UK11", "UK12"] 
          : ["S", "M", "L", "XL", "XXL"],
        imageGenType: formType
      });
      alert(`Created Drop: ${formName}`);
    }

    setIsFormModalOpen(false);
    resetForm();
  };

  const handleDeleteClick = (id: string) => {
    if (confirm("Are you sure you want to delete this product drop?")) {
      deleteProduct(id);
    }
  };

  return (
    <div className="max-w-(--page-max-width) mx-auto px-4 select-none pt-4 space-y-10">
      
      {/* Page Header */}
      <div className="border-b border-ink/20 pb-6">
        <h1 className="text-display font-display text-ink tracking-wider mb-2">
          ADMIN CONSOLE
        </h1>
        <p className="text-body-sm text-ink/70 uppercase">
          SALU KE KAPDE CATALOG MANAGER AND SYSTEM STATS
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* ================= LEFT COLUMN: CONTROL TABS ================= */}
        <aside className="lg:col-span-3 bg-cream-card border border-ink/20 rounded-3xl-3 p-6 flex flex-col gap-3">
          <button
            onClick={() => setActiveTab('analytics')}
            className={`w-full flex items-center gap-3 px-5 py-3 rounded-full-2 border text-body-sm font-medium transition-all ${
              activeTab === 'analytics'
                ? "bg-citra-orange text-ink border-ink"
                : "bg-transparent text-ink border-ink/20 hover:border-ink"
            }`}
          >
            <BarChart3 className="w-4 h-4" /> PERFORMANCE METRICS
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center gap-3 px-5 py-3 rounded-full-2 border text-body-sm font-medium transition-all ${
              activeTab === 'products'
                ? "bg-citra-orange text-ink border-ink"
                : "bg-transparent text-ink border-ink/20 hover:border-ink"
            }`}
          >
            <Package className="w-4 h-4" /> MANAGE CLOTHING PRODUCTS
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center gap-3 px-5 py-3 rounded-full-2 border text-body-sm font-medium transition-all ${
              activeTab === 'orders'
                ? "bg-citra-orange text-ink border-ink"
                : "bg-transparent text-ink border-ink/20 hover:border-ink"
            }`}
          >
            <ShoppingCart className="w-4 h-4" /> SHIPMENT ORDERS ({orders.length})
          </button>
        </aside>

        {/* ================= RIGHT COLUMN: VIEW PORT ================= */}
        <section className="lg:col-span-9 bg-cream-card border border-ink/20 rounded-3xl-3 p-8 min-h-[450px]">
          
          {/* T1: ANALYTICS CARDS (Orange blocks) */}
          {activeTab === 'analytics' && (
            <div className="space-y-8">
              <h2 className="text-heading font-display text-ink tracking-wide border-b border-ink/10 pb-4">
                ANALYTICAL SNAPSHOT
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-citra-orange rounded-3xl-3 p-6 text-paper-white flex flex-col justify-between h-40 border border-ink/10">
                  <span className="text-body-sm font-dm-sans text-paper-white uppercase tracking-wider">STORE TOTAL ORDERS</span>
                  <span className="text-heading font-display text-paper-white">{totalOrdersCount} COMPLETED</span>
                </div>
                <div className="bg-citra-orange rounded-3xl-3 p-6 text-paper-white flex flex-col justify-between h-40 border border-ink/10">
                  <span className="text-body-sm font-dm-sans text-paper-white uppercase tracking-wider">TOTAL STORE REVENUE</span>
                  <span className="text-heading font-display text-paper-white">₹{revenue.toLocaleString("en-IN")}</span>
                </div>
                <div className="bg-citra-orange rounded-3xl-3 p-6 text-paper-white flex flex-col justify-between h-40 border border-ink/10">
                  <span className="text-body-sm font-dm-sans text-paper-white uppercase tracking-wider">ACTIVE PRODUCT SKUS</span>
                  <span className="text-heading font-display text-paper-white">{productsCount} DROPS</span>
                </div>
                <div className="bg-citra-orange rounded-3xl-3 p-6 text-paper-white flex flex-col justify-between h-40 border border-ink/10">
                  <span className="text-body-sm font-dm-sans text-paper-white uppercase tracking-wider">REGISTERED CUSTOMERS</span>
                  <span className="text-heading font-display text-paper-white">{mockUsersCount} MEMBERS</span>
                </div>
              </div>
            </div>
          )}

          {/* T2: PRODUCTS CRUD */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-ink/10 pb-4">
                <h2 className="text-heading font-display text-ink tracking-wide">
                  PRODUCTS LEDGER
                </h2>
                <button
                  onClick={handleOpenAddModal}
                  className="bg-citra-orange text-ink font-dm-sans text-caption font-bold px-4 py-2 rounded-full-2 border border-ink/10 hover:opacity-90 transition-opacity uppercase flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4 stroke-[2.5]" /> ADD NEW DROP
                </button>
              </div>

              {/* Products Table */}
              <div className="border border-ink rounded-2xl overflow-hidden bg-white overflow-x-auto">
                <table className="w-full text-left text-body-sm border-collapse min-w-[600px]">
                  <thead>
                    <tr className="bg-cream-card border-b border-ink text-ink font-display text-subheading tracking-wide">
                      <th className="p-3 pl-4">IMAGE</th>
                      <th className="p-3">NAME</th>
                      <th className="p-3">CATEGORY</th>
                      <th className="p-3">PRICE</th>
                      <th className="p-3">STOCK</th>
                      <th className="p-3 pr-4 text-right">ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p.id} className="border-b border-ink/10 last:border-0 font-medium">
                        <td className="p-3 pl-4">
                          <div className="w-10 h-10 bg-concrete-canvas rounded overflow-hidden flex items-center justify-center p-0.5 border border-ink/10">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={getProductSvgUri(p.imageGenType, p.colors[0].hex)}
                              alt={p.name}
                              className="object-contain w-full h-full"
                            />
                          </div>
                        </td>
                        <td className="p-3 font-bold text-ink uppercase">{p.name}</td>
                        <td className="p-3 text-[11px] font-bold text-ink/65 uppercase">{p.category}</td>
                        <td className="p-3 font-dm-sans">₹{p.price.toLocaleString("en-IN")}</td>
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateProduct({ ...p, stock: Math.max(0, p.stock - 1) })}
                              className="w-5 h-5 bg-ink/5 border border-ink/20 rounded flex items-center justify-center text-[10px] font-bold text-ink"
                            >
                              -
                            </button>
                            <span className="w-6 text-center text-xs font-bold">{p.stock}</span>
                            <button
                              onClick={() => updateProduct({ ...p, stock: p.stock + 1 })}
                              className="w-5 h-5 bg-ink/5 border border-ink/20 rounded flex items-center justify-center text-[10px] font-bold text-ink"
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td className="p-3 pr-4 text-right space-x-2">
                          <button
                            onClick={() => handleOpenEditModal(p)}
                            className="inline-flex p-1.5 rounded border border-ink/20 text-ink hover:bg-citra-orange hover:border-citra-orange transition-colors cursor-pointer"
                            title="Edit"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteClick(p.id)}
                            className="inline-flex p-1.5 rounded border border-ink/20 text-ink hover:bg-citra-orange hover:text-ink transition-colors cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* T3: ORDERS MANAGEMENT */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h2 className="text-heading font-display text-ink tracking-wide border-b border-ink/10 pb-4">
                SHIPMENT ORDERS REGISTRY
              </h2>

              {orders.length === 0 ? (
                <p className="text-body-sm text-ink/50 uppercase font-semibold text-center py-8">NO ORDERS CURRENTLY LOGGED IN THE SYSTEM.</p>
              ) : (
                <div className="border border-ink rounded-2xl overflow-hidden bg-white overflow-x-auto">
                  <table className="w-full text-left text-body-sm border-collapse min-w-[700px]">
                    <thead>
                      <tr className="bg-cream-card border-b border-ink text-ink font-display text-subheading tracking-wide">
                        <th className="p-3 pl-4">ORDER ID</th>
                        <th className="p-3">CUSTOMER</th>
                        <th className="p-3">SHIPPING ADDRESS</th>
                        <th className="p-3">TOTAL</th>
                        <th className="p-3">STATUS DISPATCH</th>
                        <th className="p-3 pr-4">PAY MODE</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((o) => (
                        <tr key={o.id} className="border-b border-ink/10 last:border-0 font-medium">
                          <td className="p-3 pl-4 font-display text-subheading text-citra-orange leading-none">{o.id}</td>
                          <td className="p-3 font-bold text-ink uppercase">{o.shippingAddress.name}</td>
                          <td className="p-3 text-caption text-ink/70 leading-normal max-w-xs truncate">
                            {o.shippingAddress.address}, {o.shippingAddress.city} - {o.shippingAddress.pincode}
                          </td>
                          <td className="p-3 font-dm-sans font-bold">₹{o.total.toLocaleString("en-IN")}</td>
                          <td className="p-3">
                            <select
                              value={o.status}
                              onChange={(e) => updateOrderStatus(o.id, e.target.value as any)}
                              className="border border-ink rounded-full px-3 py-1.5 text-xs font-bold font-dm-sans bg-cream-card text-ink focus:outline-none"
                            >
                              <option value="processing">PROCESSING (YELLOW)</option>
                              <option value="shipped">SHIPPED (ORANGE)</option>
                              <option value="delivered">DELIVERED (GREEN)</option>
                            </select>
                          </td>
                          <td className="p-3 pr-4 text-[11px] font-bold text-ink/65 uppercase">{o.paymentMethod}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

        </section>
      </div>

      {/* ================= ADD / EDIT PRODUCT MODAL ================= */}
      {isFormModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-ink/75" onClick={() => setIsFormModalOpen(false)} />
          
          <div className="relative bg-cream-card border-2 border-ink rounded-3xl-3 w-full max-w-lg p-8 z-10 space-y-6 overflow-y-auto max-h-[90vh]">
            <button
              onClick={() => setIsFormModalOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-full border border-ink hover:bg-citra-orange hover:text-ink transition-colors"
            >
              <X className="w-4 h-4 stroke-[2.5]" />
            </button>

            <h2 className="text-heading font-display tracking-wider text-ink">
              {editingProduct ? "EDIT DROP PRODUCT" : "CREATE NEW DROP"}
            </h2>

            <form onSubmit={handleSaveProduct} className="space-y-4 font-dm-sans text-body-sm text-ink">
              
              {/* Product Name */}
              <div className="space-y-1">
                <label className="text-[10px] text-ink/50 font-bold uppercase pl-2">PRODUCT NAME</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. DELHI CHANDNI CHOWK SWEATSHIRT"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="bg-white border border-ink rounded-full px-4 py-2 w-full text-body-sm focus:outline-none focus:border-2"
                />
              </div>

              {/* Product Description */}
              <div className="space-y-1">
                <label className="text-[10px] text-ink/50 font-bold uppercase pl-2">EDITORIAL DESCRIPTION</label>
                <textarea
                  required
                  rows={3}
                  placeholder="ENTER COPY WRITTEN LIKE A HUMAN..."
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  className="bg-white border border-ink rounded-2xl px-4 py-2 w-full text-body-sm focus:outline-none focus:border-2"
                />
              </div>

              {/* Price & Stock */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-ink/50 font-bold uppercase pl-2">PRICE (₹ INR)</label>
                  <input
                    type="number"
                    min="100"
                    max="50000"
                    required
                    value={formPrice}
                    onChange={(e) => setFormPrice(Number(e.target.value))}
                    className="bg-white border border-ink rounded-full px-4 py-2 w-full text-body-sm focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-ink/50 font-bold uppercase pl-2">WAREHOUSE STOCK</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={formStock}
                    onChange={(e) => setFormStock(Number(e.target.value))}
                    className="bg-white border border-ink rounded-full px-4 py-2 w-full text-body-sm focus:outline-none"
                  />
                </div>
              </div>

              {/* Category, Gender, Vector representation */}
              <div className="grid grid-cols-3 gap-2">
                <div className="space-y-1">
                  <label className="text-[10px] text-ink/50 font-bold uppercase pl-2">CATEGORY</label>
                  <select
                    value={formCategory}
                    onChange={(e: any) => setFormCategory(e.target.value)}
                    className="bg-white border border-ink rounded-full px-3 py-2 w-full text-xs focus:outline-none"
                  >
                    {CATEGORIES.map(c => (
                      <option key={c.id} value={c.id}>{c.label.toUpperCase()}</option>
                    ))}
                  </select>
                </div>
                
                <div className="space-y-1">
                  <label className="text-[10px] text-ink/50 font-bold uppercase pl-2">GENDER</label>
                  <select
                    value={formGender}
                    onChange={(e: any) => setFormGender(e.target.value)}
                    className="bg-white border border-ink rounded-full px-3 py-2 w-full text-xs focus:outline-none"
                  >
                    {GENDERS.map(g => (
                      <option key={g.id} value={g.id}>{g.label.toUpperCase()}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-ink/50 font-bold uppercase pl-2">VECTOR ART</label>
                  <select
                    value={formType}
                    onChange={(e) => setFormType(e.target.value)}
                    className="bg-white border border-ink rounded-full px-3 py-2 w-full text-xs focus:outline-none"
                  >
                    <option value="tee">T-SHIRT</option>
                    <option value="hoodie">HOODIE</option>
                    <option value="jacket">JACKET</option>
                    <option value="jeans">JEANS</option>
                    <option value="shorts">SHORTS</option>
                    <option value="sneaker">SNEAKER</option>
                    <option value="cap">CAP</option>
                  </select>
                </div>
              </div>

              {/* Action buttons */}
              <div className="pt-4 border-t border-ink/10 flex gap-4">
                <button
                  type="button"
                  onClick={() => setIsFormModalOpen(false)}
                  className="w-1/2 bg-transparent border border-ink text-ink py-2.5 rounded-full-2 font-medium uppercase text-center cursor-pointer"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  className="w-1/2 bg-citra-orange text-ink py-2.5 rounded-full-2 border border-ink/10 font-medium uppercase flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Check className="w-4 h-4 stroke-[2.5]" /> SAVE CHANGES
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
