import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { MaskedText, FadeUp } from "@/components/motion/primitives";
import { Lightbox, type LightboxImage } from "@/components/ui/Lightbox";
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
  const items = useMemo(
    () => (cat === "All" ? gallery : gallery.filter((g) => g.tag === cat)),
    [cat],
  );
  const lbImages: LightboxImage[] = useMemo(
    () => items.map((g) => ({ src: g.src, alt: g.label, caption: g.label, meta: g.tag })),
    [items],
  );

  return (
    <div className="bg-paper">
      <section className="container-x pt-[110px] pb-8 lg:pt-[140px] lg:pb-12">
        <div className="text-[11px] uppercase tracking-[0.22em] text-muted-ink">/ Gallery</div>
        <div className="mt-4 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-12">
          <h1 className="font-display text-[clamp(40px,6vw,88px)] leading-[0.95] tracking-[-0.04em]">
            <MaskedText>The work,</MaskedText>{" "}
            <MaskedText><em className="italic gradient-text">in frames.</em></MaskedText>
          </h1>
          <FadeUp delay={0.2} className="max-w-md text-[15px] leading-[1.6] text-muted-ink">
            Unstaged site photography across {gallery.length}+ frames — industrial, commercial, residential, steel and live sites.
          </FadeUp>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={"h-9 rounded-full border px-4 text-sm font-medium transition-all " + (cat === c ? "border-ink bg-ink text-white" : "border-line bg-paper hover:border-ink/50")}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      <section className="container-x pb-20">
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4 [&>*]:mb-4 [&>*]:break-inside-avoid">
          <AnimatePresence>
            {items.map((g, i) => (
              <motion.button
                key={g.src + i + cat}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: (i % 8) * 0.03 }}
                onClick={() => setOpen(i)}
                className={"group relative block w-full overflow-hidden rounded-2xl " + g.ratio}
                aria-label={`Open: ${g.label}`}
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

      <Lightbox
        images={lbImages}
        index={open}
        onIndexChange={setOpen}
        onClose={() => setOpen(null)}
      />
    </div>
  );
}
