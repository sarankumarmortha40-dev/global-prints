import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-ink text-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-5 lg:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-background/60">
              Premium printing. Powerful branding. Prestigious impressions.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[Facebook, Instagram, Linkedin, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="social"
                  className="grid h-9 w-9 place-items-center rounded-full border border-background/15 text-background/70 transition-colors hover:border-gold hover:text-gold"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold tracking-wide text-background">Quick Links</h4>
            <ul className="mt-4 space-y-3 text-sm text-background/60">
              <li><Link to="/" className="hover:text-gold">Home</Link></li>
              <li><a href="#services" className="hover:text-gold">Services</a></li>
              <li><a href="#work" className="hover:text-gold">Our Work</a></li>
              <li><a href="#about" className="hover:text-gold">About Us</a></li>
              <li><a href="#contact" className="hover:text-gold">Contact</a></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-sm font-semibold tracking-wide text-background">Our Services</h4>
            <ul className="mt-4 space-y-3 text-sm text-background/60">
              <li><Link to="/business-cards" className="hover:text-gold">Business Cards</Link></li>
              <li><a href="#services" className="hover:text-gold">Business Identity Design</a></li>
              <li><a href="#services" className="hover:text-gold">Corporate Goodies</a></li>
              <li><Link to="/business-cards/builder" className="hover:text-gold">3D Card Builder</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-sm font-semibold tracking-wide text-background">Contact Us</h4>
            <ul className="mt-4 space-y-3 text-sm text-background/60">
              <li className="flex items-center gap-2"><Phone className="size-4 text-gold" /> +91 98765 43210</li>
              <li className="flex items-center gap-2"><Mail className="size-4 text-gold" /> hello@globalprints.com</li>
              <li className="flex items-start gap-2"><MapPin className="mt-0.5 size-4 shrink-0 text-gold" /> 123 Business Park, Mumbai, India – 400001</li>
            </ul>
            <form className="mt-5 flex flex-col gap-2 sm:flex-row" onSubmit={(e) => e.preventDefault()}>
              <Input placeholder="Enter your email" className="border-background/15 bg-background/5 text-background placeholder:text-background/40" />
              <Button variant="luxe" type="submit" className="sm:w-auto">→</Button>
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-background/10 pt-6 text-center text-xs text-background/45 md:flex-row md:text-left">
          <p>© 2025 Global Prints. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold">Privacy Policy</a>
            <a href="#" className="hover:text-gold">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
