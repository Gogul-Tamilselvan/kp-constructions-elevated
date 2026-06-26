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
          <h2 className="font-display text-[clamp(36px,4.8vw,64px)] leading-[1] tracking-[-0.035em] text-balance max-w-2xl">
            <MaskedText>What our clients </MaskedText>
            <MaskedText><em className="italic">actually say.</em></MaskedText>
          </h2>
          <div className="flex items-center gap-2">
            <button onClick={prev} aria-label="Previous" className="grid h-12 w-12 place-items-center rounded-full border border-line transition-colors hover:border-ink"><ArrowLeft className="h-4 w-4" /></button>
            <button onClick={next} aria-label="Next" className="grid h-12 w-12 place-items-center rounded-full border border-ink bg-ink text-white"><ArrowRight className="h-4 w-4" /></button>
          </div>
        </div>

        <div className="relative mt-14 overflow-hidden rounded-[32px] border border-line bg-paper-2/50">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-10 p-10 md:grid-cols-[64px_1fr] md:p-16"
            >
              <Quote className="h-12 w-12 text-blue" />
              <div>
                <p className="font-display text-[clamp(24px,2.6vw,38px)] leading-[1.25] tracking-[-0.02em] text-ink text-balance">
                  "{t.quote}"
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-ink text-sm font-medium text-white">
                    {t.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                  </div>
                  <div>
                    <div className="font-medium">{t.name}</div>
                    <div className="text-sm text-muted-ink">{t.role}</div>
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
