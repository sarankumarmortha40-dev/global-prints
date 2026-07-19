import { Link } from "@tanstack/react-router";

export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const primary = variant === "dark" ? "text-foreground" : "text-background";
  const muted = variant === "dark" ? "text-muted-foreground" : "text-background/70";
  return (
    <Link to="/" className="flex items-center gap-3 group">
      <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-md border border-gold/60 bg-gradient-to-br from-gold/10 to-transparent">
        <span className="font-serif text-lg font-semibold gold-text leading-none">GP</span>
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-lg tracking-[0.18em] ${primary}`}>GLOBAL PRINTS</span>
        <span className={`mt-1 text-[9px] tracking-[0.32em] ${muted}`}>PREMIUM · PRECISE · PRESTIGIOUS</span>
      </span>
    </Link>
  );
}
