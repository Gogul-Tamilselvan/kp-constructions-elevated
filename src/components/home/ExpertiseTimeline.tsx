import { motion } from "motion/react";
import expertiseImg from "@/assets/expertise.jpg";
import { Stagger, StaggerItem, MaskedText } from "@/components/motion/primitives";

const steps = [
  { n: "I", t: "Planning", d: "Site survey, feasibility, regulatory roadmap." },
  { n: "II", t: "Design", d: "Architectural, structural and MEP coordination." },
  { n: "III", t: "Execution", d: "Senior-led site teams, daily logs, weekly client review." },
  { n: "IV", t: "Quality", d: "Three-stage QC. Documented. Signed." },
  { n: "V", t: "Delivery", d: "Digital handover, O&M manuals, defect-liability support." },
];

export function ExpertiseTimeline() {
  return (
    <section className="section-y">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <div className="text-[11px] uppercase tracking-[0.22em] text-muted-ink">/ Our expertise</div>
          <h2 className="mt-5 font-display text-[clamp(36px,4.8vw,64px)] leading-[1] tracking-[-0.035em] text-balance">
            <MaskedText>From the first sketch</MaskedText>
            <br />
            <MaskedText><em className="italic gradient-text">to the final inspection.</em></MaskedText>
          </h2>
          <div className="mt-8 overflow-hidden rounded-[32px]">
            <img src={expertiseImg} alt="Engineer reviewing structural blueprint" loading="lazy" className="h-[420px] w-full object-cover" width={1400} height={1000} />
          </div>
        </div>

        <Stagger className="relative" gap={0.12}>
          <div aria-hidden className="absolute left-[26px] top-2 h-[calc(100%-40px)] w-px bg-gradient-to-b from-blue via-green to-transparent" />
          {steps.map((s, i) => (
            <StaggerItem key={s.t} className="relative grid grid-cols-[56px_1fr] gap-5 pb-10">
              <div className="relative">
                <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="grid h-[52px] w-[52px] place-items-center rounded-2xl border border-line bg-paper font-display text-lg shadow-soft">
                  {s.n}
                </motion.div>
              </div>
              <div className="pt-1">
                <h3 className="font-display text-3xl tracking-tight">{s.t}</h3>
                <p className="mt-2 max-w-md text-[15px] leading-[1.6] text-muted-ink">{s.d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
