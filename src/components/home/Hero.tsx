import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Phone } from "lucide-react";

const DESKTOP_FRAMES = 127;
const MOBILE_FRAMES = 146;

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  const [loadProgress, setLoadProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const tickingRef = useRef(false);
  const frameCountRef = useRef(DESKTOP_FRAMES);

  // Preload frames based on screen size
  useEffect(() => {
    if (typeof window === "undefined") return;

    const isMobile = window.innerWidth <= 768;
    const frameCount = isMobile ? MOBILE_FRAMES : DESKTOP_FRAMES;
    const frameDir = isMobile ? '/frames-mobile' : '/frames';
    
    frameCountRef.current = frameCount;

    let loadedCount = 0;
    const imgs: HTMLImageElement[] = [];
    
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = `${frameDir}/frame_${String(i).padStart(4, "0")}.jpg`;
      img.onload = () => {
        loadedCount++;
        setLoadProgress(loadedCount / frameCount);
        if (loadedCount === frameCount) {
          setLoaded(true);
        }
      };
      imgs.push(img);
    }
    framesRef.current = imgs;
    
    // Force reload if window crosses breakpoint, to fetch correct frames
    const handleResizePreload = () => {
      const nowMobile = window.innerWidth <= 768;
      if (isMobile !== nowMobile) {
        window.location.reload();
      }
    };
    window.addEventListener("resize", handleResizePreload);
    return () => window.removeEventListener("resize", handleResizePreload);
  }, []);

  // Scroll handler logic
  useEffect(() => {
    if (!loaded) return;
    const canvas = canvasRef.current;
    const section = containerRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cw = 0;
    let ch = 0;
    let lastProgress = 0;

    const drawFrame = (index: number) => {
      if (!framesRef.current[index]) return;
      const img = framesRef.current[index];
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = cw / ch;

      let drawW, drawH, drawX, drawY;

      // Cover fit logic (applies perfectly to both desktop and mobile vertical videos)
      if (canvasRatio > imgRatio) {
        drawW = cw; drawH = cw / imgRatio;
      } else {
        drawH = ch; drawW = ch * imgRatio;
      }

      drawX = (cw - drawW) / 2;
      drawY = (ch - drawH) / 2;
      
      ctx.fillStyle = "#111827"; 
      ctx.fillRect(0, 0, cw, ch);
      ctx.drawImage(img, drawX, drawY, drawW, drawH);
    };

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      cw = window.innerWidth;
      ch = window.innerHeight;
      canvas.width = cw * dpr;
      canvas.height = ch * dpr;
      canvas.style.width = cw + "px";
      canvas.style.height = ch + "px";
      ctx.scale(dpr, dpr);
      
      const frameCount = frameCountRef.current;
      drawFrame(Math.min(frameCount - 1, Math.floor(lastProgress * frameCount)));
    };

    const handleScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;
      requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        const scrollableHeight = section.offsetHeight - window.innerHeight;
        const progress = Math.min(1, Math.max(0, -rect.top / scrollableHeight));
        lastProgress = progress;

        const frameCount = frameCountRef.current;
        const frameIndex = Math.min(frameCount - 1, Math.floor(progress * frameCount));
        drawFrame(frameIndex);

        if (heroTextRef.current) {
          const opacity = Math.max(0, 1 - progress / 0.15); // Fade out over first 15%
          heroTextRef.current.style.opacity = String(opacity);
          heroTextRef.current.style.transform = `translateY(${progress * 100}px)`; 
        }
        if (bgRef.current) {
           const opacity = Math.max(0, 1 - progress / 0.1); 
           bgRef.current.style.opacity = String(opacity);
        }

        tickingRef.current = false;
      });
    };

    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("scroll", handleScroll, { passive: true });
    
    // Initial setup
    resizeCanvas();
    handleScroll();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [loaded]);

  return (
    <section ref={containerRef} className="relative w-full" style={{ height: "400vh" }}>
      {!loaded && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-paper">
          <div className="mb-4 font-display text-xl text-ink">Loading Experience...</div>
          <div className="h-1 w-48 overflow-hidden rounded-full bg-line">
            <div 
              className="h-full bg-blue transition-all duration-200 ease-out" 
              style={{ width: `${loadProgress * 100}%` }}
            />
          </div>
        </div>
      )}

      <div className="sticky top-0 h-screen w-full overflow-hidden bg-ink">
        <canvas ref={canvasRef} className="absolute inset-0 z-0 h-full w-full object-cover" />
        
        <div ref={bgRef} className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent" />

        {/* Hero Text Overlay */}
        <div ref={heroTextRef} className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-center px-4 md:px-12 lg:px-24">
          <div className="container-x mt-20 md:mt-32">
            <h1 className="mt-7 font-display text-display-1 leading-[0.95] tracking-[-0.04em] text-white">
              Building tomorrow's<br />
              infrastructure, <em className="font-display italic gradient-text">today.</em>
            </h1>

            <p className="mt-7 max-w-[520px] text-[17px] leading-[1.65] text-paper-2/80">
              From 5-acre industrial campuses to multi-specialty hospitals, KP Constructions delivers engineering-grade buildings with discipline, safety and pride — across South India.
            </p>

            <div className="pointer-events-auto mt-9 flex flex-wrap items-center gap-3">
              <a href="/contact" className="group inline-flex h-14 items-center gap-2 rounded-full bg-white pl-7 pr-2 text-[15px] font-medium text-ink transition-colors hover:bg-paper-2">
                Start a project
                <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-white transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </a>
              <a href="tel:+918610836498" className="inline-flex h-14 items-center gap-3 rounded-full border border-white/20 bg-ink-2/40 px-6 text-[15px] font-medium text-white backdrop-blur transition-colors hover:border-white/40">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-ink"><Phone className="h-3.5 w-3.5" /></span>
                Call us directly
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
