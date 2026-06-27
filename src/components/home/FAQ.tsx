import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus } from "lucide-react";
import { faqs } from "@/lib/content";
import { MaskedText } from "@/components/motion/primitives";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="section-y bg-paper-2/60">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <div className="text-[11px] uppercase tracking-[0.22em] text-muted-ink">/ FAQ</div>
          <h2 className="mt-5 font-display text-[clamp(36px,4.6vw,60px)] leading-[1] tracking-[-0.035em]">
            <MaskedText>Questions, </MaskedText>
            <MaskedText><em className="italic gradient-text">answered.</em></MaskedText>
          </h2>
          <p className="mt-6 max-w-sm text-[15px] leading-[1.6] text-muted-ink">
            Don't see what you need? Send a message — a senior engineer responds within one business day.
          </p>
        </div>

        <div>
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-line">
                <button onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between gap-8 py-7 text-left">
                  <span className="font-display text-xl leading-tight tracking-tight md:text-2xl">{f.q}</span>
                  <span className={"grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all " + (isOpen ? "rotate-45 border-ink bg-ink text-white" : "border-line")}>
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden">
                      <p className="max-w-2xl pb-7 text-[15.5px] leading-[1.7] text-muted-ink">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
