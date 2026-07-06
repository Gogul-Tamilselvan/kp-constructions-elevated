"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Layers } from "lucide-react";

const START_FRAME = 2;
const END_FRAME = 200;
const TOTAL_FRAMES = END_FRAME - START_FRAME + 1;

export function ScrollShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);

  // Cached layout metrics to prevent layout thrashing (forced reflow) during scroll
  const sectionTopRef = useRef(0);
  const scrollableHeightRef = useRef(1);

  const [loaded, setLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);

  // High-performance canvas frame rendering
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const img = framesRef.current[index];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const cw = window.innerWidth;
    const ch = window.innerHeight;
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = cw / ch;

    let drawW = cw;
    let drawH = ch;

    if (cw > 768) {
      if (canvasRatio > imgRatio) {
        drawW = cw;
        drawH = cw / imgRatio;
      } else {
        drawH = ch;
        drawW = ch * imgRatio;
      }
    } else {
      // Mobile: 1.3x zoom
      if (canvasRatio > imgRatio) {
        drawW = cw * 1.3;
        drawH = (cw / imgRatio) * 1.3;
      } else {
        drawH = ch * 1.3;
        drawW = (ch * imgRatio) * 1.3;
      }
    }

    const drawX = (cw - drawW) / 2;
    const drawY = (ch - drawH) / 2;

    ctx.drawImage(img, drawX, drawY, drawW, drawH);
    currentFrameRef.current = index;
  }, []);

  // Recalculate layout metrics and canvas size only on window resize
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    // Cache static layout bounds once to avoid getBoundingClientRect() during scroll
    const rect = section.getBoundingClientRect();
    sectionTopRef.current = rect.top + window.scrollY;
    scrollableHeightRef.current = Math.max(1, section.offsetHeight - window.innerHeight);

    // Cap DPR at 1.5 to prevent massive GPU texture scaling overhead on 3x retina displays
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const cw = window.innerWidth;
    const ch = window.innerHeight;

    canvas.width = cw * dpr;
    canvas.height = ch * dpr;
    canvas.style.width = `${cw}px`;
    canvas.style.height = `${ch}px`;

    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.scale(dpr, dpr);
    }

    drawFrame(currentFrameRef.current);
  }, [drawFrame]);

  // Preload optimized WebP frames with Progressive Startup (hides loading screen instantly after initial batch)
  useEffect(() => {
    let cancelled = false;
    let loadedCount = 0;
    const imgs: HTMLImageElement[] = [];

    const loadAllFrames = () => {
      for (let i = START_FRAME; i <= END_FRAME; i++) {
        const img = new Image();
        img.src = `/frames/frame_${String(i).padStart(4, "0")}.webp`;
        imgs.push(img);

        // Force background GPU decoding of WebP texture
        img
          .decode()
          .then(() => {
            if (cancelled) return;
            loadedCount++;
            setLoadProgress(loadedCount / TOTAL_FRAMES);

            if (i === START_FRAME) {
              drawFrame(0);
            }
            // Progressive Startup: Hide loading screen as soon as first 12 frames are ready (<200ms)
            if (loadedCount >= 12 && !loaded) {
              setLoaded(true);
              drawFrame(0);
            }
          })
          .catch(() => {
            // Fallback for older browser engines
            if (cancelled) return;
            loadedCount++;
            setLoadProgress(loadedCount / TOTAL_FRAMES);
            if (loadedCount >= 12 && !loaded) {
              setLoaded(true);
              drawFrame(0);
            }
          });
      }
      framesRef.current = imgs;
    };

    loadAllFrames();
    return () => {
      cancelled = true;
    };
  }, [drawFrame, loaded]);

  // Attach window resize listener
  useEffect(() => {
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, [resizeCanvas]);

  // Synchronous scroll handler: executes within the exact same frame that Lenis updates scrollY
  useEffect(() => {
    if (!loaded) return;

    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const relativeScroll = window.scrollY - sectionTopRef.current;
      const progress = Math.min(1, Math.max(0, relativeScroll / scrollableHeightRef.current));
      
      const frameIndex = Math.min(TOTAL_FRAMES - 1, Math.round(progress * (TOTAL_FRAMES - 1)));
      
      if (frameIndex !== currentFrameRef.current) {
        drawFrame(frameIndex);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial evaluation
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loaded, drawFrame]);

  return (
    <section
      ref={sectionRef}
      style={{ height: "260vh" }}
      className="scroll-animation relative w-full bg-ink text-white"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Loading screen - hides in <200ms with progressive loading */}
        {!loaded && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-ink p-6 text-white backdrop-blur-2xl">
            <div className="w-full max-w-sm rounded-3xl border border-white/15 bg-white/5 p-8 text-center shadow-lift">
              <div className="mx-auto grid h-12 w-12 animate-pulse place-items-center rounded-2xl bg-gradient-to-br from-blue to-green text-white">
                <Layers className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-xl text-white">
                Loading Construction Video
              </h3>
              <p className="mt-2 text-xs text-gray-400">
                Pre-rendering frames...
              </p>
              <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full bg-gradient-to-r from-blue to-green transition-all duration-150 ease-out"
                  style={{ width: `${Math.round(loadProgress * 100)}%` }}
                />
              </div>
              <div className="mt-3 font-mono text-xs text-gray-400">
                {Math.round(loadProgress * 100)}% Complete
              </div>
            </div>
          </div>
        )}

        {/* Canvas for video frame playback */}
        <canvas
          ref={canvasRef}
          className="h-full w-full object-cover"
        />
      </div>
    </section>
  );
}
