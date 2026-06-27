import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { completed } from "@/lib/content";
import { MaskedText, FadeUp } from "@/components/motion/primitives";
import { Lightbox, type LightboxImage } from "@/components/ui/Lightbox";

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
  const items = useMemo(
    () => (cat === "All" ? completed : completed.filter((c) => c.type === cat)),
    [cat],
  );
  const heights = ["h-[320px]", "h-[420px]", "h-[280px]", "h-[400px]", "h-[320px]", "h-[360px]"];

  const lbImages: LightboxImage[] = useMemo(
    () =>
      items.map((p) => ({
        src: p.image,
        alt: `${p.title} in ${p.location}`,
        caption: p.title,
        meta: `${p.location} · ${p.area} · ${p.year}`,
      })),
    [items],
  );

  return (
    <section className="container-x py-14 lg:py-20">
      <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <h2 className="max-w-2xl font-display text-[clamp(30px,4vw,52px)] leading-[1.02] tracking-[-0.035em]">
          <MaskedText>Work that</MaskedText>{" "}
          <MaskedText><em className="italic gradient-text">holds its weight.</em></MaskedText>
        </h2>
        <FadeUp className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={"h-10 rounded-full border px-4 text-sm font-medium transition-all " + (cat === c ? "border-ink bg-ink text-white" : "border-line bg-paper hover:border-ink/50")}>
              {c}
            </button>
          ))}
        </FadeUp>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {items.map((p, i) => (
            <motion.button
              key={p.title + p.location}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.6, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setOpen(i)}
              className={"group relative block overflow-hidden rounded-2xl text-left " + heights[i % heights.length]}
            >
              <img src={p.image} alt={p.title + " in " + p.location} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-between p-5 text-white">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.14em] backdrop-blur">{p.type}</span>
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-ink opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <div>
                  <div className="font-display text-xl tracking-tight md:text-2xl">{p.title}</div>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-white/80">
                    <span>{p.location}</span><span>·</span><span>{p.area}</span><span>·</span><span>{p.year}</span>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      <Lightbox
        images={lbImages}
        index={open}
        onIndexChange={setOpen}
        onClose={() => setOpen(null)}
      />
    </section>
  );
}
