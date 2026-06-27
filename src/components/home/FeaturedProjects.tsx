import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { completed } from "@/lib/content";
import { MaskedText, FadeUp } from "@/components/motion/primitives";

const categories = ["All", "Industrial", "Infrastructure", "Specialty"] as const;

export function FeaturedProjects() {
  const [activeProject, setActiveProject] = useState(0);
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const items = cat === "All" ? completed : completed.filter((c) => c.type === cat);

  useEffect(() => {
    setActiveProject(0);
  }, [cat]);

  return (
    <section id="projects" className="section-y">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[320px_1fr] lg:gap-16">
          {/* sticky rail */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <div className="text-[11px] uppercase tracking-[0.22em] text-muted-ink">/ Featured projects</div>
            <h2 className="mt-5 font-display text-display-2 leading-[1.05] tracking-[-0.035em] text-balance">
              <MaskedText>Work that</MaskedText><br/>
              <MaskedText><em className="italic gradient-text">holds its weight.</em></MaskedText>
            </h2>

            <div className="mt-8 flex flex-wrap gap-2">
              {categories.map((c) => (
                <button key={c} onClick={() => setCat(c)}
                  className={"h-9 rounded-full border px-3 text-xs font-medium transition-all " +
                    (cat === c ? "border-ink bg-ink text-white" : "border-line bg-paper hover:border-ink/50")}>
                  {c}
                </button>
              ))}
            </div>

            <ul className="mt-10 hidden space-y-1 lg:block">
              <AnimatePresence mode="popLayout">
                {items.map((p, i) => (
                  <motion.li
                    key={p.title + p.location + "nav"}
                    layout
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                  >
                    <button
                      onMouseEnter={() => setActiveProject(i)}
                      onClick={() => {
                        setActiveProject(i);
                        document.getElementById(`proj-${i}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }}
                      className={"flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[14px] transition-colors " + (activeProject === i ? "bg-ink text-white" : "text-ink-2 hover:bg-paper-2")}
                    >
                      <span className={"font-mono text-[10px] uppercase tracking-wider " + (activeProject === i ? "text-white/60" : "text-muted-ink")}>
                        {p.type}
                      </span>
                      <span className="truncate">{p.title} - {p.location}</span>
                    </button>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </div>

          {/* right panel */}
          <div className="grid gap-6">
            <AnimatePresence mode="popLayout">
              {items.map((p, i) => (
                <motion.a
                  key={p.title + p.location}
                  id={`proj-${i}`}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.7 }}
                  onViewportEnter={() => setActiveProject(i)}
                  viewport={{ amount: 0.4 }}
                  href="#"
                  className={"group relative block overflow-hidden rounded-[28px] border transition-all duration-500 h-[380px] md:h-[460px] " + (activeProject === i ? "border-ink shadow-lift ring-1 ring-ink/10" : "border-line")}
                >
                  <img src={p.image} alt={p.title + " in " + p.location} loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/30 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-between p-7 text-white lg:p-10">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] backdrop-blur">{p.type}</span>
                      <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:rotate-45">
                        <ArrowUpRight className="h-5 w-5" />
                      </span>
                    </div>
                    <div>
                      <div className="font-display text-3xl tracking-tight lg:text-4xl">{p.title}</div>
                      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-white/80">
                        <span>{p.location}</span><span>·</span><span>{p.area}</span><span>·</span><span>{p.year}</span>
                      </div>
                    </div>
                  </div>
                </motion.a>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
