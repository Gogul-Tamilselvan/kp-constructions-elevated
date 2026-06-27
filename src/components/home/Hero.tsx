import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowUpRight, Phone, Play } from "lucide-react";
import { Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero-construction.jpg";
import { MaskedText, FadeUp, MagneticButton, BlueprintGrid } from "@/components/motion/primitives";
import { useEffect } from "react";

export function Hero() {
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const rx = useTransform(my, [-1, 1], [4, -4]);
  const ry = useTransform(mx, [-1, 1], [-6, 6]);
  const tx = useTransform(mx, [-1, 1], [-16, 16]);
  const ty = useTransform(my, [-1, 1], [-12, 12]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <section className="relative isolate overflow-hidden pt-[120px] lg:pt-[140px]">
      <BlueprintGrid className="opacity-[0.55]" />
      {/* Drawn construction lines */}
      <svg aria-hidden className="pointer-events-none absolute inset-0 -z-10 h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <motion.path d="M0 720 L520 720 L640 580 L900 580 L1020 460 L1440 460" stroke="rgba(35,135,219,0.18)" strokeWidth="1" fill="none" pathLength={1} strokeDasharray={1} initial={{ strokeDashoffset: 1 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: 2.5, ease: "easeInOut" }} />
        <motion.path d="M120 0 L120 320 M280 0 L280 220 M1320 0 L1320 380" stroke="rgba(109,190,46,0.18)" strokeWidth="1" fill="none" pathLength={1} strokeDasharray={1} initial={{ strokeDashoffset: 1 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: 2.5, ease: "easeInOut", delay: 0.3 }} />
      </svg>
      <div className="absolute right-[-10%] top-[20%] -z-10 h-[600px] w-[600px] rounded-full opacity-50 blur-[120px]"
        style={{ background: "radial-gradient(circle at 30% 30%, rgba(35,135,219,0.35), transparent 60%), radial-gradient(circle at 70% 70%, rgba(109,190,46,0.25), transparent 60%)" }} />

      <div className="container-x relative grid items-center gap-12 pb-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-32">
        {/* LEFT */}
        <div className="relative">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-paper/60 py-1.5 pl-1.5 pr-4 text-[12px] font-medium uppercase tracking-[0.16em] text-ink-2 backdrop-blur">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-blue to-green text-[10px] text-white">04</span>
            Years building India
          </motion.div>

          <h1 className="mt-7 font-display text-[clamp(48px,7.5vw,108px)] leading-[0.95] tracking-[-0.04em]">
            <MaskedText>Building tomorrow's</MaskedText>
            <br />
            <MaskedText>infrastructure,</MaskedText>{" "}
            <MaskedText><em className="font-display italic gradient-text">today.</em></MaskedText>
          </h1>

          <FadeUp delay={0.4} className="mt-7 max-w-[520px] text-[17px] leading-[1.65] text-muted-ink">
            From 5-acre industrial campuses to multi-specialty hospitals, KP Constructions delivers engineering-grade buildings with discipline, safety and pride — across South India.
          </FadeUp>

          <FadeUp delay={0.55} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#contact" className="group inline-flex h-14 items-center gap-2 rounded-full bg-ink pl-7 pr-2 text-[15px] font-medium text-white transition-colors hover:bg-ink-2">
              Start a project
              <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-blue to-green text-white transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </a>
            <MagneticButton className="inline-flex h-14 items-center gap-3 rounded-full border border-line bg-paper/70 px-6 text-[15px] font-medium backdrop-blur">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-white"><Play className="h-3.5 w-3.5 fill-white" /></span>
              Watch our story
            </MagneticButton>
          </FadeUp>

          <FadeUp delay={0.7} className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-7">
            {[
              { v: "20+", l: "Major builds" },
              { v: "1.7M", l: "Sqft delivered" },
              { v: "98%", l: "Repeat clients" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-3xl tracking-tight">{s.v}</div>
                <div className="mt-1 text-[12px] uppercase tracking-[0.14em] text-muted-ink">{s.l}</div>
              </div>
            ))}
          </FadeUp>
        </div>

        {/* RIGHT */}
        <div className="relative">
          <motion.div style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }} className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 1.05, filter: "blur(20px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/5] overflow-hidden rounded-[32px] shadow-lift"
            >
              <img src={heroImg} alt="KP Constructions site team reviewing structural progress at sunset" className="h-full w-full object-cover" width={1600} height={1920} />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
            </motion.div>

            {/* Floating glass consultation card */}
            <motion.div
              style={{ x: tx, y: ty }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -left-6 bottom-10 w-[290px] rounded-3xl border border-white/40 bg-white/80 p-5 shadow-lift backdrop-blur-xl md:-left-12"
            >
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-blue to-green text-white"><Phone className="h-5 w-5" /></div>
                <div>
                  <div className="text-[12px] uppercase tracking-[0.14em] text-muted-ink">Free consultation</div>
                  <div className="font-display text-xl leading-tight">Talk to an engineer</div>
                </div>
              </div>
              <a href="#contact" className="mt-4 inline-flex w-full items-center justify-between rounded-full bg-ink px-4 py-2.5 text-sm text-white">
                Book a 30-min call <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>

            {/* Floating stat card */}
            <motion.div
              style={{ x: useTransform(mx, [-1, 1], [12, -12]), y: useTransform(my, [-1, 1], [8, -8]) }}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.9 }}
              className="absolute -right-3 top-10 w-[180px] rounded-2xl border border-line bg-paper p-4 shadow-lift md:-right-8"
            >
              <div className="text-[11px] uppercase tracking-[0.14em] text-muted-ink">Current sites</div>
              <div className="mt-2 font-display text-4xl">07</div>
              <div className="mt-3 flex items-center gap-1">
                {[...Array(7)].map((_, i) => (
                  <span key={i} className="h-1.5 flex-1 rounded-full" style={{ background: i < 5 ? "linear-gradient(90deg,#2387DB,#6DBE2E)" : "#e5e7eb" }} />
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
