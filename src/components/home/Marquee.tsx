import { clients } from "@/lib/content";

const logos = [
  "/logos/logo1.jpeg",
  "/logos/logo2.png",
  "/logos/logo3.png",
  "/logos/logo4.png"
];

export function Marquee() {
  return (
    <section className="border-y border-line bg-paper-2/60">
      <div className="container-x flex items-center gap-8 py-10 max-md:flex-col max-md:items-center max-md:text-center">
        <div className="shrink-0 text-[11px] uppercase tracking-[0.2em] text-muted-ink md:max-w-[160px]">
          Trusted by industry leaders across South India
        </div>
        <div className="flex w-full flex-wrap items-center justify-center gap-8 md:gap-12">
          {logos.map((src, i) => (
            <div
              key={i}
              className="relative flex h-12 w-[90px] items-center justify-center md:h-14 md:w-[120px]"
            >
              <img src={src} alt={`Client Logo ${i + 1}`} className="max-h-full max-w-full object-contain" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
