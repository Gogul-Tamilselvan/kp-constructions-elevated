import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/content";
import { MaskedText } from "@/components/motion/primitives";

export function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  const next = () => setI((v) => (v + 1) % testimonials.length);
  const prev = () => setI((v) => (v - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="section-y">
      <div className="container-x">
        <div className="flex items-end justify-between gap-6">
          <h2 className="font-display text-display-2 leading-[1] tracking-[-0.035em] text-balance max-w-2xl">
            <MaskedText>What our clients </MaskedText>
            <MaskedText><em className="italic gradient-text">actually say.</em></MaskedText>
          </h2>
          <div className="flex items-center gap-2">
            <button onClick={prev} aria-label="Previous" className="grid h-12 w-12 place-items-center rounded-full border border-line transition-colors hover:border-ink"><ArrowLeft className="h-4 w-4" /></button>
            <button onClick={next} aria-label="Next" className="grid h-12 w-12 place-items-center rounded-full border border-ink bg-ink text-white"><ArrowRight className="h-4 w-4" /></button>
          </div>
        </div>

        <div className="relative mt-12 overflow-hidden rounded-[32px] border border-line bg-white shadow-sm lg:rounded-[40px]">
          {/* Ambient Glows */}
          <div className="absolute -left-32 -top-32 h-[400px] w-[400px] rounded-full bg-blue/10 blur-[100px] transition-all duration-1000" />
          <div className="absolute -bottom-32 -right-32 h-[400px] w-[400px] rounded-full bg-green/10 blur-[100px] transition-all duration-1000" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 grid gap-8 px-6 py-10 md:grid-cols-[64px_1fr] md:p-12 lg:p-16"
            >
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-paper-2 shadow-sm ring-1 ring-ink/5">
                <Quote className="h-6 w-6 text-blue" />
              </div>
              <div className="flex flex-col justify-between">
                <p className="font-display text-xl leading-[1.4] tracking-[-0.01em] text-ink md:text-2xl">
                  "{t.quote}"
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-blue to-green text-sm font-medium text-white shadow-soft">
                    {t.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                  </div>
                  <div>
                    <div className="text-[15px] font-medium text-ink">{t.name}</div>
                    <div className="text-[13px] text-muted-ink">{t.role}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
