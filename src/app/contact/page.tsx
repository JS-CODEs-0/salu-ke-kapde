"use client";

import { useState } from "react";
import { Send, MapPin, Phone, Mail } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}. Your message has been dispatched to the Chandni Chowk headquarters.`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="space-y-16 max-w-(--page-max-width) mx-auto px-4 select-none pt-4">
      
      {/* Page Header */}
      <div className="border-b border-ink/20 pb-6">
        <h1 className="text-display font-display text-ink tracking-wider mb-2">
          CONTACT US
        </h1>
        <p className="text-body-sm text-ink/70 uppercase">
          REACH OUT FOR CUSTOM DROPS, COLLABS, OR ORDER ENQUIRIES.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* ================= LEFT COLUMN: CONTACT DETAILS & FORM ================= */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-cream-card border border-ink/20 rounded-3xl-3 p-6 select-none font-dm-sans">
            <div className="space-y-2 text-center sm:text-left">
              <div className="text-citra-orange mb-1 flex justify-center sm:justify-start">
                <MapPin className="w-6 h-6 stroke-[2]" />
              </div>
              <h4 className="text-caption font-bold text-ink uppercase">HEADQUARTERS</h4>
              <p className="text-xs text-ink/70 leading-normal uppercase">
                SHOP 14, CHANDNI CHOWK MARKET, OLD DELHI, INDIA
              </p>
            </div>
            <div className="space-y-2 text-center sm:text-left">
              <div className="text-citra-orange mb-1 flex justify-center sm:justify-start">
                <Phone className="w-6 h-6 stroke-[2]" />
              </div>
              <h4 className="text-caption font-bold text-ink uppercase">MOBILE HOTLINE</h4>
              <p className="text-xs text-ink/70 leading-normal uppercase">
                +91 98765 43210 (10AM - 6PM IST)
              </p>
            </div>
            <div className="space-y-2 text-center sm:text-left">
              <div className="text-citra-orange mb-1 flex justify-center sm:justify-start">
                <Mail className="w-6 h-6 stroke-[2]" />
              </div>
              <h4 className="text-caption font-bold text-ink uppercase">EMAIL DIRECT</h4>
              <p className="text-xs text-ink/70 leading-normal uppercase">
                SALU@SALUKEKAPDE.COM
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-cream-card border border-ink/20 rounded-3xl-3 p-8 space-y-6">
            <h3 className="text-heading-sm font-display text-ink border-b border-ink/10 pb-3 uppercase tracking-wide">
              DISPATCH A MESSAGE
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-caption text-ink/60 font-semibold uppercase block pl-2">YOUR NAME</label>
                <input
                  type="text"
                  required
                  placeholder="ENTER FULL NAME..."
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-white border border-ink rounded-full px-5 py-3 w-full text-body-sm font-dm-sans focus:outline-none focus:border-2"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-caption text-ink/60 font-semibold uppercase block pl-2">EMAIL ADDRESS</label>
                <input
                  type="email"
                  required
                  placeholder="ENTER EMAIL ADDRESS..."
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-white border border-ink rounded-full px-5 py-3 w-full text-body-sm font-dm-sans focus:outline-none focus:border-2"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-caption text-ink/60 font-semibold uppercase block pl-2">YOUR MESSAGE</label>
              <textarea
                required
                rows={4}
                placeholder="WRITE TO US LIKE A HUMAN..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="bg-white border border-ink rounded-2xl px-5 py-3 w-full text-body-sm font-dm-sans focus:outline-none focus:border-2"
              />
            </div>

            <button
              type="submit"
              className="bg-citra-orange text-ink font-dm-sans text-body font-medium px-8 py-3 rounded-full-2 border border-ink/10 hover:opacity-90 active:scale-95 transition-all uppercase flex items-center gap-2 cursor-pointer w-fit select-none"
            >
              DISPATCH <Send className="w-4 h-4 stroke-[2.5]" />
            </button>
          </form>

        </div>

        {/* ================= RIGHT COLUMN: MAP PLACEHOLDER ================= */}
        <div className="lg:col-span-5 bg-cream-card border border-ink/20 rounded-3xl-3 p-8 flex flex-col justify-between min-h-[450px] select-none">
          <div className="space-y-2">
            <h3 className="text-heading-sm font-display text-ink uppercase tracking-wide">
              CHANDNI CHOWK STORE
            </h3>
            <p className="text-caption text-ink/60 uppercase font-semibold">
              COME VISIT OUR MAIN WORKSPACE AND BROWSE THE ARCHIVES LOCALLY.
            </p>
          </div>

          {/* Stylized Vector Map representation */}
          <div className="aspect-square bg-concrete-canvas rounded-2xl border border-ink/15 overflow-hidden flex items-center justify-center p-4 relative my-6">
            <svg width="100%" height="100%" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="map-dots" width="10" height="10" patternUnits="userSpaceOnUse">
                  <circle cx="5" cy="5" r="1" fill="var(--color-ink)" opacity="0.15" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#map-dots)" />
              
              {/* Brutalist Grid representing Old Delhi streets */}
              <line x1="20" y1="0" x2="20" y2="200" stroke="var(--color-ink)" strokeWidth="0.8" opacity="0.2" />
              <line x1="60" y1="0" x2="60" y2="200" stroke="var(--color-ink)" strokeWidth="0.8" opacity="0.2" />
              <line x1="100" y1="0" x2="100" y2="200" stroke="var(--color-ink)" strokeWidth="0.8" opacity="0.2" />
              <line x1="140" y1="0" x2="140" y2="200" stroke="var(--color-ink)" strokeWidth="0.8" opacity="0.2" />
              <line x1="180" y1="0" x2="180" y2="200" stroke="var(--color-ink)" strokeWidth="0.8" opacity="0.2" />

              <line x1="0" y1="40" x2="200" y2="40" stroke="var(--color-ink)" strokeWidth="0.8" opacity="0.2" />
              <line x1="0" y1="80" x2="200" y2="80" stroke="var(--color-ink)" strokeWidth="0.8" opacity="0.2" />
              <line x1="0" y1="120" x2="200" y2="120" stroke="var(--color-ink)" strokeWidth="0.8" opacity="0.2" />
              <line x1="0" y1="160" x2="200" y2="160" stroke="var(--color-ink)" strokeWidth="0.8" opacity="0.2" />

              {/* Metro Line outline */}
              <path d="M10 50 Q 80 50 100 110 T 190 150" fill="none" stroke="var(--color-ion-violet)" strokeWidth="3" opacity="0.4" />
              
              {/* Chandni Chowk main road */}
              <line x1="0" y1="100" x2="200" y2="100" stroke="var(--color-ink)" strokeWidth="2.5" />
              <text x="5" y="94" fontSize="8" fontFamily="var(--font-dm-sans)" fontWeight="bold" fill="var(--color-ink)" opacity="0.5">CHANDNI CHOWK ROAD</text>
              
              {/* Store marker Pin */}
              <g transform="translate(100, 100)">
                <circle cx="0" cy="0" r="12" fill="var(--color-citra-orange)" opacity="0.25" className="animate-ping" />
                <circle cx="0" cy="0" r="6" fill="var(--color-citra-orange)" stroke="var(--color-ink)" strokeWidth="1.5" />
                <path d="M-8 -22 L8 -22 L4 -10 L-4 -10 Z" fill="var(--color-ink)" />
                <text x="0" y="-14" fontSize="7" fontFamily="var(--font-pp-neue-corp-compact)" fill="var(--color-paper-white)" textAnchor="middle">SALU</text>
              </g>
            </svg>
          </div>

          <div className="border-t border-ink/10 pt-4 text-[10px] text-ink/50 font-bold uppercase leading-normal">
            * NEAREST METRO: CHANDNI CHOWK (YELLOW LINE). EXIT FROM GATE NUMBER 3 AND WALK 200 METERS EASTWARDS.
          </div>
        </div>

      </div>

    </div>
  );
}
