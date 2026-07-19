import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import { toast } from "sonner";

import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Button } from "@/components/ui/button";

import identity1 from "@/assets/identities/identity-1.jpg.asset.json";
import identity2 from "@/assets/identities/identity-2.jpg.asset.json";
import identity3 from "@/assets/identities/identity-3.jpg.asset.json";
import identity4 from "@/assets/identities/identity-4.jpg.asset.json";
import identity5 from "@/assets/identities/identity-5.jpg.asset.json";
import identity6 from "@/assets/identities/identity-6.jpg.asset.json";
import identity7 from "@/assets/identities/identity-7.jpg.asset.json";
import identity8 from "@/assets/identities/identity-8.jpg.asset.json";
import identity9 from "@/assets/identities/identity-9.jpg.asset.json";

export const Route = createFileRoute("/premium-identities")({
  head: () => ({
    meta: [
      { title: "Premium Business Identities — Global Prints" },
      { name: "description", content: "Explore our catalog of premium corporate gift sets and business identity kits — curated for prestige, crafted for lasting impressions." },
      { property: "og:title", content: "Premium Business Identities — Global Prints" },
      { property: "og:description", content: "Curated catalog of premium corporate gift sets and business identity kits." },
      { property: "og:image", content: identity8.url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: identity8.url },
    ],
  }),
  component: PremiumIdentities,
});

type Item = {
  img: string;
  name: string;
  tagline: string;
  includes: string;
  price: number;
  tag: "Bestseller" | "New" | "Luxury" | "Editor's Pick";
};

const catalog: Item[] = [
  { img: identity1.url, name: "Onyx Executive Set",       tagline: "Flask · Pen · Diary · Keychain",  includes: "4-piece set",  price: 3499, tag: "Bestseller" },
  { img: identity2.url, name: "Midnight Blue Ensemble",   tagline: "Diary · Mug · Bottle · Pen",       includes: "4-piece set",  price: 3199, tag: "New" },
  { img: identity3.url, name: "Oceanic Opal Collection",  tagline: "Boxes · Bags · Tags · Pouches",    includes: "Full identity", price: 5999, tag: "Luxury" },
  { img: identity4.url, name: "Pit Crew Kit",             tagline: "Cap · Tee · Bottle · Coffee",      includes: "4-piece set",  price: 2899, tag: "Editor's Pick" },
  { img: identity5.url, name: "Signature Custom Kit",     tagline: "Cap · Tee · Bottle · Diary",       includes: "Fully brandable", price: 3299, tag: "Bestseller" },
  { img: identity6.url, name: "Emerald Prestige Folio",   tagline: "Leather Diary · Pens · Tags",      includes: "3-piece set",  price: 3899, tag: "Luxury" },
  { img: identity7.url, name: "Cork & Cream Duo",         tagline: "Notebook · Tumbler · Pen",         includes: "2-piece set",  price: 1899, tag: "New" },
  { img: identity8.url, name: "The Emerald Legacy",       tagline: "Perfume · Boxes · Bag · Cards",    includes: "Full identity", price: 7499, tag: "Luxury" },
  { img: identity9.url, name: "Leafora Corporate Suite",  tagline: "Diary · Belt · Wallet · Pen",      includes: "4-piece set",  price: 4299, tag: "Editor's Pick" },
];

function PremiumIdentities() {
  return (
    <div className="surface-luxe min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-7xl px-5 pt-32 pb-24 lg:px-10 lg:pt-40">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-3 text-xs font-semibold tracking-[0.35em] text-gold uppercase">
            <Sparkles className="size-3.5" /> The Catalog
          </div>
          <h1 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl">
            Premium Business <span className="gold-text italic">Identities</span>
          </h1>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            Curated corporate gift sets and complete brand identity kits —
            crafted from premium materials and finished to reflect the prestige
            of your brand.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <div className="flex items-center gap-0.5 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-current" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              Trusted by 500+ brands worldwide
            </p>
          </div>
        </div>

        {/* Catalog grid */}
        <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {catalog.map((item, i) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-gold/50 hover:shadow-luxe"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.img}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-ink/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-background backdrop-blur">
                  {item.tag}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-serif text-xl text-foreground">{item.name}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{item.tagline}</p>
                  </div>
                  <p className="shrink-0 font-serif text-lg gold-text">₹{item.price.toLocaleString()}</p>
                </div>
                <p className="mt-3 text-[11px] uppercase tracking-widest text-muted-foreground/80">
                  {item.includes}
                </p>
                <div className="mt-5 flex items-center gap-2">
                  <Button
                    variant="luxe"
                    size="sm"
                    className="flex-1"
                    onClick={() =>
                      toast.success(`${item.name} added to enquiry`, {
                        description: `We'll reach out with a custom quote.`,
                      })
                    }
                  >
                    Request Quote
                  </Button>
                  <Button variant="outlineLuxe" size="sm" asChild>
                    <Link to="/business-cards/builder">Customize</Link>
                  </Button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 rounded-2xl bg-ink p-8 text-background shadow-luxe md:p-12">
          <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
            <div>
              <h3 className="font-serif text-3xl leading-tight sm:text-4xl">
                Need a <span className="gold-text italic">bespoke</span> identity kit?
              </h3>
              <p className="mt-3 max-w-lg text-background/70">
                Curate your own gift set — pick the pieces, finishes, colors and
                branding. We'll craft a proposal within 24 hours.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="luxe" size="lg" asChild>
                <Link to="/business-cards">Talk to Us <ArrowRight /></Link>
              </Button>
              <Button variant="outlineLuxe" size="lg" asChild>
                <Link to="/business-cards/builder">Open 3D Builder</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
