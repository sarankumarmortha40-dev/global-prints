import { createFileRoute, Link } from "@tanstack/react-router";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, OrbitControls, RoundedBox, Text } from "@react-three/drei";
import * as THREE from "three";
import type { Group } from "three";
import { motion } from "framer-motion";
import { ArrowLeft, ShoppingCart, Sparkles, RotateCcw, Upload, X } from "lucide-react";
import { toast } from "sonner";

import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type BuilderSearch = {
  bg?: string;
  foil?: string;
  name?: string;
  title?: string;
  company?: string;
  phone?: string;
  email?: string;
  style?: string;
};

export const Route = createFileRoute("/business-cards/builder")({
  ssr: false,
  validateSearch: (search: Record<string, unknown>): BuilderSearch => ({
    bg: typeof search.bg === "string" ? search.bg : undefined,
    foil: typeof search.foil === "string" ? search.foil : undefined,
    name: typeof search.name === "string" ? search.name : undefined,
    title: typeof search.title === "string" ? search.title : undefined,
    company: typeof search.company === "string" ? search.company : undefined,
    phone: typeof search.phone === "string" ? search.phone : undefined,
    email: typeof search.email === "string" ? search.email : undefined,
    style: typeof search.style === "string" ? search.style : undefined,
  }),
  head: () => ({
    meta: [
      { title: "3D Business Card Builder — Global Prints" },
      { name: "description", content: "Design your premium business card in real-time 3D. Change colors, foil, name and see it come to life instantly." },
    ],
  }),
  component: Builder,
});

/* --------------------------- Config -------------------------------- */
const finishes = [
  { key: "matte", name: "Matte Black", color: "#0d0d0d", foil: "#e8c16f", price: 1299 },
  { key: "navy", name: "Navy Blue", color: "#0f2749", foil: "#c9c9d4", price: 1199 },
  { key: "white", name: "Ivory White", color: "#f4efe6", foil: "#c9973e", price: 1199 },
  { key: "burgundy", name: "Burgundy", color: "#6d1a24", foil: "#e8c16f", price: 1299 },
  { key: "forest", name: "Forest Green", color: "#12362a", foil: "#c9c9d4", price: 1199 },
  { key: "grey", name: "Slate Grey", color: "#8b8f96", foil: "#0d0d0d", price: 1149 },
];

const edges = [
  { key: "square", name: "Square" },
  { key: "rounded", name: "Rounded" },
  { key: "gold", name: "Gold Edge" },
  { key: "painted", name: "Painted Edge" },
];

/* ------------------------- 3D Card ---------------------------------- */
function Card3D({
  color,
  foil,
  name,
  title,
  company,
  phone,
  email,
  rounded,
  logoUrl,
}: {
  color: string;
  foil: string;
  name: string;
  title: string;
  company: string;
  phone: string;
  email: string;
  rounded: boolean;
  logoUrl: string | null;
}) {
  const group = useRef<Group>(null);

  const logoTexture = useMemo(() => {
    if (!logoUrl) return null;
    const tex = new THREE.TextureLoader().load(logoUrl);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }, [logoUrl]);

  useEffect(() => () => logoTexture?.dispose(), [logoTexture]);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();
    group.current.position.y = Math.sin(t * 0.8) * 0.05;
  });

  return (
    <group ref={group}>
      {/* Card body */}
      <RoundedBox args={[3.5, 2, 0.05]} radius={rounded ? 0.15 : 0.01} smoothness={6} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={color}
          roughness={0.35}
          metalness={0.1}
          clearcoat={0.6}
          clearcoatRoughness={0.2}
          reflectivity={0.5}
        />
      </RoundedBox>

      {/* Logo / Monogram */}
      {logoTexture ? (
        <mesh position={[-0.9, 0.3, 0.028]}>
          <planeGeometry args={[1.1, 0.9]} />
          <meshBasicMaterial map={logoTexture} transparent toneMapped={false} />
        </mesh>
      ) : (
        <Text
          position={[-0.9, 0.35, 0.028]}
          fontSize={0.75}
          color={foil}
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.02}
        >
          A
        </Text>
      )}
      <Text
        position={[-0.9, -0.3, 0.028]}
        fontSize={0.14}
        color={foil}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.24}
      >
        {(company || "AURORA").toUpperCase().slice(0, 12)}
      </Text>

      {/* Divider */}
      <mesh position={[0, 0, 0.028]}>
        <planeGeometry args={[0.008, 1.4]} />
        <meshBasicMaterial color={foil} />
      </mesh>

      {/* Right side details */}
      <Text position={[0.9, 0.55, 0.028]} fontSize={0.18} color={foil} anchorX="center" anchorY="middle" maxWidth={1.9}>
        {(name || "JOHN DOE").toUpperCase()}
      </Text>
      <Text position={[0.9, 0.3, 0.028]} fontSize={0.09} color={foil} anchorX="center" anchorY="middle" maxWidth={1.9}>
        {title || "Managing Director"}
      </Text>

      <Text position={[0.9, 0.0, 0.028]} fontSize={0.085} color={foil} anchorX="center" anchorY="middle" maxWidth={1.9}>
        {phone || "+91 98765 43210"}
      </Text>
      <Text position={[0.9, -0.2, 0.028]} fontSize={0.085} color={foil} anchorX="center" anchorY="middle" maxWidth={1.9}>
        {email || "hello@aurora.com"}
      </Text>
      <Text position={[0.9, -0.4, 0.028]} fontSize={0.08} color={foil} anchorX="center" anchorY="middle" maxWidth={1.9}>
        www.aurora.com
      </Text>
      <Text position={[0.9, -0.6, 0.028]} fontSize={0.075} color={foil} anchorX="center" anchorY="middle" maxWidth={1.9}>
        Mumbai, India
      </Text>
    </group>
  );
}

/* --------------------------- Page ---------------------------------- */
function Builder() {
  const search = Route.useSearch();
  const initialFinish = useMemo(() => {
    if (!search.bg) return finishes[0];
    const matched = finishes.find((f) => f.color.toLowerCase() === search.bg!.toLowerCase());
    if (matched) return { ...matched, foil: search.foil ?? matched.foil };
    return {
      key: "custom",
      name: "Custom",
      color: search.bg,
      foil: search.foil ?? "#c9973e",
      price: 1299,
    };
  }, [search.bg, search.foil]);

  const [finish, setFinish] = useState(initialFinish);
  const [edge, setEdge] = useState<string>("square");
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [logoName, setLogoName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState({
    name: search.name ?? "John Doe",
    title: search.title ?? "Managing Director",
    company: search.company ?? "Aurora Consulting",
    phone: search.phone ?? "+91 98765 43210",
    email: search.email ?? "john@aurora.com",
  });


  useEffect(() => () => { if (logoUrl) URL.revokeObjectURL(logoUrl); }, [logoUrl]);

  const handleLogoUpload = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image (PNG, JPG, or SVG).");
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      toast.error("Logo must be smaller than 4MB.");
      return;
    }
    if (logoUrl) URL.revokeObjectURL(logoUrl);
    const url = URL.createObjectURL(file);
    setLogoUrl(url);
    setLogoName(file.name);
    toast.success("Logo applied to your card");
  };

  const clearLogo = () => {
    if (logoUrl) URL.revokeObjectURL(logoUrl);
    setLogoUrl(null);
    setLogoName(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 pt-24 pb-32 sm:px-5 lg:px-10 lg:pt-32">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link to="/business-cards" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-4" /> Back to product
          </Link>
          <h1 className="font-serif text-lg text-foreground sm:text-xl">Customize Product</h1>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-background text-xs">
            <ShoppingCart className="size-4" />
          </span>
        </div>

        <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12">
          {/* --------- 3D preview --------- */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden rounded-2xl border border-border bg-ink shadow-luxe"
            >
              <div className="aspect-[4/3] w-full">
                <Suspense fallback={<div className="grid h-full place-items-center text-background/60">Loading 3D…</div>}>
                  <Canvas shadows dpr={[1, 1.8]} camera={{ position: [0, 0.4, 4], fov: 40 }}>
                    <color attach="background" args={["#111111"]} />
                    <ambientLight intensity={0.4} />
                    <directionalLight position={[3, 4, 4]} intensity={1.2} castShadow />
                    <directionalLight position={[-3, 2, 2]} intensity={0.4} color="#e8c16f" />
                    <Card3D
                      color={finish.color}
                      foil={finish.foil}
                      name={form.name}
                      title={form.title}
                      company={form.company}
                      phone={form.phone}
                      email={form.email}
                      rounded={edge === "rounded"}
                      logoUrl={logoUrl}
                    />
                    <ContactShadows position={[0, -1.2, 0]} opacity={0.55} scale={8} blur={2.6} far={3} />
                    <Environment preset="studio" />
                    <OrbitControls enablePan={false} enableZoom autoRotate={false} minPolarAngle={Math.PI / 3.5} maxPolarAngle={Math.PI / 1.8} />
                  </Canvas>
                </Suspense>
              </div>

              <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-background/90 px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-md backdrop-blur">
                <Sparkles className="size-3.5 text-gold" /> 3D Preview
              </div>

              <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
                {[0, 1, 2, 3, 4].map((i) => (
                  <span key={i} className={cn("h-1.5 rounded-full transition-all", i === 0 ? "w-5 bg-gold" : "w-1.5 bg-background/40")} />
                ))}
              </div>

              <button
                onClick={() => toast.info("Drag on the card to rotate. Auto-orbit restored.")}
                className="absolute left-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-background/85 px-3 py-1.5 text-xs font-semibold text-foreground shadow backdrop-blur"
                aria-label="Rotate hint"
              >
                <RotateCcw className="size-3.5" /> Drag to rotate
              </button>
            </motion.div>

            <div className="mt-8">
              <h2 className="font-serif text-2xl text-foreground">Product Variations</h2>
              <p className="text-sm text-muted-foreground">Explore our premium options</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {["All", "Matte Finish", "Glossy", "Embossed", "Foil"].map((t, i) => (
                  <button
                    key={t}
                    className={cn(
                      "rounded-full border px-4 py-2 text-xs font-semibold transition-colors",
                      i === 0
                        ? "border-gold bg-gold text-ink"
                        : "border-border bg-card text-muted-foreground hover:border-gold/50 hover:text-foreground",
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {finishes.map((f) => {
                  const active = f.key === finish.key;
                  return (
                    <button
                      key={f.key}
                      onClick={() => setFinish(f)}
                      className={cn(
                        "group relative overflow-hidden rounded-xl border-2 bg-card text-left transition-all",
                        active ? "border-gold shadow-md" : "border-border hover:border-gold/50",
                      )}
                    >
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <div
                          className="absolute inset-0"
                          style={{ background: f.color }}
                        />
                        <div className="absolute inset-6 rounded-md" style={{ background: f.color, boxShadow: "0 20px 40px -20px rgba(0,0,0,.6)" }}>
                          <span className="absolute left-3 top-3 font-serif text-lg" style={{ color: f.foil }}>A</span>
                          <span className="absolute right-3 bottom-3 text-[8px] tracking-widest" style={{ color: f.foil }}>AURORA</span>
                        </div>
                        {active && (
                          <span className="absolute right-3 top-3 grid h-6 w-6 place-items-center rounded-full bg-gold text-ink">
                            ✓
                          </span>
                        )}
                      </div>
                      <div className="flex items-center justify-between px-4 py-3">
                        <div>
                          <p className="text-sm font-semibold text-foreground">{f.name}</p>
                          <p className="text-[11px] text-muted-foreground">Gold Foil</p>
                        </div>
                        <p className="font-serif text-lg text-foreground">₹{f.price.toLocaleString()}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* --------- Right controls --------- */}
          <div>
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h2 className="font-serif text-xl text-foreground">Live Customization</h2>
              <p className="text-xs text-muted-foreground">Type — watch the card update in real-time.</p>

              <div className="mt-5 grid gap-4">
                <Field label="Name">
                  <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </Field>
                <Field label="Designation">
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

                <Field label="Logo">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/svg+xml"
                    className="hidden"
                    onChange={(e) => handleLogoUpload(e.target.files?.[0])}
                  />
                  {logoUrl ? (
                    <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/40 p-2.5">
                      <div className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-md bg-ink">
                        <img src={logoUrl} alt="Uploaded logo preview" className="max-h-full max-w-full object-contain" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-medium text-foreground">{logoName}</p>
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="text-[11px] font-semibold text-gold hover:underline"
                        >
                          Replace
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={clearLogo}
                        aria-label="Remove logo"
                        className="grid h-8 w-8 place-items-center rounded-full text-muted-foreground hover:bg-background hover:text-foreground"
                      >
                        <X className="size-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border bg-muted/20 px-4 py-5 text-xs font-medium text-muted-foreground transition-colors hover:border-gold/60 hover:text-foreground"
                    >
                      <Upload className="size-4" />
                      Upload logo (PNG, JPG, SVG · max 4MB)
                    </button>
                  )}
                </Field>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="font-serif text-lg text-foreground">Edge Options</h3>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {edges.map((e) => {
                  const active = edge === e.key;
                  return (
                    <button
                      key={e.key}
                      onClick={() => setEdge(e.key)}
                      className={cn(
                        "rounded-xl border-2 bg-card p-3 text-center text-xs font-medium transition-all",
                        active ? "border-gold text-foreground shadow-md" : "border-border text-muted-foreground hover:border-gold/50",
                      )}
                    >
                      <span
                        className={cn(
                          "mx-auto mb-2 block h-8 w-12 border-2 border-current",
                          e.key === "rounded" && "rounded-lg",
                          e.key === "gold" && "border-gold rounded",
                          e.key === "painted" && "rounded border-b-4 border-b-gold",
                        )}
                      />
                      {e.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-border bg-muted/40 p-5">
              <p className="text-sm font-semibold text-foreground">Your Selection</p>
              <div className="mt-4 grid grid-cols-[80px_minmax(0,1fr)_auto] gap-4 text-sm">
                <div className="grid aspect-square place-items-center rounded-lg bg-ink">
                  <span className="font-serif text-2xl gold-text">A</span>
                </div>
                <div className="space-y-1 text-xs text-muted-foreground">
                  <p className="text-sm font-semibold text-foreground">Premium Business Cards</p>
                  <p>Style: <span className="text-foreground">Premium (Gold Foil)</span></p>
                  <p>Color: <span className="text-foreground">{finish.name}</span></p>
                  <p>Paper: <span className="text-foreground">350gsm Matte</span></p>
                  <p>Quantity: <span className="text-foreground">100 Cards</span></p>
                </div>
                <p className="self-start font-serif text-lg text-foreground">₹{finish.price.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Sticky cart */}
      <div className="fixed inset-x-3 bottom-3 z-40 lg:inset-x-6">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-2xl bg-ink px-5 py-3.5 text-background shadow-luxe lg:px-6 lg:py-4">
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-widest text-background/60">Total Price</p>
            <p className="truncate font-serif text-2xl gold-text">₹{finish.price.toLocaleString()}.00</p>
          </div>
          <Button
            variant="luxe"
            size="lg"
            className="shrink-0"
            onClick={() => toast.success(`Added ${finish.name} to cart`, { description: `Design saved for ${form.name}` })}
          >
            <ShoppingCart className="size-4" />
            Add to Cart
          </Button>
        </div>
      </div>

      <Footer />
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <Label className="mb-1.5 text-xs font-medium text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}

// ensure useEffect import isn't stripped if we later need it
export const _noop = useEffect;
