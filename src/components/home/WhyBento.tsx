import { Stagger, StaggerItem, MaskedText } from "@/components/motion/primitives";
import { ShieldCheck, HardHat, Clock, Factory, Cpu, Lock, Sparkles } from "lucide-react";
import { reasons } from "@/lib/content";
import qaImage from "@/assets/images/quality-assurance.png";

const icons = [ShieldCheck, HardHat, Clock, Factory, Cpu, Lock, Sparkles];

export function WhyBento() {
  return (
    <section className="min-h-[100svh] flex flex-col justify-center py-16 md:py-24 bg-paper-2/60">
      <div className="container-x flex-1 flex flex-col">
        <div className="flex items-end justify-between gap-8">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-muted-ink">/ Why KP</div>
            <h2 className="mt-5 max-w-2xl font-display text-display-2 leading-[1] tracking-[-0.035em] text-balance">
              <MaskedText>Seven reasons </MaskedText>
              <MaskedText><em className="italic gradient-text">owners come back.</em></MaskedText>
            </h2>
          </div>
          <p className="hidden max-w-xs text-[15px] leading-[1.6] text-muted-ink lg:block">
            Every claim below is provable on a live site. Ask us — we'll walk you through one.
          </p>
        </div>

        <Stagger className="mt-10 md:mt-12 flex-1 grid grid-cols-2 grid-rows-6 md:grid-cols-12 md:grid-rows-3 gap-3 md:gap-5 min-h-[700px] md:min-h-0">
          {reasons.map((r, i) => {
            const Icon = icons[i] ?? ShieldCheck;
            const span = [
              "md:col-span-6 md:row-span-2 col-span-2 row-span-2", // 0
              "md:col-span-3 col-span-1", // 1
              "md:col-span-3 col-span-1", // 2
              "md:col-span-6 col-span-2", // 3
              "md:col-span-4 col-span-1", // 4
              "md:col-span-4 col-span-1", // 5
              "md:col-span-4 col-span-2"  // 6
            ][i];
            const dark = i === 0;
            return (
              <StaggerItem key={r.title} className={span}>
                <div className={
                  "group relative flex h-full flex-col justify-between gap-2 overflow-hidden rounded-[24px] border p-4 md:p-5 transition-all duration-500 hover:-translate-y-1.5 " +
                  (dark
                    ? "border-ink bg-ink text-white"
                    : "border-white/80 bg-gradient-to-br from-white via-white to-white/60 shadow-sm backdrop-blur-md hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] hover:border-blue/20 hover:ring-1 hover:ring-blue/10")
                }>
                  {dark ? (
                    <div className="absolute inset-0 z-0">
                      <img 
                        src={qaImage}
                        alt="Quality Assurance" 
                        className="h-full w-full object-cover opacity-90 transition-transform duration-1000 group-hover:scale-105" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                      <div aria-hidden className="blueprint-bg pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay" />
                    </div>
                  ) : null}
                  <div className="relative z-10 flex items-center gap-3">
                    <div className={"grid h-9 w-9 place-items-center rounded-[12px] transition-transform duration-500 group-hover:scale-110 " + (dark ? "bg-white/10" : "bg-gradient-to-br from-blue/10 to-blue/5 text-blue ring-1 ring-blue/20 shadow-inner")}>
                      <Icon className="h-4 w-4" />
                    </div>
                    {i === 0 && <span className="text-[10px] uppercase tracking-[0.18em] text-white/60">Promise</span>}
                  </div>
                  <div className="relative z-10">
                    <h3 className={"font-display text-xl tracking-tight transition-colors duration-500 " + (dark ? "text-white drop-shadow-md" : "text-ink group-hover:text-blue") + (i === 0 ? " text-[28px] md:text-[40px] leading-[1.05]" : "")}>
                      {r.title}
                    </h3>
                    <p className={"mt-1 md:mt-2 text-[13px] leading-snug transition-colors duration-500 " + (dark ? "text-white/80" : "text-muted-ink group-hover:text-ink/80") + (i !== 0 ? " line-clamp-2" : "")}>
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
