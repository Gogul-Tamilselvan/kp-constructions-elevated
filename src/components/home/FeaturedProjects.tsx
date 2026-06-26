import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { completed } from "@/lib/content";
import { MaskedText, FadeUp } from "@/components/motion/primitives";

const categories = ["All", "Industrial", "Infrastructure", "Specialty"] as const;

export function FeaturedProjects() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const items = cat === "All" ? completed : completed.filter((c) => c.type === cat);
  const heights = ["h-[440px]", "h-[560px]", "h-[380px]", "h-[520px]", "h-[420px]", "h-[480px]"];

  return (
    <section id="projects" className="section-y">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-muted-ink">/ Featured projects</div>
            <h2 className="mt-5 max-w-2xl font-display text-[clamp(36px,5vw,68px)] leading-[1] tracking-[-0.035em] text-balance">
              <MaskedText>Work that holds its weight.</MaskedText>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button key={c} onClick={() => setCat(c)}
                className={"h-10 rounded-full border px-4 text-sm font-medium transition-all " +
                  (cat === c ? "border-ink bg-ink text-white" : "border-line bg-paper hover:border-ink/50")}>
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {items.map((p, i) => (
              <motion.a
                key={p.title + p.location}
                layout
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.7, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                href="#"
                className={"group relative block overflow-hidden rounded-[24px] " + heights[i % heights.length]}
              >
                <img src={p.image} alt={p.title + " in " + p.location} loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-between p-6 text-white">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.14em] backdrop-blur">{p.type}</span>
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-ink opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:rotate-45">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <div>
                    <div className="font-display text-3xl tracking-tight">{p.title}</div>
                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[12.5px] text-white/80">
                      <span>{p.location}</span><span>·</span><span>{p.area}</span><span>·</span><span>{p.year}</span>
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
