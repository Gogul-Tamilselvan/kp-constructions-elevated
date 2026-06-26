import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { process } from "@/lib/content";
import { MaskedText } from "@/components/motion/primitives";

export function WorkProcess() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 30%"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" className="section-y bg-paper-2/60">
      <div className="container-x">
        <div className="max-w-2xl">
          <div className="text-[11px] uppercase tracking-[0.22em] text-muted-ink">/ Process</div>
          <h2 className="mt-5 font-display text-[clamp(36px,4.8vw,64px)] leading-[1] tracking-[-0.035em] text-balance">
            <MaskedText>Six steps. </MaskedText>
            <MaskedText><em className="italic">Zero surprises.</em></MaskedText>
          </h2>
        </div>

        <div ref={ref} className="relative mt-20">
          <div aria-hidden className="absolute left-0 right-0 top-[44px] hidden h-px bg-line lg:block" />
          <motion.div aria-hidden style={{ scaleX: lineScale }} className="absolute left-0 right-0 top-[44px] hidden h-px origin-left bg-gradient-to-r from-blue to-green lg:block" />

          <ol className="grid gap-10 lg:grid-cols-6 lg:gap-6">
            {process.map((p, i) => (
              <li key={p.step} className="relative">
                <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="relative z-10 grid h-[88px] w-[88px] place-items-center rounded-full border border-line bg-paper">
                  <span className="font-display text-2xl tracking-tight">{p.step}</span>
                </motion.div>
                <h3 className="mt-6 font-display text-xl tracking-tight">{p.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.55] text-muted-ink">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
