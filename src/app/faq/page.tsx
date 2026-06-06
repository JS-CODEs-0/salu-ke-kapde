"use client";

import Accordion from "@/components/Accordion";

export default function FAQPage() {
  const faqCategories = [
    {
      title: "DELIVERY & LOGISTICS DROPS",
      questions: [
        {
          q: "WHEN WILL MY ORDER DISPATCH FROM CHANDNI CHOWK?",
          a: "All streetwear catalog drops are prepped and packed within 24 hours of payment. Orders placed before 2PM IST usually dispatch the same day. You will receive an SMS and email notification with a tracking ID."
        },
        {
          q: "DO YOU SHIP INTERNATIONALLY OUTSIDE OF INDIA?",
          a: "Currently, we operate shipping channels exclusively within India. We are setting up global shipping pipelines to bring Delhi street fashion drop culture worldwide in late 2026. Keep an eye on our drop newsletter."
        },
        {
          q: "WHAT ARE THE SHIPPING CHARGES?",
          a: "Shipping is completely free on all orders above ₹999. For order subtotals below ₹999, we charge a flat shipping and logistics fee of ₹99. No hidden taxes or extra processing charges."
        }
      ]
    },
    {
      title: "SIZES, SWATCHES & CARE",
      questions: [
        {
          q: "HOW DO I CHOOSE THE PERFECT SIZE?",
          a: "Our hoodies, t-shirts, and jackets feature a boxy, heavy, slightly oversized streetwear drape. We recommend ordering your standard size if you prefer this loose style. For a fitted look, order one size down. Footwear runs true to UK sizes. Check our Size Guide on any product detail page for exact dimensions."
        },
        {
          q: "HOW SHOULD I WASH HEAVY COMBD COTTON SHIRTS?",
          a: "To preserve the raw screen prints and heavy fibers: wash inside out in cold water, use mild liquid detergent, wash with similar dark colors, and dry flat in the shade. Do not iron directly on the printed designs."
        }
      ]
    },
    {
      title: "RETURNS, REFUNDS & PAYMENTS",
      questions: [
        {
          q: "WHAT IS YOUR 30-DAY RETURN POLICY?",
          a: "We want you to wear what you are without second-guessing. If a garment doesn&apos;t fit or match your style, you can trigger a return or size exchange in your Account dashboard within 30 days of delivery. We will arrange a free reverse pickup. Garments must be unwashed, unworn, and have original zine tags intact."
        },
        {
          q: "IS RAZORPAY SECURE FOR PAYMENTS?",
          a: "Yes. Razorpay handles our checkout payments using industry-standard AES encryption. We accept all credit cards, debit cards, net banking, and in-app UPI wallets. We also support Cash on Delivery (COD) for zero extra fee."
        }
      ]
    }
  ];

  return (
    <div className="space-y-16 max-w-(--page-max-width) mx-auto px-4 select-none pt-4">
      
      {/* Page Header */}
      <div className="border-b border-ink/20 pb-6">
        <h1 className="text-display font-display text-ink tracking-wider mb-2">
          FAQ & SUPPORT
        </h1>
        <p className="text-body-sm text-ink/70 uppercase">
          POLICIES, PRODUCT DETAILS, AND DELHI HEADQUARTERS GUIDELINES.
        </p>
      </div>

      {/* Accordion Categories Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left column info */}
        <div className="lg:col-span-4 bg-citra-orange text-paper-white rounded-3xl-3 p-8 border border-ink/10 flex flex-col justify-between min-h-[300px]">
          <span className="text-caption font-dm-sans text-paper-white/60 tracking-widest uppercase block mb-6">
            SALU COMPLIANCE
          </span>
          <div className="space-y-2">
            <h3 className="text-heading font-display text-paper-white leading-none uppercase tracking-wide">
              REAL STUFF.<br />NO RUNAROUNDS.
            </h3>
            <p className="text-caption text-paper-white/80 font-medium uppercase leading-relaxed mt-4">
              WE VALUE YOUR TIME AND YOUR CHOICE. OUR CHANDNI CHOWK LOGISTICS CENTRE RESOLVES ALL COMPLAINTS WITHIN 24 BUSINESS HOURS.
            </p>
          </div>
        </div>

        {/* Right column: Accordions list */}
        <div className="lg:col-span-8 space-y-10">
          {faqCategories.map((category, idx) => (
            <div key={idx} className="space-y-4">
              <h3 className="text-heading-sm font-display text-citra-orange tracking-wide uppercase border-b border-ink/10 pb-2">
                {category.title}
              </h3>
              <div className="space-y-2">
                {category.questions.map((item, qIdx) => (
                  <Accordion key={qIdx} title={item.q}>
                    <p className="leading-relaxed text-ink/85">{item.a}</p>
                  </Accordion>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}
