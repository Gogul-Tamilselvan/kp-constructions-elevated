import { motion } from "motion/react";
import { ongoing } from "@/lib/content";
import { Stagger, StaggerItem, MaskedText } from "@/components/motion/primitives";
import { MapPin } from "lucide-react";

export function OngoingProjects() {
  return (
    <section className="section-y bg-paper-2/60">
      <div className="container-x">
        <div className="flex items-end justify-between gap-8">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-muted-ink">/ On site now</div>
            <h2 className="mt-5 font-display text-[clamp(36px,4.8vw,64px)] leading-[1] tracking-[-0.035em] text-balance">
              <MaskedText>Currently under construction.</MaskedText>
            </h2>
          </div>
          <div className="hidden items-center gap-2 text-sm text-muted-ink md:flex">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green" /> Live data — updated weekly
          </div>
        </div>

        <Stagger className="mt-14 grid gap-5 md:grid-cols-3">
          {ongoing.map((o, i) => (
            <StaggerItem key={o.title + o.location}>
              <div className="relative h-full overflow-hidden rounded-[24px] border border-line bg-paper p-7">
                <div className="flex items-start justify-between">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-blue">{o.type}</span>
                  <span className="font-display text-5xl tracking-tight">0{i + 1}</span>
                </div>
                <h3 className="mt-8 font-display text-2xl leading-tight tracking-tight">{o.title}</h3>
                <div className="mt-3 flex items-center gap-2 text-sm text-muted-ink">
                  <MapPin className="h-4 w-4" /> {o.location} · {o.area}
                </div>

                <div className="mt-10">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[11px] uppercase tracking-[0.18em] text-muted-ink">Progress</span>
                    <span className="font-display text-2xl">{o.progress}<span className="text-base">%</span></span>
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line">
                    <motion.div
                      initial={{ width: 0 }} whileInView={{ width: o.progress + "%" }} viewport={{ once: true }}
                      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 + i * 0.1 }}
                      className="h-full rounded-full bg-gradient-to-r from-blue to-green"
                    />
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
