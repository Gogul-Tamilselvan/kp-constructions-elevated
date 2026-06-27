import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { completed } from "@/lib/content";
import { MaskedText, FadeUp } from "@/components/motion/primitives";

const categories = ["All", "Industrial", "Infrastructure", "Specialty"] as const;

export const Route = createFileRoute("/projects/completed")({
  head: () => ({
    meta: [
      { title: "Completed Projects — KP Constructions" },
      { name: "description", content: "Delivered industrial campuses, infrastructure and specialty builds by KP Constructions across Trichy, Thuvakudi, Devakottai and more." },
      { property: "og:title", content: "Completed Projects — KP Constructions" },
      { property: "og:description", content: "Selected portfolio of completed industrial, infrastructure and specialty builds." },
      { property: "og:image", content: completed[0].image },
    ],
    links: [{ rel: "canonical", href: "/projects/completed" }],
  }),
  component: CompletedPage,
});

function CompletedPage() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);
  const items = cat === "All" ? completed : completed.filter((c) => c.type === cat);
  const heights = ["h-[420px]", "h-[560px]", "h-[360px]", "h-[520px]", "h-[420px]", "h-[480px]"];

  return (
    <section className="container-x py-20 lg:py-28">
      <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <h2 className="max-w-2xl font-display text-[clamp(36px,5vw,68px)] leading-[1] tracking-[-0.035em]">
          <MaskedText>Work that</MaskedText>{" "}
          <MaskedText><em className="italic gradient-text">holds its weight.</em></MaskedText>
        </h2>
        <FadeUp className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={"h-11 rounded-full border px-5 text-sm font-medium transition-all " + (cat === c ? "border-ink bg-ink text-white" : "border-line bg-paper hover:border-ink/50")}>
              {c}
            </button>
          ))}
        </FadeUp>
      </div>

      {/* asymmetric masonry */}
      <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {items.map((p, i) => (
            <motion.button
              key={p.title + p.location}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.7, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setOpen(i)}
              className={"group relative block overflow-hidden rounded-[24px] text-left " + heights[i % heights.length]}
            >
              <img src={p.image} alt={p.title + " in " + p.location} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-between p-6 text-white">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.14em] backdrop-blur">{p.type}</span>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-ink opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <div>
                  <div className="font-display text-2xl tracking-tight md:text-3xl">{p.title}</div>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[12.5px] text-white/80">
                    <span>{p.location}</span><span>·</span><span>{p.area}</span><span>·</span><span>{p.year}</span>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {open !== null && items[open] && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] grid place-items-center bg-ink/90 p-4 backdrop-blur-xl"
            onClick={() => setOpen(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96 }}
              className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-[28px] bg-paper"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={() => setOpen(null)} className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-paper/90 text-ink backdrop-blur" aria-label="Close">
                <X className="h-5 w-5" />
              </button>
              <img src={items[open].image} alt={items[open].title} className="h-[55vh] w-full object-cover" />
              <div className="p-8 lg:p-10">
                <span className="text-[11px] uppercase tracking-[0.18em] text-blue">{items[open].type}</span>
                <h3 className="mt-3 font-display text-4xl leading-tight tracking-tight">{items[open].title}</h3>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  <Pair k="Location" v={items[open].location} />
                  <Pair k="Built-up" v={items[open].area} />
                  <Pair k="Delivered" v={items[open].year} />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Pair({ k, v }: { k: string; v: string }) {
  return (
    <div className="border-t border-line pt-4">
      <div className="text-[11px] uppercase tracking-[0.18em] text-muted-ink">{k}</div>
      <div className="mt-1 font-display text-xl">{v}</div>
    </div>
  );
}
