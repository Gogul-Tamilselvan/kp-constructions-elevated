import { motion, useInView, useMotionValue, useSpring, useTransform, useScroll } from "motion/react";
import { useEffect, useRef, type ReactNode, type ComponentProps } from "react";

type MotionDivProps = ComponentProps<typeof motion.div>;

export function FadeUp({ children, delay = 0, y = 24, className, ...rest }: { children: ReactNode; delay?: number; y?: number } & MotionDivProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({ children, className, gap = 0.08 }: { children: ReactNode; className?: string; gap?: number }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={{ show: { transition: { staggerChildren: gap } } }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className, y = 28 }: { children: ReactNode; className?: string; y?: number }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y, filter: "blur(6px)" },
        show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function MaskedText({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={"inline-block overflow-hidden align-bottom " + (className ?? "")}>
      <motion.span
        initial={{ y: "100%" }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="inline-block"
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Counter({ to, suffix = "", duration = 2 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const start = performance.now();
    const from = 0;
    const node = ref.current;
    let frame = 0;
    const tick = (t: number) => {
      const p = Math.min((t - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const v = Math.round(from + (to - from) * eased);
      node.textContent = v.toLocaleString() + suffix;
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, to, suffix, duration]);
  return <span ref={ref}>0{suffix}</span>;
}

export function MagneticButton({ children, className, strength = 0.25, ...rest }: { children: ReactNode; className?: string; strength?: number } & ComponentProps<typeof motion.button>) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 18, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 18, mass: 0.4 });
  return (
    <motion.button
      ref={ref}
      style={{ x, y }}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      className={className}
      {...rest}
    >
      {children}
    </motion.button>
  );
}

export function ParallaxY({ children, range = 80, className }: { children: ReactNode; range?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [range, -range]);
  return <motion.div ref={ref} style={{ y }} className={className}>{children}</motion.div>;
}

export function BlueprintGrid({ className = "" }: { className?: string }) {
  return <div aria-hidden className={"pointer-events-none absolute inset-0 blueprint-bg [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] " + className} />;
}

export function GradientGlow({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={"pointer-events-none absolute " + className}>
      <div className="absolute inset-0 rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(circle at 30% 30%, rgba(35,135,219,0.6), transparent 60%), radial-gradient(circle at 70% 70%, rgba(109,190,46,0.5), transparent 60%)" }} />
    </div>
  );
}
