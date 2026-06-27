import { ArrowUpRight, Phone } from "lucide-react";
import { Link } from "@tanstack/react-router";
import cta from "@/assets/cta-banner.jpg";
import { MaskedText, FadeUp } from "@/components/motion/primitives";

export function ContactCTA() {
  return (
    <section className="container-x section-y">
      <div className="relative isolate overflow-hidden rounded-[32px]">
        <img src={cta} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-tr from-ink via-ink/85 to-ink/30" />
        <div className="absolute inset-0 blueprint-bg opacity-[0.07]" />

        <div className="relative grid gap-10 px-8 py-20 text-white md:grid-cols-[1.4fr_1fr] md:px-16 md:py-28">
          <h2 className="font-display text-[clamp(40px,6vw,96px)] leading-[0.95] tracking-[-0.035em] text-balance">
            <MaskedText>Ready to build </MaskedText>
            <MaskedText><em className="italic text-white/70">your next project?</em></MaskedText>
          </h2>
          <FadeUp delay={0.2} className="flex flex-col items-start justify-end gap-4">
            <p className="max-w-sm text-[15px] leading-[1.6] text-white/70">
              Tell us about your site, scope and timeline. A senior engineer replies within one business day.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link to="/contact" className="group inline-flex h-14 items-center gap-2 rounded-full bg-white pl-7 pr-2 text-[15px] font-medium text-ink">
                Get free consultation
                <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-white transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight className="h-5 w-5" /></span>
              </Link>
              <a href="tel:+919876543210" className="inline-flex h-14 items-center gap-3 rounded-full border border-white/30 px-6 text-[15px] text-white">
                <Phone className="h-4 w-4" /> Call now
              </a>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
