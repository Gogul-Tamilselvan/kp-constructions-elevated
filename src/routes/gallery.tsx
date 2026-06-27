import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { MaskedText, FadeUp } from "@/components/motion/primitives";
import img1 from "@/assets/project-industrial.jpg";
import img2 from "@/assets/project-hospital.jpg";
import img3 from "@/assets/project-residential.jpg";
import img4 from "@/assets/project-lpg.jpg";
import img5 from "@/assets/project-flooring.jpg";
import img6 from "@/assets/hero-construction.jpg";
import img7 from "@/assets/about-building.jpg";
import img8 from "@/assets/expertise.jpg";
import img9 from "@/assets/cta-banner.jpg";

type Cat = "All" | "Industrial" | "Commercial" | "Residential" | "Steel" | "Sites";

const gallery: { src: string; tag: Cat; label: string; ratio: string }[] = [
  { src: img1, tag: "Industrial", label: "5-acre industrial campus, Siruganur", ratio: "aspect-[4/5]" },
  { src: img2, tag: "Commercial", label: "Multi-specialty hospital, Trichy", ratio: "aspect-[4/3]" },
  { src: img3, tag: "Residential", label: "G+3 apartment block, Trichy", ratio: "aspect-[3/4]" },
  { src: img4, tag: "Sites", label: "LPG bunk works, Devakottai", ratio: "aspect-square" },
  { src: img5, tag: "Industrial", label: "Plant flooring, Suriyan Mark", ratio: "aspect-[5/4]" },
  { src: img6, tag: "Sites", label: "Site team — golden hour review", ratio: "aspect-[3/4]" },
  { src: img7, tag: "Commercial", label: "Façade detail, completed block", ratio: "aspect-[4/5]" },
  { src: img8, tag: "Steel", label: "Structural review, blueprint floor", ratio: "aspect-[4/3]" },
  { src: img9, tag: "Steel", label: "Steel-structure erection sequence", ratio: "aspect-[16/10]" },
  { src: img1, tag: "Industrial", label: "Thuvakudi campus — exterior", ratio: "aspect-square" },
  { src: img2, tag: "Commercial", label: "Hospital block, Chidambaram", ratio: "aspect-[4/5]" },
  { src: img5, tag: "Industrial", label: "Cured industrial floor, year two", ratio: "aspect-[5/4]" },
];

const cats: Cat[] = ["All", "Industrial", "Commercial", "Residential", "Steel", "Sites"];

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — KP Constructions" },
      { name: "description", content: "Site photographs from KP Constructions — industrial campuses, commercial buildings, residential blocks, steel structures and live sites across South India." },
      { property: "og:title", content: "Gallery — KP Constructions" },
      { property: "og:description", content: "A visual record of how KP Constructions builds." },
      { property: "og:image", content: img1 },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const [cat, setCat] = useState<Cat>("All");
  const [open, setOpen] = useState<number | null>(null);
  const items = cat === "All" ? gallery : gallery.filter((g) => g.tag === cat);

  const next = () => setOpen((i) => (i === null ? null : (i + 1) % items.length));
  const prev = () => setOpen((i) => (i === null ? null : (i - 1 + items.length) % items.length));

  return (
    <div className="bg-paper">
      {/* Banner — typography only, no image */}
      <section className="container-x pt-[140px] pb-12 lg:pt-[180px] lg:pb-16">
        <div className="text-[11px] uppercase tracking-[0.22em] text-muted-ink">/ Gallery</div>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
          <h1 className="font-display text-[clamp(56px,8vw,128px)] leading-[0.9] tracking-[-0.04em]">
            <MaskedText>The work,</MaskedText>{" "}
            <MaskedText><em className="italic gradient-text">in frames.</em></MaskedText>
          </h1>
          <FadeUp delay={0.2} className="max-w-md text-[16px] leading-[1.65] text-muted-ink">
            Unstaged site photography across {gallery.length}+ frames — industrial, commercial, residential, steel and live sites.
          </FadeUp>
        </div>

        <div className="mt-12 flex flex-wrap gap-2">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={"h-10 rounded-full border px-4 text-sm font-medium transition-all " + (cat === c ? "border-ink bg-ink text-white" : "border-line bg-paper hover:border-ink/50")}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* Pinterest-style broken-grid masonry via CSS columns */}
      <section className="container-x pb-32">
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4 [&>*]:mb-5 [&>*]:break-inside-avoid">
          <AnimatePresence>
            {items.map((g, i) => (
              <motion.button
                key={g.src + i + cat}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, delay: (i % 8) * 0.04 }}
                onClick={() => setOpen(i)}
                className={"group relative block w-full overflow-hidden rounded-[20px] " + g.ratio}
              >
                <img src={g.src} alt={g.label} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-4 bottom-4 translate-y-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="rounded-full border border-white/30 bg-white/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-white backdrop-blur">{g.tag}</span>
                  <p className="mt-2 text-sm leading-snug text-white">{g.label}</p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {open !== null && items[open] && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] grid place-items-center bg-ink/95 p-4 backdrop-blur-xl"
            onClick={() => setOpen(null)}
            onKeyDown={(e) => { if (e.key === "ArrowRight") next(); if (e.key === "ArrowLeft") prev(); if (e.key === "Escape") setOpen(null); }}
            tabIndex={0}
          >
            <button onClick={(e) => { e.stopPropagation(); setOpen(null); }} className="absolute right-6 top-6 grid h-12 w-12 place-items-center rounded-full border border-white/20 text-white" aria-label="Close">
              <X className="h-5 w-5" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-6 top-1/2 hidden -translate-y-1/2 md:grid h-12 w-12 place-items-center rounded-full border border-white/20 text-white" aria-label="Previous">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-6 top-1/2 hidden -translate-y-1/2 md:grid h-12 w-12 place-items-center rounded-full border border-white/20 text-white" aria-label="Next">
              <ChevronRight className="h-5 w-5" />
            </button>
            <motion.figure
              key={open}
              initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="relative max-h-[88vh] max-w-6xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={items[open].src} alt={items[open].label} className="max-h-[78vh] w-auto rounded-[20px] object-contain" />
              <figcaption className="mt-4 text-center text-sm text-white/70">
                <span className="text-white">{items[open].label}</span> · {open + 1} / {items.length}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
