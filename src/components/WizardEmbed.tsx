"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { clsx } from "clsx";
import {
  ChevronRight, ChevronLeft, Check, Receipt, Star, ChefHat, Boxes, Layers,
  Wallet, History, TrendingUp, Contact, SlidersHorizontal, LogOut,
  Search, Plus, Lock, Tags, Leaf, ArrowLeft, ArrowRight, AlertTriangle,
} from "lucide-react";

/* The app's onboarding wizard, ported from
 * ViperCoreUAERestaurant/src/renderer/components/OnboardingWizard.jsx
 * (last synced 2026-12-12 against ViperCoreSuite, the India restaurant app). This is the REAL component, not a re-drawn
 * imitation: the step previews use the app's own design-system classes,
 * ported verbatim into wizard-embed.css, and the theme picker genuinely
 * re-themes the demo (the app's three presets, applied to the embed root
 * instead of the app root; ipc persistence removed, nothing else).
 *
 * The wizard was designed full-screen, so it renders on a fixed 1080x660
 * canvas and transform-scales to its container. The mock screens are inert
 * (out of the tab order and the a11y tree); only the wizard chrome (dots,
 * Back / Next, theme cards) is interactive. "Get Started" loops back to the
 * first slide: on the website the tour is a demo, not a gate. */

const CANVAS_W = 960;
const CANVAS_H = 630;

/* Phones get a narrower canvas so the same frame scales to roughly half size
 * instead of a third: the app sidebar is dropped from the mock screens and
 * the step caption moves out of the scaled area to sit below it at full
 * size. The breakpoint must match .wizemb-stage in wizard-embed.css. */
const COMPACT_W = 640;
const COMPACT_H = 532;
const COMPACT_QUERY = "(max-width: 39.999rem)";

const CompactContext = createContext(false);

/* lib/themePresets.js, verbatim, plus the two --accent vars index.css
 * derives from the sidebar colour. */
const THEME_PRESETS = {
  creamCharcoal: {
    "--bg-app": "#EEE5DA", "--bg-sidebar": "#262424", "--bg-card": "#EEE5DA",
    "--bg-input": "#EEE5DA", "--bg-hover": "rgba(38, 36, 36, 0.06)",
    "--bg-active": "rgba(38, 36, 36, 0.12)",
    "--text-on-dark": "#EEE5DA", "--text-on-light": "#262424", "--text-muted": "#6B6B6B",
    "--border-on-dark": "rgba(238, 229, 218, 0.28)", "--border-on-light": "#262424",
    "--border-subtle": "rgba(38, 36, 36, 0.14)",
    "--btn-primary-bg": "#262424", "--btn-primary-text": "#EEE5DA",
    "--btn-secondary-bg": "#EEE5DA", "--btn-secondary-text": "#262424",
    "--btn-secondary-border": "#262424",
    "--btn-ghost-bg": "transparent", "--btn-ghost-text": "#262424",
    "--btn-ghost-border": "#262424",
    "--status-error": "#9A3B2E", "--status-success": "#3F6B4A", "--status-warning": "#A66A2D",
    "--accent": "#262424", "--accent-foreground": "#EEE5DA",
  },
  navySunburst: {
    "--bg-app": "#FFF7E6", "--bg-sidebar": "#0A122A", "--bg-card": "#FFF7E6",
    "--bg-input": "#FFF7E6", "--bg-hover": "rgba(10, 18, 42, 0.08)",
    "--bg-active": "rgba(10, 18, 42, 0.16)",
    "--text-on-dark": "#FFF7E6", "--text-on-light": "#0A122A", "--text-muted": "#6B6B6B",
    "--border-on-dark": "rgba(255, 247, 230, 0.32)", "--border-on-light": "#0A122A",
    "--border-subtle": "rgba(10, 18, 42, 0.16)",
    "--btn-primary-bg": "#0A122A", "--btn-primary-text": "#FFF7E6",
    "--btn-secondary-bg": "#FFF7E6", "--btn-secondary-text": "#0A122A",
    "--btn-secondary-border": "#0A122A",
    "--btn-ghost-bg": "transparent", "--btn-ghost-text": "#0A122A",
    "--btn-ghost-border": "#0A122A",
    "--status-error": "#9C3B30", "--status-success": "#3D6B52", "--status-warning": "#B8791F",
    "--accent": "#0A122A", "--accent-foreground": "#FFF7E6",
  },
  forestCream: {
    "--bg-app": "#F0EDE5", "--bg-sidebar": "#004643", "--bg-card": "#F0EDE5",
    "--bg-input": "#F0EDE5", "--bg-hover": "rgba(0, 70, 67, 0.08)",
    "--bg-active": "rgba(0, 70, 67, 0.16)",
    "--text-on-dark": "#F0EDE5", "--text-on-light": "#004643", "--text-muted": "#6B6B6B",
    "--border-on-dark": "rgba(240, 237, 229, 0.32)", "--border-on-light": "#004643",
    "--border-subtle": "rgba(0, 70, 67, 0.16)",
    "--btn-primary-bg": "#004643", "--btn-primary-text": "#F0EDE5",
    "--btn-secondary-bg": "#F0EDE5", "--btn-secondary-text": "#004643",
    "--btn-secondary-border": "#004643",
    "--btn-ghost-bg": "transparent", "--btn-ghost-text": "#004643",
    "--btn-ghost-border": "#004643",
    "--status-error": "#96392E", "--status-success": "#2F6B4F", "--status-warning": "#A3701F",
    "--accent": "#004643", "--accent-foreground": "#F0EDE5",
  },
} as const;

type PresetKey = keyof typeof THEME_PRESETS;

/* components/ui/button.jsx, the variants and sizes the wizard uses. */
type EButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  size?: "default" | "sm";
};

function EButton({ variant = "primary", size = "default", className, ...props }: EButtonProps) {
  return (
    <button
      type="button"
      tabIndex={-1}
      className={clsx(
        "ebtn inline-flex items-center justify-center",
        `ebtn--${variant}`,
        size === "sm" ? "h-8 px-3 text-xs" : "h-10 px-4 py-2 text-sm",
        className,
      )}
      {...props}
    />
  );
}

/* ── Mock chrome ── */

function MockSidebar({ activeItem }: { activeItem: string }) {
  const items = [
    { Icon: Receipt, label: "Billing" },
    { Icon: Star, label: "Quick keys" },
    { Icon: ChefHat, label: "Menu" },
    { Icon: Boxes, label: "Inventory" },
    { Icon: Layers, label: "Categories" },
    { Icon: Wallet, label: "Cash drawer" },
    { Icon: History, label: "History" },
    { Icon: TrendingUp, label: "Reports" },
    { Icon: Contact, label: "Customers" },
    { Icon: SlidersHorizontal, label: "Settings" },
  ];

  return (
    <div className="flex flex-col shrink-0 h-full" style={{ width: 176, backgroundColor: "var(--bg-sidebar)" }}>
      <div className="px-4 py-3 flex items-center gap-2" style={{ borderBottom: "1px solid var(--border-on-dark)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/ViperCoreLOGO.png" alt="" className="wizemb-logo rounded" />
        <span className="text-[11px] font-bold tracking-widest" style={{ color: "var(--text-on-dark)" }}>
          ViperCore
        </span>
      </div>
      <div className="flex-1 min-h-0 overflow-hidden py-2 px-2 space-y-0.5">
        {items.map(({ Icon, label }) => {
          const active = label === activeItem;
          return (
            <div
              key={label}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-[11px]"
              style={{
                backgroundColor: active ? "var(--bg-hover)" : "transparent",
                color: "var(--text-on-dark)",
                opacity: active ? 1 : 0.45,
                fontWeight: active ? 600 : 400,
              }}
            >
              <Icon size={14} strokeWidth={active ? 2.5 : 1.5} />
              {label}
            </div>
          );
        })}
      </div>
      <div className="px-3 py-2" style={{ borderTop: "1px solid var(--border-on-dark)" }}>
        <div className="flex items-center gap-2 px-3 py-1.5 text-xs" style={{ color: "var(--text-on-dark)", opacity: 0.45 }}>
          <LogOut size={12} />
          Sign out
        </div>
      </div>
    </div>
  );
}

function MockFrame({ activeItem, title, children }: { activeItem: string; title: string; children: React.ReactNode }) {
  const compact = useContext(CompactContext);
  const [today, setToday] = useState("");
  useEffect(() => {
    setToday(new Date().toLocaleDateString("en-GB", { weekday: "long", year: "numeric", month: "long", day: "numeric" }));
  }, []);

  return (
    <div
      inert
      className="flex w-full rounded-2xl overflow-hidden"
      style={{ maxWidth: 1000, height: 500, boxShadow: "0 20px 60px rgba(0,0,0,0.4)", pointerEvents: "none" }}
    >
      {!compact && <MockSidebar activeItem={activeItem} />}
      <div className="flex-1 flex flex-col min-w-0" style={{ backgroundColor: "var(--bg-app)" }}>
        <div className="px-5 py-3 flex items-center justify-between" style={{ borderBottom: "1px solid var(--border-subtle)" }}>
          <span className="text-sm font-bold" style={{ color: "var(--text-on-light)" }}>{title}</span>
          <span className="text-[11px]" style={{ color: "var(--text-muted)" }}>{today}</span>
        </div>
        <div className="flex-1 min-h-0 overflow-hidden px-5 py-4">
          {children}
        </div>
      </div>
    </div>
  );
}

/* ── The app's real data-page primitives ── */

function StatTiles({ items }: { items: { label: string; value: string; tone?: string }[] }) {
  return (
    <div className="dp-stats">
      {items.map((s) => (
        <div className="dp-stat" key={s.label}>
          <p className="dp-stat-label">{s.label}</p>
          <p className="dp-stat-value" style={{ whiteSpace: "nowrap", ...(s.tone ? { color: s.tone } : {}) }}>{s.value}</p>
        </div>
      ))}
    </div>
  );
}

type DTCol = { label: string; num?: boolean; actions?: boolean };

function DT({ cols, rows }: { cols: DTCol[]; rows: React.ReactNode[][] }) {
  return (
    <div className="dt-wrap" style={{ flex: "1 1 auto" }}>
      <table className="dt">
        <thead>
          <tr>
            {cols.map((c) => (
              <th key={c.label} className={c.num ? "dt-num" : c.actions ? "dt-actions" : undefined}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((cell, j) => {
                const c = cols[j];
                return <td key={j} className={c.num ? "dt-num" : c.actions ? "dt-actions" : undefined}>{cell}</td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ToolSearch({ placeholder, width = "w-64" }: { placeholder: string; width?: string }) {
  return (
    <div className="relative">
      <Search size={15} aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--text-muted)" }} />
      <input readOnly value="" placeholder={placeholder} className={`setup-field pl-9 pr-3 text-sm ${width}`} />
    </div>
  );
}

function ToolSelect({ label, width = "w-auto" }: { label: string; width?: string }) {
  return (
    <select disabled value="" onChange={() => {}} aria-label={label} className={`setup-field ${width} px-3 text-sm`}>
      <option value="">{label}</option>
    </select>
  );
}

function Switch({ checked }: { checked: boolean }) {
  return (
    <span className="relative inline-flex items-center">
      <span className="block w-11 h-6 rounded-full" style={{ backgroundColor: checked ? "var(--btn-primary-bg)" : "var(--border-subtle)" }} />
      <span className="absolute top-1 left-1 w-4 h-4 rounded-full" style={{ backgroundColor: checked ? "var(--btn-primary-text)" : "var(--bg-card)", transform: checked ? "translateX(20px)" : "translateX(0)" }} />
    </span>
  );
}

function PageHeader({ title, sub }: { title: string; sub: string }) {
  return (
    <header>
      <h1 className="dp-title">{title}</h1>
      <p className="dp-sub">{sub}</p>
    </header>
  );
}

/* ── Billing mock ── */

function BillingMock() {
  const menu = [
    { name: "Paneer Tikka", price: "240.00", stock: "Available: 40" },
    { name: "Chicken 65", price: "260.00", stock: "Available: 12" },
    { name: "Butter Naan", price: "60.00", stock: "Available: 80" },
    { name: "Biryani", price: "280.00", stock: "Out of stock", out: true },
  ];
  return (
    <MockFrame activeItem="Billing" title="Billing">
      <div className="grid gap-3 h-full min-h-0" style={{ gridTemplateColumns: "1.6fr 1fr" }}>
        <section className="flex flex-col min-w-0 gap-2.5 overflow-hidden">
          <div className="inline-flex rounded-lg overflow-hidden self-start" style={{ border: "1px solid var(--border-subtle)" }}>
            <span className="px-3 py-1.5 text-xs font-semibold" style={{ backgroundColor: "var(--btn-primary-bg)", color: "var(--btn-primary-text)" }}>Dine-in</span>
            <span className="px-3 py-1.5 text-xs font-semibold" style={{ color: "var(--text-on-light)" }}>Take-away</span>
          </div>
          <input readOnly value="" placeholder="Search any item by name or ID" className="surface-input h-11 w-full rounded-xl px-4 text-sm" />
          <div>
            <div className="flex items-center gap-1.5 mb-1.5">
              <Leaf className="h-3 w-3" style={{ color: "var(--text-muted)" }} />
              <span className="text-[11px] font-medium" style={{ color: "var(--text-muted)" }}>Diet</span>
            </div>
            <div className="flex gap-2">
              {["Any", "Veg", "Non-veg"].map((d, i) => (
                <span key={d} className="px-3 py-1 rounded-lg text-[11px] font-semibold" style={i === 0 ? { backgroundColor: "var(--btn-primary-bg)", color: "var(--btn-primary-text)" } : { border: "1px solid var(--btn-secondary-border)", color: "var(--text-on-light)" }}>{d}</span>
              ))}
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5 mb-1.5">
              <Tags className="h-3 w-3" style={{ color: "var(--text-muted)" }} />
              <span className="text-[11px] font-medium" style={{ color: "var(--text-muted)" }}>Categories</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {["All", "Starters", "Mains", "Drinks", "Desserts"].map((c, i) => (
                <span key={c} className="px-3 py-1 rounded-lg text-[11px] font-semibold" style={i === 0 ? { backgroundColor: "var(--btn-primary-bg)", color: "var(--btn-primary-text)" } : { border: "1px solid var(--btn-secondary-border)", color: "var(--text-on-light)" }}>{c}</span>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 min-h-0 overflow-hidden">
            {menu.map((m) => (
              <div key={m.name} className="rounded-xl p-3 text-left" style={{ border: "1px solid var(--border-on-light)", backgroundColor: "var(--bg-input)" }}>
                <p className="font-semibold text-xs" style={{ color: "var(--text-on-light)" }}>{m.name}</p>
                <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>₹{m.price}</p>
                <p className="text-[11px] mt-2" style={{ color: m.out ? "var(--status-error)" : "var(--text-muted)" }}>{m.stock}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="surface-card rounded-2xl p-3 flex flex-col gap-2 min-h-0 overflow-hidden">
          <h3 className="text-sm font-semibold" style={{ color: "var(--text-on-light)" }}>Current bill</h3>
          {[{ n: "Paneer Tikka", q: 2, t: "480.00" }, { n: "Butter Naan", q: 3, t: "180.00" }].map((l) => (
            <div key={l.n} className="rounded-lg p-2" style={{ border: "1px solid var(--border-on-light)" }}>
              <div className="flex items-start justify-between">
                <span className="text-xs font-semibold" style={{ color: "var(--text-on-light)" }}>{l.n}</span>
                <span className="text-[11px]" style={{ color: "var(--status-error)" }}>Remove</span>
              </div>
              <div className="flex items-center justify-between mt-1.5">
                <span className="surface-input rounded-lg px-2 text-xs inline-flex items-center" style={{ height: "1.6rem", width: "3rem" }}>{l.q}</span>
                <span className="text-xs font-semibold" style={{ color: "var(--text-on-light)" }}>₹{l.t}</span>
              </div>
            </div>
          ))}
          <div className="rounded-lg p-2.5 text-xs mt-auto space-y-0.5" style={{ backgroundColor: "var(--bg-input)", border: "1px solid var(--border-on-light)" }}>
            <div className="flex justify-between" style={{ color: "var(--text-on-light)" }}><span>Subtotal</span><span>₹660.00</span></div>
            <div className="flex justify-between" style={{ color: "var(--text-on-light)" }}><span>CGST (2.5%)</span><span>₹16.50</span></div>
            <div className="flex justify-between" style={{ color: "var(--text-on-light)" }}><span>SGST (2.5%)</span><span>₹16.50</span></div>
            <div className="flex justify-between font-semibold text-sm" style={{ color: "var(--text-on-light)" }}><span>Total</span><span>₹693.00</span></div>
          </div>
          <div className="flex gap-1.5">
            {["Cash", "Card"].map((p, i) => (
              <span key={p} className="flex-1 text-center py-1.5 rounded-lg text-[11px] font-bold" style={i === 0 ? { backgroundColor: "var(--accent)", color: "var(--accent-foreground)" } : { border: "1px solid var(--border-subtle)", color: "var(--text-muted)" }}>{p}</span>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <EButton variant="secondary" size="sm">Hold bill</EButton>
            <EButton variant="secondary" size="sm">Held bills</EButton>
            <EButton size="sm">Save bill</EButton>
          </div>
        </section>
      </div>
    </MockFrame>
  );
}

/* ── Quick Keys mock ── */

function QuickKeysMock() {
  const keys = [
    { name: "Paneer Tikka", price: "240.00" },
    { name: "Biryani", price: "280.00" },
    { name: "Butter Naan", price: "60.00" },
    { name: "Masala Chai", price: "30.00" },
    { name: "Chicken 65", price: "260.00" },
    { name: "Mango Lassi", price: "90.00" },
    { name: "Gulab Jamun", price: "70.00" },
    { name: "Veg Roll", price: "120.00" },
  ];
  return (
    <MockFrame activeItem="Quick keys" title="Quick keys">
      <div className="flex flex-col h-full gap-4 overflow-hidden">
        <section className="surface-card rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold" style={{ color: "var(--text-on-light)" }}>Quick keys</h2>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>Fast-access buttons for your most popular items. Tap to add to cart from Billing.</p>
            </div>
            <EButton size="sm">Add quick key</EButton>
          </div>
        </section>
        <section className="grid grid-cols-4 gap-3">
          {keys.map((k) => (
            <div key={k.name} className="surface-card rounded-xl p-3 text-center space-y-1.5">
              <p className="text-sm font-bold leading-tight" style={{ color: "var(--text-on-light)" }}>{k.name}</p>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>₹{k.price}</p>
              <div className="flex items-center justify-center gap-1 pt-1">
                <span className="h-7 w-7 rounded-md inline-flex items-center justify-center" style={{ color: "var(--text-muted)", border: "1px solid var(--border-subtle)" }}><ArrowLeft size={13} /></span>
                <span className="h-7 w-7 rounded-md inline-flex items-center justify-center" style={{ color: "var(--text-muted)", border: "1px solid var(--border-subtle)" }}><ArrowRight size={13} /></span>
              </div>
            </div>
          ))}
        </section>
      </div>
    </MockFrame>
  );
}

/* ── Menu mock ── */

function MenuMock() {
  const rows: React.ReactNode[][] = [
    ["101", "Paneer Tikka", "₹240.00", "40", <span key="s">Healthy</span>, "Active", <EButton key="e" size="sm" variant="secondary">Edit</EButton>],
    ["102", "Chicken 65", "₹260.00", "12", <span key="s" style={{ color: "var(--status-warning)" }}>Low</span>, "Active", <EButton key="e" size="sm" variant="secondary">Edit</EButton>],
    ["118", "Butter Naan", "₹60.00", "80", <span key="s">Healthy</span>, "Active", <EButton key="e" size="sm" variant="secondary">Edit</EButton>],
    ["124", "Biryani", "₹280.00", "0", <span key="s" style={{ color: "var(--status-error)" }}>Out</span>, "Off", <EButton key="e" size="sm" variant="secondary">Edit</EButton>],
  ];
  return (
    <MockFrame activeItem="Menu" title="Menu">
      <div className="dp-page">
        <PageHeader title="Menu items" sub="24 items · 21 active · 3 off · 5 categories" />
        <div className="dp-toolbar">
          <ToolSearch placeholder="Search items, category…" width="w-56" />
          <ToolSelect label="All categories" />
          <ToolSelect label="All types" />
          <div className="dp-toolbar-spacer" />
          <EButton className="h-11 gap-1.5"><Plus size={16} />Add item</EButton>
        </div>
        <DT
          cols={[{ label: "ID", num: true }, { label: "Item" }, { label: "Price", num: true }, { label: "Stock", num: true }, { label: "Status" }, { label: "Active" }, { label: "Actions", actions: true }]}
          rows={rows}
        />
      </div>
    </MockFrame>
  );
}

/* ── Inventory mock ── */

function InventoryMock() {
  const rows: React.ReactNode[][] = [
    ["Paneer", "Dairy", "₹320.00", "8 kg", "5 kg", <span key="s">Healthy</span>, <EButton key="a" size="sm" variant="secondary">Adjust</EButton>],
    ["Basmati Rice", "Dry goods", "₹210.00", "4 kg", "6 kg", <span key="s" className="inline-flex items-center gap-1" style={{ color: "var(--status-warning)" }}><AlertTriangle size={12} />Low stock</span>, <EButton key="a" size="sm" variant="secondary">Adjust</EButton>],
    ["Chicken", "Meat", "₹480.00", "0 kg", "4 kg", <span key="s" className="inline-flex items-center gap-1" style={{ color: "var(--status-error)" }}><AlertTriangle size={12} />Out of stock</span>, <EButton key="a" size="sm" variant="secondary">Adjust</EButton>],
    ["Butter", "Dairy", "₹150.00", "12 kg", "3 kg", <span key="s">Healthy</span>, <EButton key="a" size="sm" variant="secondary">Adjust</EButton>],
  ];
  return (
    <MockFrame activeItem="Inventory" title="Inventory">
      <div className="dp-page">
        <PageHeader title="Inventory" sub="Track stock, catch low inventory early, and keep an audit trail of adjustments." />
        <StatTiles items={[
          { label: "Tracked items", value: "42" },
          { label: "Low stock", value: "3", tone: "var(--status-warning)" },
          { label: "Out of stock", value: "1", tone: "var(--status-error)" },
          { label: "Stock value", value: "₹18,650.00" },
        ]} />
        <div className="dp-toolbar">
          <input readOnly value="" placeholder="Search by item, category, or ID" className="setup-field w-64 px-3.5 text-sm" />
          <ToolSelect label="Tracked only" />
          <ToolSelect label="All statuses" />
          <div className="dp-toolbar-spacer" />
          <EButton variant="secondary" className="h-11">Refresh</EButton>
        </div>
        <DT
          cols={[{ label: "Item" }, { label: "Category" }, { label: "Price", num: true }, { label: "Stock", num: true }, { label: "Reorder", num: true }, { label: "Status" }, { label: "Actions", actions: true }]}
          rows={rows}
        />
      </div>
    </MockFrame>
  );
}

/* ── Categories mock ── */

function CategoriesMock() {
  const actions = (activate: boolean) => (
    <div className="flex justify-end gap-2">
      <EButton size="sm" variant="secondary">Edit</EButton>
      <EButton size="sm" variant="ghost">{activate ? "Activate" : "Deactivate"}</EButton>
    </div>
  );
  const rows: React.ReactNode[][] = [
    ["Starters", <span key="s">Active</span>, actions(false)],
    ["Mains", <span key="s">Active</span>, actions(false)],
    ["Beverages", <span key="s" style={{ color: "var(--text-muted)" }}>Inactive</span>, actions(true)],
    ["Desserts", <span key="s">Active</span>, actions(false)],
  ];
  return (
    <MockFrame activeItem="Categories" title="Categories">
      <div className="dp-page">
        <PageHeader title="Categories" sub="Group menu items so billing stays fast. 5 total." />
        <div className="dp-toolbar">
          <input readOnly value="" placeholder="Search categories" className="setup-field w-64 px-3.5 text-sm" />
          <ToolSelect label="All statuses" />
          <div className="dp-toolbar-spacer" />
          <EButton className="h-11">Add category</EButton>
        </div>
        <DT cols={[{ label: "Name" }, { label: "Status" }, { label: "Actions", actions: true }]} rows={rows} />
      </div>
    </MockFrame>
  );
}

/* ── Cash Drawer mock ── */

function CashDrawerMock() {
  const rows: React.ReactNode[][] = [
    ["12:40", "Cash out", "−₹350.00", "Vegetables", "Ananya"],
    ["13:15", "Sale", "+₹1,240.00", "Bill 1041", "Arjun"],
    ["15:18", "Cash in", "+₹500.00", "Change from bank", "Arjun"],
  ];
  return (
    <MockFrame activeItem="Cash drawer" title="Cash drawer">
      <div className="dp-page">
        <PageHeader title="Cash drawer" sub="Open since 09:02. Count the cash before closing." />
        <div className="dp-toolbar">
          <div className="dp-toolbar-spacer" />
          <EButton variant="secondary" className="h-11 gap-1.5"><Plus size={14} />Add movement</EButton>
          <EButton className="h-11 gap-1.5"><Lock size={14} />Close drawer</EButton>
        </div>
        <StatTiles items={[
          { label: "Opening float", value: "₹2,000.00" },
          { label: "Cash in", value: "+₹1,740.00" },
          { label: "Cash out", value: "−₹350.00" },
          { label: "Expected in drawer", value: "₹3,390.00" },
        ]} />
        <DT
          cols={[{ label: "Time" }, { label: "Type" }, { label: "Amount", num: true }, { label: "Description" }, { label: "Recorded by" }]}
          rows={rows}
        />
      </div>
    </MockFrame>
  );
}

/* ── History mock ── */

/* The app's date format (lib/date.js § formatDateForDisplay): 12 Dec 2026. */
function appDate(d: Date): string {
  return `${String(d.getDate()).padStart(2, "0")} ${d.toLocaleString("en-US", { month: "short" })} ${d.getFullYear()}`;
}

function HistoryMock() {
  /* Today and yesterday, as in the app. Set after mount so the server render
   * and the first client render agree. */
  const [days, setDays] = useState<[string, string]>(["", ""]);
  useEffect(() => {
    setDays([appDate(new Date()), appDate(new Date(Date.now() - 86400000))]);
  }, []);
  const [today, yesterday] = days;
  const rows: React.ReactNode[][] = [
    ["1042", today, "Ananya", "Dine-in", "₹690.00", "₹34.50"],
    ["1041", today, "Arjun", "Take-away", "₹1,120.00", "₹56.00"],
    ["1040", yesterday, "Ananya", "Dine-in", "₹440.00", "₹22.00"],
    ["1039", yesterday, "Priya", "Dine-in", "₹860.00", "₹43.00"],
  ];
  return (
    <MockFrame activeItem="History" title="History">
      <div className="dp-page">
        <PageHeader title="Order history" sub="Past orders by date range. Deleting a record moves it to deleted orders." />
        <div className="dp-toolbar" style={{ alignItems: "flex-end" }}>
          <div>
            <span className="dp-group-label">From</span>
            <input readOnly value={yesterday} className="setup-field w-40 px-3 text-sm" />
          </div>
          <div>
            <span className="dp-group-label">To</span>
            <input readOnly value={today} className="setup-field w-40 px-3 text-sm" />
          </div>
          <div>
            <span className="dp-group-label">Order type</span>
            <ToolSelect label="All types" width="w-36" />
          </div>
          <div className="dp-toolbar-spacer" />
          <EButton variant="secondary" className="h-11">Export Excel</EButton>
          <EButton className="h-11">Show history</EButton>
        </div>
        <StatTiles items={[
          { label: "Orders", value: "4" },
          { label: "Total amount", value: "₹3,110.00" },
          { label: "Total tax", value: "₹155.50" },
        ]} />
        <DT
          cols={[{ label: "Bill no", num: true }, { label: "Date", num: true }, { label: "Cashier" }, { label: "Type" }, { label: "Price", num: true }, { label: "Tax", num: true }]}
          rows={rows}
        />
      </div>
    </MockFrame>
  );
}

/* ── Reports mock ── */

function ReportsMock() {
  const bars = [
    { d: "Yesterday", v: 66, label: "₹8,470" },
    { d: "Today", v: 100, label: "₹12,450" },
  ];
  return (
    <MockFrame activeItem="Reports" title="Reports">
      <div className="dp-page">
        <PageHeader title="Reports" sub="Today at a glance, against yesterday." />
        <div className="dp-toolbar" style={{ alignItems: "flex-end" }}>
          <div className="dp-toolbar-spacer" />
          <EButton className="h-11">Refresh</EButton>
        </div>
        <StatTiles items={[
          { label: "Today revenue", value: "₹12,450.00" },
          { label: "Today sales", value: "46" },
          { label: "Today tax", value: "₹622.50" },
          { label: "Yesterday revenue", value: "₹8,470.00" },
        ]} />
        <div className="grid gap-4" style={{ gridTemplateColumns: "1.3fr 1fr", height: 172 }}>
          <div className="dp-figure flex flex-col min-h-0">
            <p className="dp-figure-title">Today vs yesterday revenue</p>
            <div className="flex-1 min-h-0 flex flex-col">
              <div className="flex items-end justify-around flex-1 min-h-0 px-6" style={{ borderBottom: "1px solid var(--border-on-light)" }}>
                {bars.map((b) => (
                  <div key={b.d} className="flex flex-col items-center justify-end gap-1 h-full" style={{ width: 72 }}>
                    <span className="text-[10px] font-semibold" style={{ color: "var(--text-on-light)" }}>{b.label}</span>
                    <div className="w-full" style={{ height: `${b.v}%`, backgroundColor: "var(--chart-1)", borderRadius: "3px 3px 0 0" }} />
                  </div>
                ))}
              </div>
              <div className="flex justify-around px-6 pt-1.5">
                {bars.map((b) => (
                  <span key={b.d} className="text-[10px] text-center" style={{ width: 72, color: "var(--text-muted)" }}>{b.d}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="dp-figure flex flex-col min-h-0">
            <p className="dp-figure-title">Most sold items</p>
            <table className="dt">
              <thead><tr><th className="dt-num" style={{ width: "2rem" }}>#</th><th>Item</th></tr></thead>
              <tbody>
                {["Biryani", "Paneer Tikka", "Butter Naan", "Mango Lassi"].map((n, i) => (
                  <tr key={n}><td className="dt-num">{i + 1}</td><td className="font-medium">{n}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </MockFrame>
  );
}

/* ── Customers mock ── */

function CustomersMock() {
  const rows: React.ReactNode[][] = [
    ["Ananya Sharma", "+91 98765 43210", "ananya@mail.com", "Bandra, Mumbai", <EButton key="e" size="sm" variant="secondary">Edit</EButton>],
    ["Arjun Mehta", "+91 98450 67890", "arjun@mail.com", "Koramangala, Bengaluru", <EButton key="e" size="sm" variant="secondary">Edit</EButton>],
    ["Priya Menon", "+91 97654 12390", "priya@mail.com", "Anna Nagar, Chennai", <EButton key="e" size="sm" variant="secondary">Edit</EButton>],
    ["James Lee", "+91 99887 20841", "james@mail.com", "Connaught Place, Delhi", <EButton key="e" size="sm" variant="secondary">Edit</EButton>],
  ];
  return (
    <MockFrame activeItem="Customers" title="Customers">
      <div className="dp-page">
        <PageHeader title="Customers" sub="128 customers · used to attach a name and number to a bill." />
        <div className="dp-toolbar">
          <ToolSearch placeholder="Search by name, phone, or email" width="w-72" />
          <div className="dp-toolbar-spacer" />
          <EButton className="h-11 gap-1.5"><Plus size={16} />Add customer</EButton>
        </div>
        <DT
          cols={[{ label: "Name" }, { label: "Phone" }, { label: "Email" }, { label: "Address" }, { label: "Actions", actions: true }]}
          rows={rows}
        />
      </div>
    </MockFrame>
  );
}

/* ── Settings mock ── */

function SettingsMock() {
  return (
    <MockFrame activeItem="Settings" title="Settings">
      <div className="set-page overflow-hidden">
        <header>
          <h1 className="dp-title">Features</h1>
          <p className="text-[13px] mt-1.5" style={{ color: "var(--text-muted)" }}>
            Turn parts of the POS on or off. Each change saves on its own. There is no save button.
          </p>
        </header>

        <section className="set-section" style={{ marginTop: "1.5rem" }}>
          <h2 className="set-head">Billing</h2>
          {[
            { label: "Hold bill", desc: "Pause an order and bring it back later.", on: true },
            { label: "Inventory", desc: "Track stock levels, enforce availability, and log adjustments.", on: true },
            { label: "Discounts", desc: "Apply percentage or flat discounts at checkout.", on: true },
          ].map((r) => (
            <div className="set-row" key={r.label}>
              <div className="set-row-main">
                <p className="set-row-label">{r.label}</p>
                <p className="set-row-desc">{r.desc}</p>
              </div>
              <div className="set-row-control"><Switch checked={r.on} /></div>
            </div>
          ))}
        </section>

        <section className="set-section">
          <h2 className="set-head">Operations</h2>
          {[
            { label: "Quick keys", desc: "Show one-tap buttons for popular items while billing.", on: true },
            { label: "Cash drawer", desc: "Track opening float, cash in and out, and reconciliation.", on: true },
            { label: "Customer database", desc: "Save customer profiles for repeat business.", on: false },
          ].map((r) => (
            <div className="set-row" key={r.label}>
              <div className="set-row-main">
                <p className="set-row-label">{r.label}</p>
                <p className="set-row-desc">{r.desc}</p>
              </div>
              <div className="set-row-control"><Switch checked={r.on} /></div>
            </div>
          ))}
        </section>
      </div>
    </MockFrame>
  );
}

/* ── Theme picker (interactive: genuinely re-themes the embed) ── */

function ThemePickerMock({ preset, onSelect }: { preset: PresetKey; onSelect: (k: PresetKey) => void }) {
  const presets: { key: PresetKey; title: string; desc: string; sidebar: string; bg: string; surface: string; text: string }[] = [
    { key: "creamCharcoal", title: "Cream + Charcoal", desc: "Warm, classic, easy on the eyes", sidebar: "#262424", bg: "#FAF8F5", surface: "#EEE5DA", text: "#1a1817" },
    { key: "navySunburst", title: "Navy + Sunburst", desc: "Bold, high contrast, professional", sidebar: "#0A122A", bg: "#FFFDF7", surface: "#FFF7E6", text: "#0A122A" },
    { key: "forestCream", title: "Forest + Cream", desc: "Natural, calm, earthy tones", sidebar: "#004643", bg: "#F5F2ED", surface: "#F0EDE5", text: "#1B2A22" },
  ];

  return (
    <div className="flex flex-col items-center w-full" style={{ maxWidth: 800 }}>
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-on-dark">Choose your theme</h2>
        <p className="text-sm mt-2" style={{ color: "var(--text-on-dark)", opacity: 0.5 }}>Pick a colour scheme. You can change this anytime in Settings.</p>
      </div>
      <div className="grid grid-cols-3 gap-4 w-full">
        {presets.map((p) => {
          const active = preset === p.key;
          return (
            <button
              key={p.key}
              type="button"
              onClick={() => onSelect(p.key)}
              className="wizemb-themecard relative flex flex-col rounded-2xl overflow-hidden text-left"
              style={{
                border: active ? "2px solid var(--btn-primary-bg)" : "2px solid var(--border-on-dark)",
                transform: active ? "scale(1.02)" : "scale(1)",
                boxShadow: active ? "0 12px 40px rgba(0,0,0,0.3)" : "0 4px 20px rgba(0,0,0,0.15)",
              }}
            >
              <div className="flex" style={{ height: 120 }}>
                <div className="flex flex-col gap-1.5 p-2" style={{ width: 40, backgroundColor: p.sidebar }}>
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.2)" }} />
                  <div className="w-4 h-1 rounded" style={{ backgroundColor: "rgba(255,255,255,0.12)" }} />
                  <div className="w-3 h-1 rounded" style={{ backgroundColor: "rgba(255,255,255,0.12)" }} />
                  <div className="w-4 h-1 rounded" style={{ backgroundColor: active ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.12)" }} />
                </div>
                <div className="flex-1 flex flex-col gap-2 p-3" style={{ backgroundColor: p.bg }}>
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-1.5 rounded" style={{ backgroundColor: p.text, opacity: 0.7 }} />
                    <div className="w-4 h-1.5 rounded-full" style={{ backgroundColor: p.text, opacity: 0.15 }} />
                  </div>
                  <div className="flex gap-2 flex-1">
                    <div className="flex-1 rounded-lg" style={{ backgroundColor: p.surface }} />
                    <div className="flex-1 rounded-lg" style={{ backgroundColor: p.surface }} />
                    <div className="flex-1 rounded-lg" style={{ backgroundColor: p.surface }} />
                  </div>
                  <div className="flex gap-1.5">
                    <div className="flex-1 h-1.5 rounded" style={{ backgroundColor: p.text, opacity: 0.08 }} />
                    <div className="flex-1 h-1.5 rounded" style={{ backgroundColor: p.text, opacity: 0.08 }} />
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between p-3" style={{ backgroundColor: p.sidebar }}>
                <div>
                  <p className="text-xs font-bold" style={{ color: "rgba(255,255,255,0.9)" }}>{p.title}</p>
                  <p className="text-[10px] mt-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>{p.desc}</p>
                </div>
                {active && (
                  <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ backgroundColor: "var(--btn-primary-bg)" }}>
                    <Check size={12} style={{ color: "var(--btn-primary-text)" }} />
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ── Step definitions (OnboardingWizard.jsx § Step definitions) ── */

const MOCK_STEPS: Record<number, { Component: React.ComponentType; text: string | null }> = {
  2: { Component: BillingMock, text: "This is your POS system. Make transactions on the billing screen." },
  3: { Component: QuickKeysMock, text: "Pin your bestsellers as quick keys for one-tap billing." },
  4: { Component: MenuMock, text: "Create and add food items to the menu here." },
  5: { Component: InventoryMock, text: "Track stock levels and catch low or out-of-stock items early." },
  6: { Component: CategoriesMock, text: "Create a category over here so you can add menu items." },
  7: { Component: CashDrawerMock, text: "Open a float, log cash in and out, then reconcile at close." },
  8: { Component: HistoryMock, text: "Review all past orders by date range and track your totals." },
  9: { Component: ReportsMock, text: "Get day-end summaries, sales overviews, and export reports to Excel." },
  10: { Component: CustomersMock, text: "Keep a customer book and attach contacts to orders." },
  11: { Component: SettingsMock, text: "Turn features on or off, and set up your printer and business details." },
};

const STEP_COUNT = 12;

/* ── Main component ── */

export function WizardEmbed() {
  /* Opens on the billing screen (step 3 of 12), so the first thing a
   * visitor sees is the product, not the welcome card. */
  const [step, setStep] = useState(2);
  const [direction, setDirection] = useState(1);
  const [preset, setPreset] = useState<PresetKey>("creamCharcoal");
  const [scale, setScale] = useState(0.5);
  const [compact, setCompact] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);

  /* Auto-cycle: the tour advances itself every few seconds UNTIL the reader
   * engages, then it is theirs for good. Guards, all four required (the
   * auto-rotating-hero ban is waived only with them; design.md § Imagery):
   * pointer-over or focus-within pauses it, any click or keypress stops it
   * permanently, prefers-reduced-motion never starts it, and it only runs
   * while the embed is actually on screen. */
  const [autoOff, setAutoOff] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);

  const isLast = step === STEP_COUNT - 1;

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const mq = window.matchMedia(COMPACT_QUERY);
    const measure = () => {
      setCompact(mq.matches);
      setScale(el.clientWidth / (mq.matches ? COMPACT_W : CANVAS_W));
    };
    measure();
    mq.addEventListener("change", measure);
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      mq.removeEventListener("change", measure);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (autoOff || hovered || focused || !inView || reducedMotion) return;
    const t = setTimeout(() => {
      setDirection(1);
      setStep((s) => (s + 1) % STEP_COUNT);
    }, 4000);
    return () => clearTimeout(t);
  }, [step, autoOff, hovered, focused, inView, reducedMotion]);

  const handleNext = useCallback(() => {
    setDirection(1);
    setStep((s) => (s === STEP_COUNT - 1 ? 0 : s + 1));
  }, []);

  const handleBack = useCallback(() => {
    setDirection(-1);
    setStep((s) => Math.max(0, s - 1));
  }, []);

  const goTo = useCallback((i: number) => {
    setDirection((prev) => (i > step ? 1 : -1) || prev);
    setStep(i);
  }, [step]);

  const mock = MOCK_STEPS[step];

  return (
    <div
      className="wizemb flex flex-col"
      role="group"
      aria-label="The ViperCore onboarding tour, running as a live demo"
      style={{
        backgroundColor: "var(--bg-sidebar)",
        color: "var(--text-on-dark)",
        ...(THEME_PRESETS[preset] as unknown as React.CSSProperties),
      }}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocused(false);
      }}
      onPointerDownCapture={() => setAutoOff(true)}
      onKeyDownCapture={() => setAutoOff(true)}
      /* click too: assistive tech activates controls with a synthetic click
       * and no pointerdown; engagement must stop the cycle for them as well */
      onClickCapture={() => setAutoOff(true)}
    >
      <span className="sr-only" aria-live="polite">
        Step {step + 1} of {STEP_COUNT}
      </span>

      {/* Progress bar — native size, outside the transform */}
      <div className="flex items-center justify-center gap-0 pt-3 pb-1 sm:gap-1">
        {Array.from({ length: STEP_COUNT }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            className="wizemb-dot"
            aria-label={`Go to step ${i + 1}`}
            aria-current={i === step ? "step" : undefined}
          >
            <span
              aria-hidden
              className="rounded-full"
              style={{
                width: i === step ? 28 : 10,
                height: 10,
                backgroundColor: i === step ? "var(--text-on-dark)" : i < step ? "var(--text-on-dark)" : "rgba(255,255,255,0.15)",
                opacity: i < step ? 0.5 : 1,
              }}
            />
          </button>
        ))}
      </div>

      {/* Scaled slide area */}
      <div ref={viewportRef} className="wizemb-stage">
        <div
          style={{
            width: compact ? COMPACT_W : CANVAS_W,
            height: compact ? COMPACT_H : CANVAS_H,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        >
          <div className="h-full flex items-center justify-center overflow-hidden px-4">
            {step === 0 && (
              <div key="welcome" className="wizemb-slide flex flex-col items-center text-center px-8" style={{ "--slide-from": direction > 0 ? "40px" : "-40px" } as React.CSSProperties}>
                <h2 className="font-bold leading-none">
                  <span className="block text-2xl opacity-50">Welcome</span>
                  <span className="block text-2xl opacity-50">to</span>
                  <span className="block text-4xl mt-1" style={{ color: "var(--text-on-dark)" }}>ViperCore POS</span>
                </h2>
              </div>
            )}
            {step === 1 && (
              <div key="theme" className="wizemb-slide flex flex-col items-center w-full" style={{ "--slide-from": direction > 0 ? "40px" : "-40px" } as React.CSSProperties}>
                <ThemePickerMock preset={preset} onSelect={setPreset} />
              </div>
            )}
            {mock && (
              <div key={step} className="wizemb-slide flex flex-col items-center w-full" style={{ "--slide-from": direction > 0 ? "40px" : "-40px" } as React.CSSProperties}>
                {mock.text && !compact && (
                  <p className="mb-4 text-center font-medium" style={{ color: "var(--text-on-dark)", opacity: 0.65 }}>
                    {mock.text}
                  </p>
                )}
                <CompactContext.Provider value={compact}>
                  <mock.Component />
                </CompactContext.Provider>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Phones: the step caption at full size, under the scaled screen.
          Two lines are reserved so the buttons below never jump. */}
      {compact && (
        <p
          className="wizemb-caption px-5 pt-3 text-center text-sm font-medium"
          style={{ color: "var(--text-on-dark)", opacity: 0.75 }}
        >
          {mock?.text ?? (step === 0 ? "A tour of the app, as it runs on your PC." : "Tap a theme to try it on.")}
        </p>
      )}

      {/* Bottom bar — native size, outside the transform */}
      <div className="flex items-center justify-between px-5 pb-4 pt-2">
        <div>
          {step > 0 && (
            <button
              type="button"
              onClick={handleBack}
              className="wizemb-navbtn flex items-center gap-2 min-h-11 px-5 rounded-xl text-sm font-semibold hover:opacity-80"
              style={{ backgroundColor: "transparent", color: "var(--text-on-dark)", border: "1px solid var(--border-on-dark)" }}
            >
              <ChevronLeft size={16} /> Back
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={handleNext}
          className="wizemb-navbtn flex items-center gap-2 min-h-11 px-6 rounded-xl text-sm font-semibold hover:opacity-85"
          style={{ backgroundColor: "var(--btn-primary-bg)", color: "var(--btn-primary-text)" }}
        >
          {isLast ? "Start again" : "Next"}
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
