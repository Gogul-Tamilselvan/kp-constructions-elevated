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
          <div className="flex w-max items-center gap-8 marquee">
            {row.map((c, i) => (
              <span
                key={i}
                className="inline-flex items-center whitespace-nowrap rounded-full border border-line bg-paper px-5 py-2.5 font-display text-lg tracking-tight text-ink/80 shadow-sm transition-all hover:border-blue/30 hover:text-ink hover:shadow-md"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
