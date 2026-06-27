import { motion, useMotionValue, useSpring, useTransform, useScroll } from "motion/react";
import { useEffect } from "react";

/**
 * Global ambient background — fixed behind every page.
 * Cursor parallax on orbs, scroll parallax on grid + scanlines, plus drifting motion.
 */
export function AmbientBackground() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 40, damping: 20, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 40, damping: 20, mass: 0.6 });

  // Per-layer cursor offsets (pixels)
  const o1x = useTransform(sx, [-1, 1], [-40, 40]);
  const o1y = useTransform(sy, [-1, 1], [-30, 30]);
  const o2x = useTransform(sx, [-1, 1], [50, -50]);
  const o2y = useTransform(sy, [-1, 1], [35, -35]);
  const o3x = useTransform(sx, [-1, 1], [-25, 25]);
  const o3y = useTransform(sy, [-1, 1], [20, -20]);
  const gridX = useTransform(sx, [-1, 1], [-12, 12]);
  const gridY = useTransform(sy, [-1, 1], [-10, 10]);

  // Scroll parallax — moves grid + scanlines vertically as you scroll
  const { scrollY } = useScroll();
  const gridScroll = useTransform(scrollY, [0, 2000], [0, -180]);
  const scanScroll = useTransform(scrollY, [0, 2000], [0, 120]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base wash */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#f4f8fd_0%,#ffffff_45%,#fbfdf6_100%)]" />

      {/* Blueprint grid — scroll + cursor parallax, radial-masked */}
      <motion.div
        style={{ x: gridX, y: useTransform([gridY, gridScroll], ([a, b]: number[]) => a + b) }}
        className="absolute -inset-[10%] blueprint-bg opacity-[0.55] [mask-image:radial-gradient(ellipse_60%_55%_at_50%_40%,black_40%,transparent_85%)]"
      />

      {/* Diagonal hairlines — slow scroll drift */}
      <motion.div
        style={{ y: scanScroll }}
        className="absolute -inset-[10%] opacity-[0.05]"
      >
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, #111827 0 1px, transparent 1px 14px)",
          }}
        />
      </motion.div>

      {/* Drifting brand orbs — cursor-reactive */}
      <motion.div
        style={{ x: o1x, y: o1y }}
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-[10%] top-[8%] h-[520px] w-[520px] rounded-full blur-[140px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle at 35% 35%, rgba(35,135,219,0.34), transparent 65%)",
          }}
        />
      </motion.div>

      <motion.div
        style={{ x: o2x, y: o2y }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[-8%] top-[32%] h-[600px] w-[600px] rounded-full blur-[150px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle at 60% 40%, rgba(109,190,46,0.3), transparent 65%)",
          }}
        />
      </motion.div>

      <motion.div
        style={{ x: o3x, y: o3y }}
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[28%] bottom-[-10%] h-[560px] w-[560px] rounded-full blur-[160px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(35,135,219,0.22), rgba(109,190,46,0.18) 45%, transparent 70%)",
          }}
        />
      </motion.div>

      {/* Floating dot constellation */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.18]" aria-hidden>
        <defs>
          <pattern id="dots" width="44" height="44" patternUnits="userSpaceOnUse">
            <circle cx="1.2" cy="1.2" r="1.2" fill="#2387db" />
          </pattern>
          <mask id="dotsMask">
            <rect width="100%" height="100%" fill="url(#dots)" />
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="black"
          mask="url(#dotsMask)"
          style={{
            maskImage:
              "radial-gradient(ellipse 50% 40% at 80% 20%, black 30%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 50% 40% at 80% 20%, black 30%, transparent 75%)",
          }}
        />
      </svg>

      {/* SVG noise grain */}
      <div
        className="absolute inset-0 opacity-[0.05] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
        }}
      />

      {/* Vignettes for legibility */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white/60 to-transparent" />
    </div>
  );
}
