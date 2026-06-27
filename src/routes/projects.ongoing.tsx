import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowUpRight, MapPin, Calendar, Hammer } from "lucide-react";
import { ongoing } from "@/lib/content";
import { MaskedText, FadeUp } from "@/components/motion/primitives";
import proj1 from "@/assets/project-residential.jpg";
import proj2 from "@/assets/project-hospital.jpg";
import proj3 from "@/assets/project-hospital.jpg";

const images = [proj1, proj2, proj3];

export const Route = createFileRoute("/projects/ongoing")({
  head: () => ({
    meta: [
      { title: "Ongoing Projects — KP Constructions" },
      { name: "description", content: "Currently under construction by KP Constructions — live progress on residential, healthcare and hospital projects across Tamil Nadu." },
      { property: "og:title", content: "Ongoing Projects — KP Constructions" },
      { property: "og:description", content: "Live progress on KP Constructions sites — updated weekly." },
      { property: "og:image", content: proj2 },
    ],
    links: [{ rel: "canonical", href: "/projects/ongoing" }],
  }),
  component: OngoingPage,
});

function ProgressRing({ value }: { value: number }) {
  const r = 56;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative h-[140px] w-[140px]">
      <svg viewBox="0 0 140 140" className="-rotate-90">
        <circle cx="70" cy="70" r={r} stroke="#e5e7eb" strokeWidth="6" fill="none" />
        <motion.circle
          cx="70" cy="70" r={r}
          stroke="url(#g)" strokeWidth="6" fill="none" strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          whileInView={{ strokeDashoffset: c - (value / 100) * c }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />
        <defs>
          <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#2387db" />
            <stop offset="100%" stopColor="#6dbe2e" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="font-display text-3xl leading-none">{value}<span className="text-base">%</span></div>
        <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-muted-ink">Complete</div>
      </div>
    </div>
  );
}

function OngoingPage() {
  return (
    <section className="container-x py-20 lg:py-28">
      <FadeUp className="flex items-center gap-3 text-sm text-muted-ink">
        <span className="h-2 w-2 animate-pulse rounded-full bg-green" /> Live data — updated weekly
      </FadeUp>
      <h2 className="mt-6 max-w-3xl font-display text-[clamp(36px,5vw,68px)] leading-[1] tracking-[-0.035em]">
        <MaskedText>Currently under</MaskedText>{" "}
        <MaskedText><em className="italic gradient-text">construction.</em></MaskedText>
      </h2>

      <div className="mt-20 space-y-20 lg:space-y-32">
        {ongoing.map((o, i) => {
          const flip = i % 2 === 1;
          return (
            <motion.article
              key={o.title + o.location}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className={"grid gap-10 lg:grid-cols-2 lg:gap-16 lg:items-center " + (flip ? "lg:[&>*:first-child]:order-2" : "")}
            >
              <div className="relative overflow-hidden rounded-[32px]">
                <img src={images[i % images.length]} alt={o.title} className="h-[420px] w-full object-cover lg:h-[560px]" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] text-white backdrop-blur">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green" /> Active site
                </div>
                <div className="absolute bottom-6 left-6 right-6 flex items-center gap-2 text-white">
                  <MapPin className="h-4 w-4" />
                  <span className="text-sm">{o.location}</span>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-3">
                  <span className="font-display text-6xl tracking-tight text-muted-ink/30">0{i + 1}</span>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-blue">{o.type}</span>
                </div>
                <h3 className="mt-6 font-display text-[clamp(32px,4.4vw,56px)] leading-[1.02] tracking-[-0.03em]">
                  {o.title}
                </h3>
                <p className="mt-5 max-w-md text-[16px] leading-[1.65] text-muted-ink">
                  Senior civil engineer on site daily. Three-stage QC at every milestone. Weekly client report delivered with photos and signed checklists.
                </p>

                <div className="mt-10 flex items-center gap-8 border-t border-line pt-8">
                  <ProgressRing value={o.progress} />
                  <div className="flex-1 space-y-4">
                    <Meta icon={Hammer} k="Built-up area" v={o.area} />
                    <Meta icon={Calendar} k="Phase" v={o.progress > 60 ? "Finishing" : o.progress > 35 ? "Structure" : "Foundation"} />
                    <Meta icon={MapPin} k="Region" v="Tamil Nadu" />
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      <div className="mt-24 rounded-[32px] border border-line bg-paper-2/40 p-10 text-center lg:p-16">
        <p className="font-display text-[clamp(24px,2.8vw,36px)] leading-[1.15]">Want a guided walkthrough of an active site?</p>
        <Link to="/contact" className="mt-8 inline-flex h-14 items-center gap-2 rounded-full bg-ink pl-7 pr-2 text-[15px] font-medium text-white">
          Request a site visit
          <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-blue to-green text-white"><ArrowUpRight className="h-5 w-5" /></span>
        </Link>
      </div>
    </section>
  );
}

function Meta({ icon: Icon, k, v }: { icon: typeof Hammer; k: string; v: string }) {
  return (
    <div className="flex items-center justify-between border-b border-line/60 pb-3 last:border-none">
      <div className="flex items-center gap-2 text-[12px] uppercase tracking-[0.16em] text-muted-ink">
        <Icon className="h-3.5 w-3.5" /> {k}
      </div>
      <div className="font-display text-lg tracking-tight">{v}</div>
    </div>
  );
}
