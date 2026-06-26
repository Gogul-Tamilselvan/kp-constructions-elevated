import { clients } from "@/lib/content";

export function Marquee() {
  const row = [...clients, ...clients];
  return (
    <section className="border-y border-line bg-paper-2/60">
      <div className="container-x flex items-center gap-10 py-8 max-md:flex-col max-md:items-start">
        <div className="shrink-0 text-[11px] uppercase tracking-[0.2em] text-muted-ink md:max-w-[160px]">
          Trusted by industry leaders across South India
        </div>
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max items-center gap-14 marquee">
            {row.map((c, i) => (
              <span key={i} className="whitespace-nowrap font-display text-2xl tracking-tight text-muted-ink/80 transition-colors hover:text-ink">
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
