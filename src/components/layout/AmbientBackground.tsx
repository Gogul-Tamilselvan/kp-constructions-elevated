import { motion } from "motion/react";

/**
 * Global ambient background — sits fixed behind every page.
 * Layers: soft tinted base, blueprint grid (masked), drifting gradient orbs,
 * faint diagonal scan lines, and SVG noise.
 */
export function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base wash */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#f4f8fd_0%,#ffffff_45%,#fbfdf6_100%)]" />

      {/* Blueprint grid, radial-masked so edges fade */}
      <div className="absolute inset-0 blueprint-bg opacity-[0.55] [mask-image:radial-gradient(ellipse_60%_55%_at_50%_40%,black_40%,transparent_85%)]" />

      {/* Diagonal hairlines */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, #111827 0 1px, transparent 1px 14px)",
        }}
      />

      {/* Drifting brand orbs */}
      <motion.div
        initial={{ x: -60, y: -40 }}
        animate={{ x: [-60, 40, -60], y: [-40, 30, -40] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-[10%] top-[8%] h-[520px] w-[520px] rounded-full blur-[140px]"
        style={{
          background:
            "radial-gradient(circle at 35% 35%, rgba(35,135,219,0.32), transparent 65%)",
        }}
      />
      <motion.div
        initial={{ x: 40, y: 20 }}
        animate={{ x: [40, -50, 40], y: [20, -30, 20] }}
        transition={{ duration: 34, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[-8%] top-[35%] h-[600px] w-[600px] rounded-full blur-[150px]"
        style={{
          background:
            "radial-gradient(circle at 60% 40%, rgba(109,190,46,0.28), transparent 65%)",
        }}
      />
      <motion.div
        initial={{ x: 0, y: 0 }}
        animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
        transition={{ duration: 40, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[30%] bottom-[-10%] h-[560px] w-[560px] rounded-full blur-[160px]"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(35,135,219,0.22), rgba(109,190,46,0.18) 45%, transparent 70%)",
        }}
      />

      {/* SVG noise grain */}
      <div
        className="absolute inset-0 opacity-[0.05] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
        }}
      />

      {/* Top + bottom vignettes for content legibility */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/80 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white/70 to-transparent" />
    </div>
  );
}
