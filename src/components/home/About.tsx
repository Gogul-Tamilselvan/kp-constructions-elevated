import { FadeUp, Counter, ParallaxY, MaskedText } from "@/components/motion/primitives";
import aboutImg from "@/assets/about-building.jpg";

export function About() {
  return (
    <section id="about" className="section-y relative">
      <div className="container-x grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <ParallaxY range={40}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px]">
            <img src={aboutImg} alt="Completed industrial campus" className="h-full w-full object-cover" loading="lazy" width={1600} height={1200} />
          </div>
          {/* small caption card */}
          <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-line bg-paper px-4 py-2 text-xs text-muted-ink shadow-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-green" />
            Founded · June 2021 · Trichy, Tamil Nadu
          </div>
        </ParallaxY>

        <div className="relative">
          <div className="text-[11px] uppercase tracking-[0.22em] text-muted-ink">/ About</div>
          <h2 className="mt-5 font-display text-[clamp(40px,5.4vw,72px)] leading-[0.98] tracking-[-0.035em] text-balance">
            <MaskedText>A construction firm built on</MaskedText>{" "}
            <MaskedText><em className="italic text-muted-ink">discipline, not slogans.</em></MaskedText>
          </h2>

          <FadeUp delay={0.15} className="mt-8 max-w-[520px] text-[17px] leading-[1.7] text-muted-ink">
            KP Constructions delivers premium residential, commercial, industrial and steel-structure projects across India. Every site is led by a senior civil engineer, every milestone is documented, every handover is digital.
          </FadeUp>

          <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
            {[
              { v: 4, s: "+", l: "Years operating" },
              { v: 20, s: "+", l: "Projects delivered" },
              { v: 1700, s: "K", l: "Sqft built" },
              { v: 98, s: "%", l: "Client retention" },
            ].map((s) => (
              <FadeUp key={s.l} delay={0.2} className="border-l border-line pl-4">
                <div className="font-display text-4xl tracking-tight">
                  <Counter to={s.v} suffix={s.s} />
                </div>
                <div className="mt-2 text-[11px] uppercase tracking-[0.16em] text-muted-ink">{s.l}</div>
              </FadeUp>
            ))}
          </div>

          <FadeUp delay={0.3} className="mt-12 grid gap-6 border-t border-line pt-10 sm:grid-cols-3">
            {[
              { t: "Mission", b: "Build structures that outlast their builders — measured, safe, signed." },
              { t: "Vision", b: "The most trusted construction partner in South India by 2030." },
              { t: "Values", b: "Engineering rigor. Site discipline. Honest reporting. Always." },
            ].map((b) => (
              <div key={b.t}>
                <div className="text-[11px] uppercase tracking-[0.16em] text-blue">{b.t}</div>
                <p className="mt-2 text-[15px] leading-[1.55] text-ink-2">{b.b}</p>
              </div>
            ))}
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
