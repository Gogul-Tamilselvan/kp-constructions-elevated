"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Layers } from "lucide-react";

interface ScrollShowcaseProps {
  frameCount: number;
  frameFolder: string;
  showTitleOnStart?: boolean;
  titleHideFrameIndex?: number;
}

export function ScrollShowcase({ frameCount, frameFolder, showTitleOnStart, titleHideFrameIndex = 10 }: ScrollShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const targetFrameRef = useRef(0);
  const renderFrameRef = useRef(0);
  const animationFrameId = useRef<number>();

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

    // Use full hardware devicePixelRatio for crisp, high-definition rendering on all displays
    const dpr = window.devicePixelRatio || 1;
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

  // Preload optimized WebP frames with Progressive Startup using rock-solid DOM onload events
  useEffect(() => {
    let cancelled = false;
    let loadedCount = 0;
    const imgs: HTMLImageElement[] = [];

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = `/${frameFolder}/frame_${String(i).padStart(4, "0")}.jpg`;
      imgs.push(img);

      const handleLoad = () => {
        if (cancelled) return;
        loadedCount++;
        setLoadProgress(loadedCount / frameCount);

        // Asynchronously GPU-decode in background without blocking progress
        img.decode().catch(() => {});

        if (i === 1) {
          drawFrame(0);
        }
        // Progressive Startup: Hide loading screen as soon as first 12 frames are ready (<200ms)
        if (loadedCount >= 12) {
          setLoaded(true);
          drawFrame(0);
        }
      };

      img.onload = handleLoad;
      img.onerror = handleLoad; // Prevent network hiccups from freezing progress at 0%
    }
    framesRef.current = imgs;

    return () => {
      cancelled = true;
    };
  }, [drawFrame, frameCount, frameFolder]);

  // Attach window resize listener
  useEffect(() => {
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, [resizeCanvas]);

  useEffect(() => {
    if (!loaded) return;

    const renderLoop = () => {
      const ease = 0.1; // Smoothness factor (lower is smoother, 0.1 is a good balance)
      const diff = targetFrameRef.current - renderFrameRef.current;
      
      if (Math.abs(diff) > 0.05) {
        renderFrameRef.current += diff * ease;
        const frameToDraw = Math.round(renderFrameRef.current);
        
        if (frameToDraw !== currentFrameRef.current) {
          drawFrame(frameToDraw);
        }
      } else if (renderFrameRef.current !== targetFrameRef.current) {
        renderFrameRef.current = targetFrameRef.current;
        const frameToDraw = Math.round(renderFrameRef.current);
        if (frameToDraw !== currentFrameRef.current) {
          drawFrame(frameToDraw);
        }
      }
      
      animationFrameId.current = requestAnimationFrame(renderLoop);
    };

    animationFrameId.current = requestAnimationFrame(renderLoop);

    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const section = sectionRef.current;
          if (section) {
            const relativeScroll = window.scrollY - sectionTopRef.current;
            const progress = Math.min(1, Math.max(0, relativeScroll / scrollableHeightRef.current));
            
            // Set the target frame smoothly instead of rounding immediately
            const targetIndex = Math.min(frameCount - 1, Math.max(0, progress * (frameCount - 1)));
            targetFrameRef.current = targetIndex;
            
            if (showTitleOnStart && titleRef.current) {
              if (Math.round(targetIndex) <= titleHideFrameIndex) {
                titleRef.current.style.opacity = "1";
                titleRef.current.style.transform = "scale(1)";
              } else {
                titleRef.current.style.opacity = "0";
                titleRef.current.style.transform = "scale(0.95)";
              }
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial evaluation
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [loaded, drawFrame, frameCount, showTitleOnStart, titleHideFrameIndex]);

  return (
    <section
      ref={sectionRef}
      style={{ height: "400vh" }}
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

        {/* Optional Title overlay */}
        {showTitleOnStart && (
          <div 
            ref={titleRef} 
            className="absolute inset-0 z-40 flex items-center justify-center transition-all duration-700 ease-out pointer-events-none"
          >
            <h1 className="font-display text-display-1 md:text-[100px] lg:text-[140px] tracking-tight text-white drop-shadow-2xl">
              KP CONSTRUCTIONS
            </h1>
          </div>
        )}
      </div>
    </section>
  );
}
