import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Check, ShieldCheck, HardHat, Clock, Factory, Cpu, Lock, Sparkles } from "lucide-react";
import { services, reasons, process } from "@/lib/content";
import { MaskedText, FadeUp } from "@/components/motion/primitives";

export const Route = createFileRoute("/strengths-services")({
  head: () => ({
    meta: [
      { title: "Strengths & Services — KP Constructions" },
      { name: "description", content: "Six construction disciplines — residential, commercial, industrial, steel-structure, infrastructure and turnkey — backed by seven proven operating strengths." },
      { property: "og:title", content: "Strengths & Services — KP Constructions" },
      { property: "og:description", content: "What we build and why owners trust us with it." },
    ],
    links: [{ rel: "canonical", href: "/strengths-services" }],
  }),
  component: StrengthsServicesPage,
});

const icons = [ShieldCheck, HardHat, Clock, Factory, Cpu, Lock, Sparkles];

function StrengthsServicesPage() {
  const [activeStrength, setActiveStrength] = useState(0);
  const [activeService, setActiveService] = useState(0);
  const active = services[activeService];

  return (
    <div className="">
      {/* Banner — split label / quote */}
      <section className="container-x pt-[110px] pb-16 lg:pt-[130px] lg:pb-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-muted-ink">/ Strengths &amp; Services</div>
            <h1 className="mt-6 font-display text-display-1 leading-[0.92] tracking-[-0.04em]">
              <MaskedText>Seven strengths.</MaskedText>
              <br />
              <MaskedText><em className="italic gradient-text">Six disciplines.</em></MaskedText>
            </h1>
          </div>
          <FadeUp delay={0.2} className="max-w-md text-[17px] leading-[1.65] text-muted-ink lg:justify-self-end">
            Everything KP delivers runs on the same operating model: senior-led sites, three-stage QC, weekly reporting. The disciplines change. The standard doesn't.
          </FadeUp>
        </div>
      </section>

      {/* STRENGTHS — sticky rail + scroll panel */}
      <section className="container-x py-14 lg:py-18">
        <div className="grid gap-12 lg:grid-cols-[360px_1fr] lg:gap-20">
          {/* sticky rail */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <div className="text-[11px] uppercase tracking-[0.22em] text-blue">/ Our strengths</div>
            <h2 className="mt-4 font-display text-display-3 leading-[1.05] tracking-[-0.025em]">
              Seven reasons<br />owners come back.
            </h2>
            <ul className="hidden lg:block mt-10 space-y-1">
              {reasons.map((r, i) => (
                <li key={r.title}>
                  <button
                    onMouseEnter={() => setActiveStrength(i)}
                    onClick={() => setActiveStrength(i)}
                    className={"flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[15px] transition-colors " + (activeStrength === i ? "bg-ink text-white" : "text-ink-2 hover:bg-paper-2")}
                  >
                    <span className={"font-mono text-xs " + (activeStrength === i ? "text-white/60" : "text-muted-ink")}>0{i + 1}</span>
                    {r.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* right panel */}
          <div className="grid gap-6">
            {reasons.map((r, i) => {
              const Icon = icons[i] ?? ShieldCheck;
              const isActive = activeStrength === i;
              return (
                <motion.div
                  key={r.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7 }}
                  onViewportEnter={() => setActiveStrength(i)}
                  className={"relative overflow-hidden rounded-[24px] border p-6 transition-all duration-500 lg:p-8 " + (isActive ? "border-ink bg-paper shadow-sm" : "border-line bg-paper-2/40")}
                >
                  <div className="flex items-start justify-between gap-6">
                    <div className="grid h-12 w-12 place-items-center rounded-[14px] bg-blue-soft text-blue">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-display text-4xl tracking-tight text-muted-ink/30">0{i + 1}</span>
                  </div>
                  <h3 className="mt-5 font-display text-display-4 leading-[1.05] tracking-[-0.025em]">{r.title}</h3>
                  <p className="mt-3 max-w-xl text-[15px] leading-[1.65] text-muted-ink">{r.body}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICES — left numbered list + right large showcase */}
      <section className="border-t border-line bg-ink text-white">
        <div className="container-x py-16 lg:py-14">
          <div className="text-[11px] uppercase tracking-[0.22em] text-white/50">/ Services</div>
          <h2 className="mt-6 max-w-3xl font-display text-display-2 leading-[1] tracking-[-0.035em]">
            <MaskedText>Six disciplines.</MaskedText>{" "}
            <MaskedText><em className="italic gradient-text">One standard of work.</em></MaskedText>
          </h2>

          <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {services.map((s, i) => (
                <li key={s.slug}>
                  <button
                    onMouseEnter={() => setActiveService(i)}
                    onFocus={() => setActiveService(i)}
                    onClick={() => setActiveService(i)}
                    className={"group flex w-full items-center justify-between gap-6 py-6 text-left transition-colors " + (activeService === i ? "text-white" : "text-white/55 hover:text-white")}
                  >
                    <span className="flex items-center gap-5">
                      <span className="font-mono text-xs text-white/40">0{i + 1}</span>
                      <span className="font-display text-2xl tracking-tight md:text-3xl">{s.title}</span>
                    </span>
                    <ArrowUpRight className={"h-5 w-5 transition-transform " + (activeService === i ? "rotate-0 opacity-100" : "rotate-45 opacity-40")} />
                  </button>
                  <AnimatePresence>
                    {activeService === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden lg:hidden"
                      >
                        <div className="pb-6">
                          <div className="relative h-[320px] w-full overflow-hidden rounded-[24px]">
                            <img src={s.image} alt={s.title} className="h-full w-full object-cover" />
                            <div className="absolute inset-0 bg-ink/50" />
                            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                              <p className="text-[15px] leading-[1.6] text-white/90">{s.short}</p>
                              <ul className="mt-5 flex flex-wrap justify-center gap-2">
                                {s.benefits.map((b) => (
                                  <li key={b} className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs text-white/90 backdrop-blur">
                                    <Check className="h-3.5 w-3.5 text-green" /> {b}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ul>

            <div className="hidden lg:block relative">
              <motion.div
                key={active.slug}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-[400px] lg:h-[520px] xl:h-[560px] w-full overflow-hidden rounded-[28px]"
              >
                <img src={active.image} alt={active.title} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8 lg:p-10">
                  <h3 className="font-display text-3xl leading-tight lg:text-4xl">{active.title}</h3>
                  <p className="mt-3 max-w-lg text-[15px] leading-[1.6] text-white/75">{active.short}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {active.benefits.map((b) => (
                      <li key={b} className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-xs text-white/85 backdrop-blur">
                        <Check className="h-3.5 w-3.5 text-green" /> {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Process strip — numbered chevron */}
      <section className="container-x py-16 lg:py-14">
        <div className="flex items-end justify-between gap-6">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-muted-ink">/ How we work</div>
            <h2 className="mt-5 font-display text-display-2 leading-[1] tracking-[-0.03em]">
              Six steps.<br /><em className="italic gradient-text">Zero surprises.</em>
            </h2>
          </div>
        </div>
        <ol className="mt-16 grid gap-px overflow-hidden rounded-[24px] bg-line lg:grid-cols-6">
          {process.map((p) => (
            <li key={p.step} className="bg-paper p-7">
              <div className="font-mono text-xs text-blue">{p.step}</div>
              <h3 className="mt-4 font-display text-2xl tracking-tight">{p.title}</h3>
              <p className="mt-3 text-[14px] leading-[1.55] text-muted-ink">{p.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-line pt-10 md:flex-row md:items-center">
          <p className="max-w-md font-display text-2xl leading-tight">Have a brief? Share scope, site and timeline — we reply within one business day.</p>
          <Link to="/contact" className="group inline-flex h-14 items-center gap-2 rounded-full bg-ink pl-7 pr-2 text-[15px] font-medium text-white">
            Send a brief
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-blue to-green text-white transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight className="h-5 w-5" /></span>
          </Link>
        </div>
      </section>
    </div>
  );
}
