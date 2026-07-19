import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Star, Upload, Minus, Plus, ShoppingCart, Check, Sparkles, ArrowRight } from "lucide-react";
import { toast } from "sonner";

import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

import heroCards from "@/assets/hero-cards.jpg";
import serviceCards from "@/assets/service-cards.jpg";
import serviceIdentity from "@/assets/service-identity.jpg";
import serviceGoodies from "@/assets/service-goodies.jpg";
import workElevate from "@/assets/work-elevate.jpg";

export const Route = createFileRoute("/business-cards/")({
  head: () => ({
    meta: [
      { title: "Premium Business Cards — Global Prints" },
      { name: "description", content: "Luxury business cards with premium finishes, foil, embossing and UV. Customize every detail — colors, paper stock, quantity and more." },
      { property: "og:title", content: "Premium Business Cards — Global Prints" },
      { property: "og:description", content: "Luxury business cards with premium finishes that leave a lasting impression." },
    ],
  }),
  component: ProductPage,
});

/* ------------------------------ Data ---------------------------------- */
const styles = [
  { key: "classic", name: "Classic", finish: "Matte Finish", price: 899 },
  { key: "premium", name: "Premium", finish: "Gold Foil", price: 1299 },
  { key: "elite", name: "Elite", finish: "Embossed", price: 1599 },
  { key: "signature", name: "Signature", finish: "Spot UV", price: 1999 },
] as const;

const paperStocks: { key: string; name: string; sub: string; add: number }[] = [
  { key: "350m", name: "350gsm", sub: "Matte", add: 0 },
  { key: "350t", name: "350gsm", sub: "Textured", add: 50 },
  { key: "400p", name: "400gsm", sub: "Premium", add: 120 },
  { key: "600u", name: "600gsm", sub: "Ultra Thick", add: 250 },
];

const colorCombos = [
  ["#0d0d0d", "#c9973e"],
  ["#0f2749", "#c9973e"],
  ["#f6f2ea", "#c9973e"],
  ["#6d1a24", "#c9973e"],
  ["#0f2f24", "#c9973e"],
];
const moreColors = ["#0d0d0d", "#0f2749", "#8b8f96", "#f6f2ea", "#6d1a24", "#0f2f24", "#2c1a4a", "#5a2445"];

const gallery = [heroCards, serviceCards, serviceIdentity, serviceGoodies, workElevate];

/* --------------------------- Page component --------------------------- */
function ProductPage() {
  const [style, setStyle] = useState<(typeof styles)[number]["key"]>("premium");
  const [thumb, setThumb] = useState(0);
  const [paper, setPaper] = useState<string>("350m");
  const [combo, setCombo] = useState(0);
  const [customColor, setCustomColor] = useState<string | null>(null);
  const [qty, setQty] = useState(100);
  const [form, setForm] = useState({
    name: "John Doe",
    title: "Managing Director",
    company: "Aurora Consulting",
    phone: "+91 98765 43210",
    email: "john@aurora.com",
    logo: "aurora-logo.png",
  });

  const selectedStyle = styles.find((s) => s.key === style)!;
  const selectedPaper = paperStocks.find((p) => p.key === paper)!;
  const cardBg = customColor ?? colorCombos[combo][0];
  const cardFoil = colorCombos[combo][1];

  const unitPrice = useMemo(() => {
    return selectedStyle.price + (selectedPaper.add ?? 0);
  }, [selectedStyle, selectedPaper]);

  const total = useMemo(() => Math.round((unitPrice * qty) / 100), [unitPrice, qty]);

  const builderSearch = {
    bg: cardBg,
    foil: cardFoil,
    name: form.name,
    title: form.title,
    company: form.company,
    phone: form.phone,
    email: form.email,
    style: style,
  };


  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 pt-28 pb-32 sm:px-5 lg:px-10 lg:pt-32">
        <nav className="mb-6 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-gold">Home</Link>
          <span>/</span>
          <span className="text-foreground">Premium Business Cards</span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          {/* --------- Left: gallery --------- */}
          <div className="lg:sticky lg:top-24 lg:h-fit">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-luxe"
            >
              <div className="relative aspect-[4/3]">
                <img
                  src={gallery[thumb]}
                  alt="Premium business card preview"
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold tracking-wide text-background backdrop-blur">
                {selectedStyle.name} — {selectedStyle.finish}
              </span>
              <Link
                to="/business-cards/builder"
                search={builderSearch}
                className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-background/90 px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-md backdrop-blur transition-transform hover:scale-105"
              >
                <Sparkles className="size-3.5 text-gold" /> 3D Preview
              </Link>
            </motion.div>
            <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
              {gallery.map((g, i) => (
                <button
                  key={i}
                  onClick={() => setThumb(i)}
                  className={cn(
                    "relative aspect-square h-20 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all",
                    thumb === i ? "border-gold shadow-md" : "border-border hover:border-gold/50",
                  )}
                >
                  <img src={g} alt={`thumb-${i}`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>


          {/* --------- Right: details --------- */}
          <div>
            <h1 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">Premium Business Cards</h1>
            <div className="mt-3 flex items-center gap-3">
              <div className="flex items-center gap-0.5 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <p className="text-sm font-semibold text-foreground">4.8</p>
              <p className="text-sm text-muted-foreground">(124 reviews)</p>
            </div>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground">
              Luxury business cards with premium finishes that leave a lasting
              impression. Choose your style, finish, paper stock and quantity —
              each card is crafted for prestige.
            </p>

            <div className="mt-6 flex items-center gap-4">
              <p className="font-serif text-4xl text-foreground">₹{unitPrice.toLocaleString()}.00</p>
              <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-gold">
                Inclusive of all taxes
              </span>
            </div>

            {/* Style */}
            <section className="mt-10">
              <SectionTitle>Choose Your Style</SectionTitle>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {styles.map((s) => {
                  const active = style === s.key;
                  return (
                    <button
                      key={s.key}
                      onClick={() => setStyle(s.key)}
                      className={cn(
                        "group relative flex flex-col items-center rounded-xl border-2 bg-card p-3 text-center transition-all",
                        active ? "border-gold shadow-md" : "border-border hover:border-gold/50",
                      )}
                    >
                      <span className="grid aspect-square w-full place-items-center rounded-lg bg-ink text-gold">
                        <span className="font-serif text-xl gold-text">A</span>
                      </span>
                      <p className="mt-2 text-sm font-semibold text-foreground">{s.name}</p>
                      <p className="text-[11px] text-muted-foreground">{s.finish}</p>
                      {active && (
                        <span className="absolute right-2 top-2 grid h-5 w-5 place-items-center rounded-full bg-gold text-ink">
                          <Check className="size-3" strokeWidth={3} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Customize */}
            <section className="mt-10">
              <SectionTitle>Customize Your Card</SectionTitle>
              <div className="mt-4 grid gap-4">
                <Field label="Name">
                  <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </Field>
                <Field label="Title">
                  <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
                </Field>
                <Field label="Company">
                  <Input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
                </Field>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Phone">
                    <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </Field>
                  <Field label="Email">
                    <Input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </Field>
                </div>
                <Field label="Logo Upload">
                  <div className="flex items-center gap-3 rounded-md border border-border bg-card px-3 py-2.5">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-ink font-serif text-gold">A</span>
                    <span className="flex-1 truncate text-sm text-foreground">{form.logo}</span>
                    <label className="cursor-pointer text-sm font-semibold text-gold hover:underline">
                      Change
                      <input type="file" hidden onChange={(e) => setForm({ ...form, logo: e.target.files?.[0]?.name ?? form.logo })} />
                    </label>
                  </div>
                </Field>
              </div>
            </section>

            {/* Colors */}
            <section className="mt-10">
              <SectionTitle>Choose Colors</SectionTitle>
              <p className="mt-1 text-xs font-medium text-muted-foreground">Popular Combinations</p>
              <div className="mt-4 flex flex-wrap gap-4">
                {colorCombos.map((c, i) => (
                  <button
                    key={i}
                    onClick={() => { setCombo(i); setCustomColor(null); }}
                    aria-label={`Combination ${i + 1}`}
                    className={cn(
                      "relative h-12 w-12 overflow-hidden rounded-full border-2 transition-all",
                      combo === i && !customColor ? "border-gold ring-2 ring-gold/40" : "border-border hover:border-gold/60",
                    )}
                  >
                    <span className="absolute inset-y-0 left-0 w-1/2" style={{ background: c[0] }} />
                    <span className="absolute inset-y-0 right-0 w-1/2" style={{ background: c[1] }} />
                  </button>
                ))}
              </div>
              <p className="mt-6 text-xs font-medium text-muted-foreground">More Colors</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {moreColors.map((c) => {
                  const active = customColor === c;
                  return (
                    <button
                      key={c}
                      aria-label={c}
                      onClick={() => setCustomColor(c)}
                      className={cn(
                        "h-9 w-9 rounded-full border shadow-sm transition-transform hover:scale-110",
                        active ? "border-2 border-gold ring-2 ring-gold/40" : "border-border",
                      )}
                      style={{ background: c }}
                    />
                  );
                })}
              </div>
            </section>


            {/* Paper */}
            <section className="mt-10">
              <SectionTitle>Paper Stock</SectionTitle>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {paperStocks.map((p) => {
                  const active = paper === p.key;
                  return (
                    <button
                      key={p.key}
                      onClick={() => setPaper(p.key)}
                      className={cn(
                        "rounded-xl border-2 bg-card p-3 text-center transition-all",
                        active ? "border-gold shadow-md" : "border-border hover:border-gold/50",
                      )}
                    >
                      <p className="text-sm font-semibold text-foreground">{p.name}</p>
                      <p className="text-[11px] text-muted-foreground">{p.sub}</p>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Quantity */}
            <section className="mt-10">
              <SectionTitle>Quantity</SectionTitle>
              <div className="mt-4 flex flex-wrap items-center rounded-md border border-border bg-card">
                <button onClick={() => setQty((q) => Math.max(50, q - 50))} className="grid h-11 w-11 place-items-center text-foreground hover:text-gold">
                  <Minus className="size-4" />
                </button>
                <input
                  type="number"
                  value={qty}
                  onChange={(e) => setQty(Math.max(50, Number(e.target.value) || 50))}
                  className="h-11 w-20 border-x border-border bg-transparent text-center font-semibold text-foreground focus:outline-none"
                />
                <button onClick={() => setQty((q) => q + 50)} className="grid h-11 w-11 place-items-center text-foreground hover:text-gold">
                  <Plus className="size-4" />
                </button>
                <span className="px-4 text-sm text-muted-foreground">Cards</span>
              </div>
            </section>

            <Button variant="outlineLuxe" size="lg" asChild className="mt-8">
              <Link to="/business-cards/builder" search={builderSearch}>
                <Sparkles className="size-4" /> Open 3D Live Preview <ArrowRight />
              </Link>
            </Button>

          </div>
        </div>
      </main>

      {/* Sticky cart bar */}
      <StickyCart total={total} qty={qty} styleName={selectedStyle.name} />

      <Footer />
    </div>
  );
}

function StickyCart({ total, qty, styleName }: { total: number; qty: number; styleName: string }) {
  return (
    <div className="fixed inset-x-3 bottom-3 z-40 lg:inset-x-6">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-2xl bg-ink px-5 py-3.5 text-background shadow-luxe lg:px-6 lg:py-4">
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-widest text-background/60">Total Price</p>
          <p className="truncate font-serif text-2xl gold-text">₹{total.toLocaleString()}.00</p>
        </div>
        <Button
          variant="luxe"
          size="lg"
          onClick={() => toast.success(`Added ${qty} ${styleName} cards to cart`, { description: `Total ₹${total.toLocaleString()}` })}
          className="shrink-0"
        >
          <ShoppingCart className="size-4" />
          <span className="hidden sm:inline">Add to Cart</span>
          <span className="sm:hidden">Add</span>
        </Button>
      </div>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="font-serif text-xl text-foreground">{children}</h3>;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <Label className="mb-1.5 text-xs font-medium text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}
