import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { Sparkles, ZapOff } from "lucide-react";

/**
 * Global ambient layer.
 * - Per-route presets (blueprint / constellation / gradient-wash / mono).
 * - Cursor + scroll parallax via a single throttled rAF loop (~30fps cap).
 * - Pauses when the tab is hidden or the layer is scrolled offscreen.
 * - Respects prefers-reduced-motion and a user-toggleable "Reduce motion".
 * - IntersectionObserver-driven section reveals add subtle depth as you scroll.
 */

type Preset = "blueprint" | "constellation" | "wash" | "mono";

const PRESETS: Record<string, Preset> = {
  "/": "blueprint",
  "/about": "wash",
  "/strengths-services": "mono",
  "/projects": "blueprint",
  "/projects/ongoing": "blueprint",
  "/projects/completed": "constellation",
  "/gallery": "constellation",
  "/contact": "wash",
};

const STORAGE_KEY = "kp-reduce-motion";

function usePreset(): Preset {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return PRESETS[path] ?? "blueprint";
}

function useReduceMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const sys = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    const isMobile = window.innerWidth < 768;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    // Auto-reduce on mobile/touch for performance
    setReduced(stored ? stored === "1" : sys || (isTouchDevice && isMobile));
  }, []);
  const toggle = () => {
    setReduced((r) => {
      const next = !r;
      window.localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
      return next;
    });
  };
  return [reduced, toggle] as const;
}

export function AmbientBackground() {
  const preset = usePreset();
  const [reduced, toggleReduced] = useReduceMotion();

  const rootRef = useRef<HTMLDivElement>(null);
  const orb1 = useRef<HTMLDivElement>(null);
  const orb2 = useRef<HTMLDivElement>(null);
  const orb3 = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const scanRef = useRef<HTMLDivElement>(null);

  // single rAF loop, ~30fps, paused when offscreen / hidden / reduced
  useEffect(() => {
    if (reduced) {
      // reset transforms
      [orb1, orb2, orb3, gridRef, scanRef].forEach((r) => {
        if (r.current) r.current.style.transform = "";
      });
      return;
    }

    let mx = 0, my = 0;        // target -1..1
    let cx = 0, cy = 0;        // smoothed
    let scrollY = window.scrollY;
    let running = true;
    let visible = true;
    let rafId = 0;
    let last = 0;
    const FRAME = 1000 / 30;

    const onMove = (e: MouseEvent) => {
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onScroll = () => { scrollY = window.scrollY; };
    const onVis = () => { running = document.visibilityState === "visible" && visible; if (running) loop(performance.now()); };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      running = visible && document.visibilityState === "visible";
      if (running) loop(performance.now());
    }, { threshold: 0 });
    if (rootRef.current) io.observe(rootRef.current);

    const loop = (t: number) => {
      if (!running) return;
      if (t - last >= FRAME) {
        last = t;
        cx += (mx - cx) * 0.06;
        cy += (my - cy) * 0.06;

        if (orb1.current) orb1.current.style.transform = `translate3d(${cx * -40}px, ${cy * -30}px, 0)`;
        if (orb2.current) orb2.current.style.transform = `translate3d(${cx * 50}px, ${cy * 35}px, 0)`;
        if (orb3.current) orb3.current.style.transform = `translate3d(${cx * -25}px, ${cy * 20}px, 0)`;
        if (gridRef.current) gridRef.current.style.transform = `translate3d(${cx * -12}px, ${cy * -10 + Math.max(-180, scrollY * -0.09)}px, 0)`;
        if (scanRef.current) scanRef.current.style.transform = `translate3d(0, ${Math.min(120, scrollY * 0.06)}px, 0)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    rafId = requestAnimationFrame(loop);

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVis);
      io.disconnect();
    };
  }, [reduced]);

  // IntersectionObserver-driven section reveal — adds .ambient-in to sections in view
  useEffect(() => {
    const sections = document.querySelectorAll("section");
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          (e.target as HTMLElement).style.setProperty(
            "--ambient-depth",
            e.isIntersecting ? "1" : "0"
          );
        }
      },
      { threshold: 0.15 }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [preset]);

  const isMono = preset === "mono";

  return (
    <>
      <div
        ref={rootRef}
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        {/* Base wash — varies per preset */}
        <div
          className="absolute inset-0"
          style={{
            background:
              preset === "wash"
                ? "radial-gradient(ellipse at 20% 0%, #eaf3fc 0%, #ffffff 50%, #f3faea 100%)"
                : preset === "constellation"
                ? "radial-gradient(ellipse at 50% 100%, #f1f6fb 0%, #ffffff 55%, #fbfdf6 100%)"
                : preset === "mono"
                ? "radial-gradient(ellipse at 50% 0%, #f6f7f9 0%, #ffffff 60%)"
                : "radial-gradient(ellipse at top, #f4f8fd 0%, #ffffff 45%, #fbfdf6 100%)",
          }}
        />

        {/* Blueprint grid */}
        {(preset === "blueprint" || preset === "mono") && (
          <div
            ref={gridRef}
            className="absolute -inset-[10%] blueprint-bg [mask-image:radial-gradient(ellipse_60%_55%_at_50%_40%,black_40%,transparent_85%)] will-change-transform"
            style={{ opacity: isMono ? 0.32 : 0.5 }}
          />
        )}

        {/* Diagonal hairlines */}
        {preset !== "wash" && (
          <div
            ref={scanRef}
            className="absolute -inset-[10%] opacity-[0.05] will-change-transform"
            style={{
              backgroundImage:
                "repeating-linear-gradient(135deg, #111827 0 1px, transparent 1px 14px)",
            }}
          />
        )}

        {/* Orbs — colors per preset */}
        {!isMono && (
          <>
            <div
              ref={orb1}
              className="absolute -left-[10%] top-[8%] h-[520px] w-[520px] rounded-full blur-[140px] will-change-transform"
              style={{
                background:
                  "radial-gradient(circle at 35% 35%, rgba(35,135,219,0.34), transparent 65%)",
                animation: reduced ? undefined : "ambient-breathe 18s ease-in-out infinite",
              }}
            />
            <div
              ref={orb2}
              className="absolute right-[-8%] top-[32%] h-[600px] w-[600px] rounded-full blur-[150px] will-change-transform"
              style={{
                background:
                  preset === "wash"
                    ? "radial-gradient(circle at 60% 40%, rgba(109,190,46,0.34), transparent 65%)"
                    : "radial-gradient(circle at 60% 40%, rgba(109,190,46,0.3), transparent 65%)",
                animation: reduced ? undefined : "ambient-breathe 22s ease-in-out infinite",
              }}
            />
            <div
              ref={orb3}
              className="absolute left-[28%] bottom-[-10%] h-[560px] w-[560px] rounded-full blur-[160px] will-change-transform"
              style={{
                background:
                  "radial-gradient(circle at 50% 50%, rgba(35,135,219,0.22), rgba(109,190,46,0.18) 45%, transparent 70%)",
                animation: reduced ? undefined : "ambient-breathe 26s ease-in-out infinite",
              }}
            />
          </>
        )}

        {/* Constellation dots — only on constellation preset */}
        {preset === "constellation" && (
          <svg className="absolute inset-0 h-full w-full opacity-[0.22]" aria-hidden>
            <defs>
              <pattern id="kp-dots" width="44" height="44" patternUnits="userSpaceOnUse">
                <circle cx="1.4" cy="1.4" r="1.4" fill="#2387db" />
              </pattern>
            </defs>
            <rect
              width="100%"
              height="100%"
              fill="url(#kp-dots)"
              style={{
                maskImage:
                  "radial-gradient(ellipse 60% 55% at 70% 30%, black 35%, transparent 80%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 60% 55% at 70% 30%, black 35%, transparent 80%)",
              }}
            />
          </svg>
        )}

        {/* Noise grain */}
        <div
          className="absolute inset-0 opacity-[0.05] mix-blend-multiply"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
          }}
        />

        {/* Vignettes */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white/60 to-transparent" />

        <style>{`@keyframes ambient-breathe { 0%,100% { filter: blur(0); } 50% { filter: blur(6px); } }`}</style>
      </div>

      {/* Reduce-motion toggle */}
      <button
        type="button"
        onClick={toggleReduced}
        aria-pressed={reduced}
        title={reduced ? "Motion is reduced — click to enable" : "Reduce motion"}
        className="fixed bottom-5 right-5 z-40 grid h-11 w-11 place-items-center rounded-full border border-line bg-white/85 text-ink shadow-sm backdrop-blur transition hover:bg-white"
      >
        {reduced ? <ZapOff className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
        <span className="sr-only">Toggle reduced motion</span>
      </button>
    </>
  );
}
