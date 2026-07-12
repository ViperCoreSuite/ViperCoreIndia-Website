"use client";

import { useState } from "react";
import { FadeIn } from "./FadeIn";
import { Kicker } from "./Kicker";

function MockBillingUI() {
  return (
    <div className="w-full rounded-xl overflow-hidden border border-charcoal/10 bg-cream-50 shadow-lg">
      <div className="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-charcoal/5">
        <span className="text-[10px] text-muted font-mono uppercase tracking-[0.1em]">
          ViperCore POS
        </span>
        <span className="flex items-center gap-1.5 text-[9px] text-muted font-mono uppercase tracking-[0.1em]">
          <span className="w-1.5 h-1.5 rounded-full bg-gold" />
          Terminal 01
        </span>
      </div>
      <div className="p-4 space-y-3">
        <div className="flex gap-2">
          {["Dine-in", "Take Away"].map((t, i) => (
            <div
              key={t}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-medium transition-colors ${
                i === 0
                  ? "bg-charcoal text-cream"
                  : "bg-charcoal/5 text-muted hover:bg-charcoal/10"
              }`}
            >
              {t}
            </div>
          ))}
        </div>
        <div className="space-y-1.5">
          {[
            { name: "Grilled Chicken Shawarma", qty: 2, price: "AED 56.00" },
            { name: "Fresh Lime Mint", qty: 3, price: "AED 27.00" },
            { name: "Hummus Plate", qty: 1, price: "AED 22.00" },
          ].map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-charcoal/[0.03]"
            >
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 rounded bg-charcoal/5 flex items-center justify-center text-[10px] text-muted font-mono">
                  {item.qty}
                </span>
                <span className="text-[12px] text-charcoal font-medium">
                  {item.name}
                </span>
              </div>
              <span className="text-[11px] text-muted font-mono">
                {item.price}
              </span>
            </div>
          ))}
        </div>
        <div className="border-t border-charcoal/5 pt-2.5 flex items-center justify-between">
          <span className="text-[11px] text-muted">VAT 5%</span>
          <span className="text-[13px] font-bold text-charcoal">
            Total: AED 110.25
          </span>
        </div>
      </div>
    </div>
  );
}

function MockReceiptUI() {
  return (
    <div className="w-full max-w-[240px] mx-auto">
      <div className="bg-white rounded-lg shadow-lg border border-charcoal/5 p-4 font-mono text-[10px] leading-5 text-charcoal">
        <div className="text-center mb-3">
          <p className="text-[13px] font-bold">GRILL &amp; CO.</p>
          <p className="text-muted">Dubai Marina, UAE</p>
          <p className="text-muted">TRN: 100200300400500</p>
        </div>
        <div className="border-t border-dashed border-charcoal/10 my-2" />
        <div className="flex justify-between">
          <span>TOKEN: 47</span>
          <span>12/06/2026</span>
        </div>
        <div className="border-t border-dashed border-charcoal/10 my-2" />
        <div className="space-y-1">
          <div className="flex justify-between">
            <span>2x Shawarma</span>
            <span>56.00</span>
          </div>
          <div className="flex justify-between">
            <span>3x Lime Mint</span>
            <span>27.00</span>
          </div>
        </div>
        <div className="border-t border-dashed border-charcoal/10 my-2" />
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>83.00</span>
        </div>
        <div className="flex justify-between">
          <span>VAT 5%</span>
          <span>4.15</span>
        </div>
        <div className="border-t border-charcoal/10 my-2" />
        <div className="flex justify-between text-[12px] font-bold">
          <span>TOTAL</span>
          <span>AED 87.15</span>
        </div>
        <div className="text-center mt-3 text-muted">
          Thank you! Visit us again.
        </div>
      </div>
    </div>
  );
}

function MockReportsUI() {
  return (
    <div className="w-full rounded-xl overflow-hidden border border-charcoal/10 bg-cream-50 shadow-lg">
      <div className="px-4 py-3 border-b border-charcoal/5">
        <div className="flex items-center justify-between">
          <span className="text-[12px] font-bold text-charcoal">
            Today&apos;s Summary
          </span>
          <span className="text-[10px] text-muted font-mono">
            12 Jun 2026
          </span>
        </div>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[
            { label: "Revenue", value: "AED 4,280", change: "+12%" },
            { label: "Orders", value: "87", change: "+8%" },
            { label: "Avg. Ticket", value: "AED 49.20", change: "+3%" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center p-2.5 rounded-lg bg-white border border-charcoal/5"
            >
              <p className="text-[14px] font-bold text-charcoal">
                {stat.value}
              </p>
              <p className="text-[10px] text-muted mt-0.5">{stat.label}</p>
              <p className="text-[9px] text-green-600 font-medium mt-0.5">
                {stat.change}
              </p>
            </div>
          ))}
        </div>
        <div className="h-20 flex items-end gap-1 px-1">
          {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 100].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-charcoal/10 hover:bg-gold/40 transition-colors"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function MockInventoryUI() {
  return (
    <div className="w-full rounded-xl overflow-hidden border border-charcoal/10 bg-cream-50 shadow-lg">
      <div className="px-4 py-3 border-b border-charcoal/5 flex items-center justify-between">
        <span className="text-[12px] font-bold text-charcoal">Inventory</span>
        <span className="text-[10px] text-muted font-mono">128 items tracked</span>
      </div>
      <div className="p-4 space-y-2">
        {[
          { name: "Chicken Breast", stock: 24, unit: "kg", status: "ok" },
          { name: "Pita Bread", stock: 8, unit: "pcs", status: "low" },
          { name: "Olive Oil", stock: 0, unit: "ltr", status: "out" },
        ].map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between py-2 px-3 rounded-lg bg-white border border-charcoal/5"
          >
            <div>
              <p className="text-[11px] font-medium text-charcoal">{item.name}</p>
              <p className="text-[10px] text-muted">{item.stock} {item.unit} left</p>
            </div>
            <span
              className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                item.status === "ok"
                  ? "bg-green-100 text-green-700"
                  : item.status === "low"
                  ? "bg-amber-100 text-amber-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {item.status === "ok" ? "In Stock" : item.status === "low" ? "Low" : "Out"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function clsx(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

const tabs = [
  {
    id: "billing",
    label: "Billing",
    title: "Billing that stays out of your way",
    description:
      "Tap items, adjust quantities, apply discounts — the whole flow takes seconds. Hold bills mid-order, split payments, and send to kitchen without breaking stride. Built for speed during rush hour.",
    mock: <MockBillingUI />,
  },
  {
    id: "receipts",
    label: "Receipts",
    title: "Receipts that look like yours",
    description:
      "Full receipt editor with your TRN, logo, business hours, and custom fields. Preview live before you print. Thermal printer native — no drivers, no fuss.",
    mock: <MockReceiptUI />,
  },
  {
    id: "reports",
    label: "Reports",
    title: "Numbers that actually help",
    description:
      "Revenue by hour, category breakdowns, cashier performance, tax summaries — all updated in real-time. Export to Excel when your accountant asks. No waiting for end-of-month.",
    mock: <MockReportsUI />,
  },
  {
    id: "inventory",
    label: "Inventory",
    title: "Know what you have before you run out",
    description:
      "Track stock in real-time. Get low-stock alerts before it's too late. Auto-deduct on sales. See exactly what costs you money and what moves fast.",
    mock: <MockInventoryUI />,
  },
];

const featureCards = [
  {
    title: "VAT Compliant",
    description: "Automatic 5% VAT calculation on every item. Tax breakdowns on receipts. FTA-ready reports.",
    tag: "UAE",
  },
  {
    title: "Multi-User",
    description: "PIN-based login for each cashier. Track who made which sale. Role-based access control.",
    tag: "Team",
  },
  {
    title: "Table Management",
    description: "Visual floor layout. Track occupied tables, assign orders, manage turns during peak hours.",
    tag: "Dine-in",
  },
  {
    title: "Thermal Printing",
    description: "USB thermal printer support out of the box. No drivers. Print receipts and KOTs instantly.",
    tag: "Hardware",
  },
  {
    title: "Barcode Checkout",
    description: "Scan and go. Built for retail shops that need to move a queue fast, with product lookup by barcode or name.",
    tag: "Retail",
  },
  {
    title: "3 Themes",
    description: "Cream Charcoal, Navy Sunburst, Forest Cream. Match your brand. Switch instantly from Settings.",
    tag: "Design",
  },
];

export function Features() {
  const [activeTab, setActiveTab] = useState("billing");
  const activeFeature = tabs.find((t) => t.id === activeTab) || tabs[0];

  return (
    <section id="features" className="py-28">
      <div className="container-main">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <FadeIn>
            <Kicker>What you get</Kicker>
            <h2 className="section-title">
              Built for how you
              <br />
              actually work.
            </h2>
            <p className="section-sub">
              No bloat, no learning curve — just the tools a UAE restaurant or
              retail shop needs, running on hardware you already own.
            </p>
          </FadeIn>
        </div>

        {/* Feature Tabs with Live Mockup */}
        <FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mb-20">
            {/* Left: Tabs + Copy */}
            <div className="space-y-6">
              <div className="flex gap-1 bg-charcoal/5 rounded-xl p-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={clsx(
                      "flex-1 py-3.5 px-4 rounded-lg text-[13px] font-semibold transition-all duration-200 min-h-[44px]",
                      activeTab === tab.id
                        ? "bg-charcoal text-cream shadow-sm"
                        : "text-muted hover:text-charcoal hover:bg-charcoal/5"
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="min-h-[180px]">
                <h3 className="text-xl font-bold text-charcoal mb-3">
                  {activeFeature.title}
                </h3>
                <p className="text-[15px] text-muted leading-relaxed">
                  {activeFeature.description}
                </p>
              </div>
            </div>

            {/* Right: Live Mockup */}
            <div className="relative">
              <div className="absolute -inset-4 bg-cream-dark/40 rounded-2xl -z-10" />
              {activeFeature.mock}
            </div>
          </div>
        </FadeIn>

        {/* Feature Grid */}
        <FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featureCards.map((feature, i) => (
              <div
                key={feature.title}
                className="p-5 rounded-2xl border border-charcoal/[0.06] bg-cream-light hover:border-charcoal/10 transition-all duration-200 group"
              >
                <span className="inline-block px-2 py-0.5 rounded bg-charcoal/5 text-[10px] font-semibold text-muted uppercase tracking-wider mb-3">
                  {feature.tag}
                </span>
                <h4 className="text-[15px] font-bold text-charcoal mb-1.5 group-hover:text-gold transition-colors">
                  {feature.title}
                </h4>
                <p className="text-[13px] text-muted leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
