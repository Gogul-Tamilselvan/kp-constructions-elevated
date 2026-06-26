import { Stagger, StaggerItem, MaskedText } from "@/components/motion/primitives";
import { ShieldCheck, HardHat, Clock, Factory, Cpu, Lock, Sparkles } from "lucide-react";
import { reasons } from "@/lib/content";

const icons = [ShieldCheck, HardHat, Clock, Factory, Cpu, Lock, Sparkles];

export function WhyBento() {
  return (
    <section className="section-y bg-paper-2/60">
      <div className="container-x">
        <div className="flex items-end justify-between gap-8">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-muted-ink">/ Why KP</div>
            <h2 className="mt-5 max-w-2xl font-display text-[clamp(36px,4.6vw,64px)] leading-[1] tracking-[-0.035em] text-balance">
              <MaskedText>Seven reasons </MaskedText>
              <MaskedText><em className="italic">owners come back.</em></MaskedText>
            </h2>
          </div>
          <p className="hidden max-w-xs text-[15px] leading-[1.6] text-muted-ink lg:block">
            Every claim below is provable on a live site. Ask us — we'll walk you through one.
          </p>
        </div>

        <Stagger className="mt-16 grid auto-rows-[180px] grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {reasons.map((r, i) => {
            const Icon = icons[i] ?? ShieldCheck;
            const span =
              i === 0 ? "md:col-span-2 md:row-span-2 row-span-2 col-span-2"
              : i === 3 ? "md:col-span-2"
              : i === 4 ? "md:row-span-2"
              : "";
            const dark = i === 0;
            return (
              <StaggerItem key={r.title} className={span}>
                <div className={
                  "group relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] border p-6 transition-all duration-700 hover:-translate-y-1 " +
                  (dark
                    ? "border-ink bg-ink text-white"
                    : "border-line bg-paper hover:shadow-lift")
                }>
                  {dark && <div aria-hidden className="blueprint-bg pointer-events-none absolute inset-0 opacity-[0.08]" />}
                  <div className="relative flex items-center gap-3">
                    <div className={"grid h-10 w-10 place-items-center rounded-xl " + (dark ? "bg-white/10" : "bg-blue-soft text-blue")}>
                      <Icon className="h-5 w-5" />
                    </div>
                    {i === 0 && <span className="text-[11px] uppercase tracking-[0.18em] text-white/60">Promise</span>}
                  </div>
                  <div className="relative">
                    <h3 className={"font-display text-2xl tracking-tight " + (dark ? "text-white" : "text-ink") + (i === 0 ? " md:text-[44px] md:leading-[1.05]" : "")}>
                      {r.title}
                    </h3>
                    <p className={"mt-3 text-[14.5px] leading-[1.55] " + (dark ? "text-white/70" : "text-muted-ink")}>
                      {r.body}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
