import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import { services } from "@/lib/content";
import { MaskedText } from "@/components/motion/primitives";

export function ServicesPanels() {
  const [active, setActive] = useState(0);
  return (
    <section id="services" className="section-y bg-ink text-white relative overflow-hidden">
      <div aria-hidden className="blueprint-bg absolute inset-0 opacity-[0.06]" />
      <div className="container-x relative">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-white/50">/ Services</div>
            <h2 className="mt-5 max-w-3xl font-display text-[clamp(36px,5vw,68px)] leading-[1] tracking-[-0.035em]">
              <MaskedText>Six disciplines.</MaskedText>{" "}
              <MaskedText><em className="italic text-white/60">One standard of work.</em></MaskedText>
            </h2>
          </div>
          <a href="#contact" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
            Brief us on yours <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Expandable horizontal panels (desktop) */}
        <div className="mt-16 hidden h-[520px] gap-3 lg:flex">
          {services.map((s, i) => {
            const isActive = active === i;
            return (
              <motion.button
                key={s.slug}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                animate={{ flex: isActive ? 5 : 1 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex h-full overflow-hidden rounded-3xl border border-white/10 text-left"
              >
                <img src={s.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-60 transition-opacity duration-700"
                  style={{ opacity: isActive ? 0.55 : 0.22 }} loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-transparent" />
                <div className="relative z-10 flex h-full w-full flex-col justify-between p-7">
                  <div className="flex items-start justify-between">
                    <span className="text-[11px] uppercase tracking-[0.18em] text-white/50">0{i + 1}</span>
                    {isActive && <ArrowUpRight className="h-5 w-5 text-white" />}
                  </div>
                  <div>
                    <h3 className={"font-display tracking-tight transition-all duration-700 " + (isActive ? "text-4xl xl:text-5xl" : "text-xl [writing-mode:vertical-rl] rotate-180")}>
                      {s.title}
                    </h3>
                    {isActive && (
                      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }} className="mt-5 max-w-md">
                        <p className="text-[15px] leading-[1.6] text-white/75">{s.short}</p>
                        <ul className="mt-5 space-y-2">
                          {s.benefits.map((b) => (
                            <li key={b} className="flex items-center gap-2 text-sm text-white/85"><Check className="h-4 w-4 text-green" /> {b}</li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Mobile / tablet stacked cards */}
        <div className="mt-12 grid gap-4 lg:hidden">
          {services.map((s, i) => (
            <div key={s.slug} className="relative overflow-hidden rounded-3xl border border-white/10">
              <img src={s.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink to-ink/60" />
              <div className="relative p-6">
                <span className="text-[11px] uppercase tracking-[0.18em] text-white/50">0{i + 1}</span>
                <h3 className="mt-3 font-display text-3xl">{s.title}</h3>
                <p className="mt-3 text-sm text-white/70">{s.short}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
