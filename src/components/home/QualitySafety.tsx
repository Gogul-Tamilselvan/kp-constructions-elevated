import { Counter, FadeUp, BlueprintGrid, MaskedText } from "@/components/motion/primitives";
import { CheckCircle2, ShieldCheck, ClipboardCheck, Microscope } from "lucide-react";

export function QualitySafety() {
  return (
    <section className="section-y relative overflow-hidden">
      <BlueprintGrid className="opacity-60" />
      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <div className="text-[11px] uppercase tracking-[0.22em] text-muted-ink">/ Quality &amp; Safety</div>
          <h2 className="mt-5 font-display text-[clamp(36px,5vw,68px)] leading-[1] tracking-[-0.035em] text-balance">
            <MaskedText>Quality is not a department.</MaskedText>{" "}
            <MaskedText><em className="italic text-muted-ink">It's the work.</em></MaskedText>
          </h2>
        </div>

        <FadeUp className="mt-16 grid gap-6 md:grid-cols-2">
          {[
            { icon: ClipboardCheck, t: "Three-stage quality control", b: "Every pour, weld and finish inspected against IS-code checklists. Documented and signed at the source.", k: ["Pre-pour", "In-process", "Post-cure"] },
            { icon: ShieldCheck, t: "IS 45001-aligned EHS", b: "On-site safety officers, daily toolbox talks, monthly drills. Zero-tolerance for unsafe practice.", k: ["PPE", "Permit-to-work", "Audits"] },
            { icon: Microscope, t: "Third-party testing", b: "Concrete cubes, soil samples and steel coupons tested at NABL-accredited labs. Reports in your inbox.", k: ["Cubes", "Soil", "Steel"] },
            { icon: CheckCircle2, t: "Defect-liability handover", b: "Digital snag-lists, O&M manuals and 12-month defect support. Nothing is left to memory.", k: ["DLP 12 mo", "O&M docs", "Digital twin"] },
          ].map((c) => (
            <div key={c.t} className="relative overflow-hidden rounded-[24px] border border-line bg-paper p-8">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-soft text-blue">
                <c.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 font-display text-3xl tracking-tight">{c.t}</h3>
              <p className="mt-3 max-w-md text-[15px] leading-[1.6] text-muted-ink">{c.b}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {c.k.map((k) => <span key={k} className="rounded-full border border-line px-3 py-1 text-xs text-ink-2">{k}</span>)}
              </div>
            </div>
          ))}
        </FadeUp>

        {/* Stats band */}
        <div className="mt-20 grid gap-px overflow-hidden rounded-[24px] bg-line sm:grid-cols-2 lg:grid-cols-5">
          {[
            { v: 4, s: "+", l: "Years" },
            { v: 20, s: "+", l: "Projects" },
            { v: 14, s: "", l: "Industrial builds" },
            { v: 25, s: "+", l: "Clients" },
            { v: 1700, s: "K sqft", l: "Built" },
          ].map((s) => (
            <div key={s.l} className="flex flex-col items-start gap-2 bg-paper p-8">
              <div className="font-display text-[44px] leading-none tracking-tight">
                <Counter to={s.v} suffix={s.s} />
              </div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-muted-ink">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
