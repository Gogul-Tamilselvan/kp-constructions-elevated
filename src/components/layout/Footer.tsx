import { useState } from "react";
import { Logo } from "./Logo";
import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { services, company } from "@/lib/content";

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="blueprint-bg pointer-events-none absolute inset-0 opacity-[0.06]" />
      <div className="container-x relative pt-24 pb-10">
        <div className="grid gap-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo dark />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/60">
              {company.tagline} Headquartered in {company.hq}, building across South India since 2021.
            </p>
            <form className="mt-8 max-w-sm" onSubmit={handleNewsletterSubmit}>
              <label className="text-xs uppercase tracking-[0.18em] text-white/50">Newsletter</label>
              {subscribed ? (
                <div className="mt-3 flex h-12 items-center gap-2 rounded-full border border-green/30 bg-green/10 px-5 text-sm text-green">
                  <Check className="h-4 w-4" /> Subscribed — thank you!
                </div>
              ) : (
                <div className="mt-3 flex h-12 items-center rounded-full border border-white/15 bg-white/[0.04] pl-5 pr-1">
                  <input
                    type="email"
                    required
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 bg-transparent text-sm outline-none placeholder:text-white/40"
                  />
                  <button className="grid h-10 w-10 place-items-center rounded-full bg-white text-ink transition-transform hover:scale-105" aria-label="Subscribe">
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </form>
          </div>
          {[
            { title: "Company", links: [
              { l: "Home", to: "/" }, { l: "About Us", to: "/about" },
              { l: "Strengths & Services", to: "/strengths-services" },
              { l: "Gallery", to: "/gallery" }, { l: "Contact", to: "/contact" },
            ] as { l: string; to: string }[] },
            { title: "Projects", links: [
              { l: "Ongoing Projects", to: "/projects/ongoing" },
              { l: "Completed Projects", to: "/projects/completed" },
            ] as { l: string; to: string }[] },
            { title: "Services", links: services.map((s) => ({ l: s.title, to: "/strengths-services" })) },
          ].map((col) => (
            <div key={col.title}>
              <div className="text-xs uppercase tracking-[0.18em] text-white/50">{col.title}</div>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.l}><Link to={l.to} className="text-[15px] text-white/80 transition-colors hover:text-white">{l.l}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 text-sm text-white/50 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} KP Constructions. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Sitemap</a>
          </div>
        </div>
      </div>

      {/* Massive wordmark */}
      <div aria-hidden className="container-x relative pb-10">
        <div className="font-display text-display-1 leading-none tracking-[-0.05em] text-white/[0.04] select-none">
          KP&nbsp;Constructions
        </div>
      </div>
    </footer>
  );
}
