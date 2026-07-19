import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Gem,
  Crown,
  ShieldCheck,
  Check,
  ChevronRight,
  Users,
  Package,
  Award,
  Sparkles,
} from "lucide-react";

import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Button } from "@/components/ui/button";

import heroCards from "@/assets/hero-cards.jpg";
import serviceCards from "@/assets/service-cards.jpg";
import serviceIdentity from "@/assets/service-identity.jpg";
import serviceGoodies from "@/assets/service-goodies.jpg";
import workNotebook from "@/assets/work-notebook.jpg";
import workWilliamson from "@/assets/work-williamson.jpg";
import workElevate from "@/assets/work-elevate.jpg";
import workNova from "@/assets/work-nova.jpg";
import workInnovate from "@/assets/work-innovate.jpg";
import workAmbitious from "@/assets/work-ambitious.jpg";
import aboutOffice from "@/assets/about-office.jpg";
import whyUs from "@/assets/why-us.jpg";
import ctaBanner from "@/assets/cta-banner.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Global Prints — Impressions That Define Success" },
      { name: "description", content: "Global Prints delivers premium business cards, brand identity systems, and corporate gifts crafted with luxury finishes and precise craftsmanship." },
      { property: "og:title", content: "Global Prints — Impressions That Define Success" },
      { property: "og:description", content: "Premium business cards, brand identity systems, and corporate gifts crafted with luxury finishes." },
    ],
  }),
  component: Home,
});

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

function Home() {
  return (
    <div className="surface-luxe min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <ValueBar />
        <Services />
        <Stats />
        <WhyUs />
        <SignatureWork />
        <CTABanner />
        <Clients />
        <About />
      </main>
      <Footer />
    </div>
  );
}

/* ------------------------------- Hero ---------------------------------- */
function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-5 lg:grid-cols-2 lg:gap-10 lg:px-10">
        <motion.div initial="hidden" animate="show" variants={fadeUp}>
          <div className="mb-6 flex items-center gap-3 text-xs font-semibold tracking-[0.35em] text-gold uppercase">
            <span className="hairline" /> Premium Printing &amp; Branding
          </div>
          <h1 className="font-serif text-4xl leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-[76px]">
            Impressions That
            <br />
            <span className="italic text-foreground/95">Define </span>
            <span className="gold-text italic">Success.</span>
          </h1>
          <p className="mt-7 max-w-lg text-base leading-relaxed text-muted-foreground">
            Global Prints delivers premium business cards, business identity
            solutions, and corporate gifts that reflect your brand's prestige
            and professionalism.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button variant="luxe" size="xl" asChild>
              <Link to="/business-cards">
                Explore Our Services <ArrowRight className="ml-1" />
              </Link>
            </Button>
            <Button variant="outlineLuxe" size="xl" asChild>
              <Link to="/business-cards/builder">Try 3D Builder</Link>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="absolute -inset-6 rounded-3xl bg-gradient-to-tr from-gold/20 via-transparent to-gold-soft/25 blur-2xl" />
          <div className="relative overflow-hidden rounded-2xl shadow-luxe ring-1 ring-border/60">
            <img
              src={heroCards}
              alt="Premium black business cards with gold foil"
              width={1408}
              height={1104}
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ----------------------------- Value bar ------------------------------- */
function ValueBar() {
  const items = [
    { Icon: Gem, title: "Premium Quality", desc: "Finest materials, exceptional craftsmanship, flawless finish." },
    { Icon: Crown, title: "Luxury & Prestige", desc: "Elevate your brand with luxury printing and designs." },
    { Icon: ShieldCheck, title: "Timely Delivery", desc: "Reliable service with on-time delivery you can trust." },
  ];
  return (
    <section className="mx-auto max-w-7xl px-5 lg:px-10">
      <div className="grid gap-6 rounded-2xl border border-border bg-card/70 p-6 backdrop-blur sm:grid-cols-3 sm:p-8">
        {items.map(({ Icon, title, desc }) => (
          <div key={title} className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold">
              <Icon className="size-5" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground">{title}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ----------------------------- Services -------------------------------- */
function Services() {
  const services = [
    {
      img: serviceCards,
      title: "Premium Business Cards",
      desc: "Luxury business cards with premium finishes, textures, and materials that leave a lasting impression.",
      href: "/business-cards",
    },
    {
      img: serviceIdentity,
      title: "Premium Business Identities",
      desc: "Complete brand identity kits and corporate gift sets — curated collections that reflect your brand's prestige.",
      href: "/premium-identities",
    },
    {
      img: serviceGoodies,
      title: "Corporate Goodies",
      desc: "Premium corporate gifts and branded items that strengthen relationships and promote your brand.",
      href: "/premium-identities",
    },
  ];

  return (
    <section id="services" className="mx-auto mt-24 max-w-7xl px-5 lg:px-10">
      <SectionHeader eyebrow="What we do" title="Our Premium Services" caption="Three core services. Infinite possibilities." />

      <div className="mt-14 grid gap-7 md:grid-cols-3">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="group relative overflow-hidden rounded-2xl border border-border bg-card p-4 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-gold/50 hover:shadow-luxe"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <img
                src={s.img}
                alt={s.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
            </div>
            <div className="px-2 pt-6 pb-3">
              <h3 className="font-serif text-2xl text-foreground">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              <Link
                to={s.href}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold transition-all hover:gap-3"
              >
                Discover More <ChevronRight className="size-4" />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------- Stats -------------------------------- */
function Stats() {
  const stats = [
    { Icon: Users, value: "500+", label: "Happy Clients" },
    { Icon: Crown, value: "2500+", label: "Projects Delivered" },
    { Icon: Award, value: "10+", label: "Years of Excellence" },
    { Icon: ShieldCheck, value: "100%", label: "Premium Quality" },
  ];
  return (
    <section className="mx-auto mt-20 max-w-7xl px-5 lg:px-10">
      <div className="grid grid-cols-2 gap-4 rounded-2xl bg-ink px-6 py-10 text-background md:grid-cols-4 md:gap-6 md:px-10 md:py-12">
        {stats.map(({ Icon, value, label }) => (
          <div key={label} className="flex items-center gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/40 text-gold">
              <Icon className="size-5" />
            </span>
            <div className="min-w-0">
              <p className="font-serif text-2xl gold-text md:text-3xl">{value}</p>
              <p className="text-xs text-background/60 md:text-sm">{label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------- Why us -------------------------------- */
function WhyUs() {
  const points = [
    "Premium materials & finishing",
    "Custom designs tailored to your brand",
    "Attention to every small detail",
    "Exclusive & elegant designs",
    "Trusted by professionals worldwide",
  ];
  return (
    <section className="mx-auto mt-24 grid max-w-7xl gap-12 px-4 sm:px-5 md:grid-cols-2 md:items-center md:gap-16 lg:px-10">
      <div>
        <div className="mb-4 flex items-center gap-3 text-xs font-semibold tracking-[0.35em] text-gold uppercase">
          <span className="hairline" /> Why Global Prints?
        </div>
        <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
          Craftsmanship you can feel.
        </h2>
        <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
          We combine creativity, craftsmanship, and cutting-edge printing
          technology to deliver products that represent your brand at its best.
        </p>
        <ul className="mt-8 space-y-3">
          {points.map((p) => (
            <li key={p} className="flex items-center gap-3 text-sm text-foreground">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-gold/15 text-gold">
                <Check className="size-3" strokeWidth={3} />
              </span>
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div className="relative overflow-hidden rounded-2xl shadow-luxe ring-1 ring-border/60">
        <img src={whyUs} alt="Global Prints craftsmanship" loading="lazy" className="h-full w-full object-cover" />
      </div>
    </section>
  );
}

/* --------------------------- Signature work ---------------------------- */
function SignatureWork() {
  const work = [
    { img: workNotebook, name: "Vertex Architects" },
    { img: workNova, name: "Nova" },
    { img: workInnovate, name: "Innovate Labs" },
    { img: workWilliamson, name: "Williamson Legal" },
    { img: workElevate, name: "Elevate Ventures" },
    { img: workAmbitious, name: "Ambitious Minds" },
  ];
  return (
    <section id="work" className="mx-auto mt-28 max-w-7xl px-4 sm:px-5 lg:px-10">
      <SectionHeader eyebrow="Portfolio" title="Our Signature Work" caption="A curated selection of brands we've crafted." action={{ label: "View All Work", href: "#work" }} />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {work.map((w, i) => (
          <motion.div
            key={w.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
            className="group relative overflow-hidden rounded-xl border border-border bg-card"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={w.img}
                alt={w.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.06]"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-ink/90 to-transparent p-5 text-background transition-transform duration-500 group-hover:translate-y-0">
              <p className="font-serif text-lg">{w.name}</p>
              <p className="text-xs text-background/70">Branding · Print · Identity</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------ CTA banner ----------------------------- */
function CTABanner() {
  return (
    <section className="mx-auto mt-24 max-w-7xl px-5 lg:px-10">
      <div className="relative overflow-hidden rounded-2xl bg-ink text-background shadow-luxe">
        <img
          src={ctaBanner}
          alt=""
          aria-hidden
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
        <div className="relative grid gap-8 p-8 md:grid-cols-2 md:items-center md:p-14">
          <div>
            <h3 className="font-serif text-3xl leading-tight sm:text-4xl">
              Elevate Your Brand
              <br />
              With Premium Printing &amp; Design
            </h3>
            <p className="mt-4 max-w-md text-background/70">
              Let's create something exceptional together.
            </p>
            <Button variant="luxe" size="lg" asChild className="mt-7">
              <Link to="/business-cards">
                Get Started Today <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="hidden text-right font-serif text-4xl leading-tight md:block gold-text">
            BE REMEMBERED.<br />BE RECOGNIZED.<br />BE GLOBAL.
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Clients -------------------------------- */
function Clients() {
  const clients = ["NOVA", "VERTEX", "ELEVATE", "WILLIAMSON", "INNOVATE", "AMBITIOUS"];
  return (
    <section className="mx-auto mt-24 max-w-7xl px-5 lg:px-10">
      <SectionHeader eyebrow="Trusted by" title="Our Clients" />
      <div className="mt-10 grid grid-cols-2 items-center gap-8 sm:grid-cols-3 lg:grid-cols-6">
        {clients.map((c) => (
          <div key={c} className="text-center font-serif text-lg tracking-[0.3em] text-muted-foreground/70 transition-colors hover:text-gold">
            {c}
          </div>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------- About -------------------------------- */
function About() {
  const points = [
    "Craftsmanship that speaks luxury",
    "Designs that define your identity",
    "Products that leave a lasting impact",
    "Service that builds long-term relationships",
  ];
  return (
    <section id="about" className="mx-auto mt-28 grid max-w-7xl gap-12 px-4 sm:px-5 md:grid-cols-2 md:items-center lg:px-10">
      <div className="order-2 md:order-1">
        <div className="mb-4 flex items-center gap-3 text-xs font-semibold tracking-[0.35em] text-gold uppercase">
          <Sparkles className="size-4" /> About Global Prints
        </div>
        <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
          Where craft meets prestige.
        </h2>
        <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
          Global Prints is a premium printing and branding company dedicated to
          helping businesses make powerful, lasting impressions.
        </p>
        <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
          We specialize in premium business cards, complete business identity
          design, and corporate goodies that reflect your brand's values.
        </p>
        <ul className="mt-8 space-y-3">
          {points.map((p) => (
            <li key={p} className="flex items-center gap-3 text-sm text-foreground">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-gold/15 text-gold">
                <Check className="size-3" strokeWidth={3} />
              </span>
              {p}
            </li>
          ))}
        </ul>
        <Button variant="luxe" size="lg" className="mt-8" asChild>
          <Link to="/business-cards">Learn More About Us <ArrowRight /></Link>
        </Button>
      </div>
      <div className="order-1 overflow-hidden rounded-2xl shadow-luxe ring-1 ring-border/60 md:order-2">
        <img src={aboutOffice} alt="Global Prints office" loading="lazy" className="h-full w-full object-cover" />
      </div>
    </section>
  );
}

function SectionHeader({
  eyebrow,
  title,
  caption,
  action,
}: {
  eyebrow?: string;
  title: string;
  caption?: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className="flex flex-col items-center text-center">
      {eyebrow && (
        <p className="text-xs font-semibold tracking-[0.35em] text-gold uppercase">{eyebrow}</p>
      )}
      <h2 className="mt-3 font-serif text-4xl leading-tight text-foreground sm:text-5xl">{title}</h2>
      <div className="mt-4 hairline" />
      {caption && <p className="mt-4 max-w-lg text-sm text-muted-foreground">{caption}</p>}
      {action && (
        <a href={action.href} className="mt-4 text-sm font-semibold text-gold hover:underline">
          {action.label} →
        </a>
      )}
    </div>
  );
}

/* explicit re-export to satisfy TS strict about unused imports on _Package */
export const _keep = { Package };
