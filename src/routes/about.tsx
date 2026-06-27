import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { company } from "@/lib/content";
import { FadeUp, MaskedText, Counter, Stagger, StaggerItem } from "@/components/motion/primitives";
import aboutImg from "@/assets/about-building.jpg";
import expertiseImg from "@/assets/expertise.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — KP Constructions" },
      { name: "description", content: "KP Constructions is a Trichy-based construction firm founded in 2021. We build industrial, commercial, residential and steel-structure projects across South India." },
      { property: "og:title", content: "About KP Constructions" },
      { property: "og:description", content: "Senior-engineer-led construction firm building across South India since 2021." },
      { property: "og:image", content: aboutImg },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const milestones = [
  { y: "2021", t: "Founded in Trichy", b: "Three engineers, one workshop, a single industrial brief." },
  { y: "2022", t: "First specialty floor", b: "Delivered industrial flooring for Suriyan Mark — still spotless." },
  { y: "2023", t: "Two industrial campuses", b: "Thuvakudi and Gangaikontan — five acres of disciplined steel." },
  { y: "2024", t: "Healthcare division", b: "Began our first multi-specialty hospital build in Trichy." },
  { y: "2025", t: "20+ deliveries", b: "Crossed 1.7M sqft built. Same team. Same standard." },
];

function AboutPage() {
  return (
    <article className="bg-paper">
      {/* Editorial cover: huge type, no hero image */}
      <section className="container-x relative pt-[160px] pb-24 lg:pt-[200px] lg:pb-32">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:gap-20">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-muted-ink">/ Chapter one</div>
            <h1 className="mt-6 font-display text-[clamp(56px,10vw,180px)] leading-[0.86] tracking-[-0.05em]">
              <MaskedText>A construction</MaskedText>
              <br />
              <MaskedText>firm built on</MaskedText>
              <br />
              <MaskedText><em className="italic gradient-text">discipline,</em></MaskedText>
              <br />
              <MaskedText>not slogans.</MaskedText>
            </h1>
          </div>
          <FadeUp delay={0.3} className="mt-6 self-end border-l-2 border-ink pl-5">
            <p className="text-[12px] uppercase tracking-[0.22em] text-muted-ink">Established</p>
            <p className="mt-2 font-display text-3xl">June 2021</p>
            <p className="mt-6 text-[12px] uppercase tracking-[0.22em] text-muted-ink">Headquarters</p>
            <p className="mt-2 font-display text-2xl leading-tight">Trichy<br />Tamil Nadu, India</p>
          </FadeUp>
        </div>
      </section>

      {/* Two-column magazine body + pull quote */}
      <section className="container-x border-t border-line py-24 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <FadeUp>
            <div className="text-[11px] uppercase tracking-[0.22em] text-blue">/ Who we are</div>
            <h2 className="mt-6 font-display text-[clamp(32px,4vw,52px)] leading-[1.02] tracking-[-0.03em]">
              We measure twice, pour once, and sign every page.
            </h2>
          </FadeUp>
          <FadeUp delay={0.15} className="columns-1 md:columns-2 gap-10 text-[16px] leading-[1.75] text-ink-2 [&>p]:mb-5">
            <p className="first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-[68px] first-letter:leading-[0.85] first-letter:text-ink">
              {company.intro}
            </p>
            <p>Our work covers six disciplines — residential, commercial, industrial, steel-structure, infrastructure and turnkey — but our method is one: senior engineers on every site, daily logs, three-stage quality control, digital handover.</p>
            <p>We don't run sub-contracted job sites. Every KP site is led by an engineer who can answer for every weld and every pour. That is how a four-year-old firm earns a 98% repeat-client rate.</p>
          </FadeUp>
        </div>

        <FadeUp delay={0.3} className="mt-20 border-y-2 border-ink py-16">
          <blockquote className="mx-auto max-w-4xl text-center font-display text-[clamp(28px,4.4vw,60px)] leading-[1.08] tracking-[-0.025em]">
            "A building outlasts the people who built it. So the people who built it owe it everything."
          </blockquote>
          <p className="mt-8 text-center text-[11px] uppercase tracking-[0.24em] text-muted-ink">— Founder's note, day one</p>
        </FadeUp>
      </section>

      {/* Stats band — dark slab */}
      <section className="bg-ink text-white">
        <div className="container-x grid gap-y-12 py-24 sm:grid-cols-2 lg:grid-cols-4 lg:py-32">
          {[
            { v: 4, s: "+", l: "Years operating" },
            { v: 20, s: "+", l: "Major projects" },
            { v: 1700, s: "K", l: "Sqft built" },
            { v: 98, s: "%", l: "Repeat clients" },
          ].map((s) => (
            <div key={s.l} className="border-l border-white/15 pl-6">
              <div className="font-display text-[clamp(48px,6vw,84px)] leading-none">
                <Counter to={s.v} suffix={s.s} />
              </div>
              <div className="mt-4 text-[11px] uppercase tracking-[0.22em] text-white/55">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline — vertical newspaper rail */}
      <section className="container-x py-24 lg:py-32">
        <div className="grid gap-16 lg:grid-cols-[360px_1fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <div className="text-[11px] uppercase tracking-[0.22em] text-muted-ink">/ Milestones</div>
            <h2 className="mt-6 font-display text-[clamp(36px,4vw,56px)] leading-[1] tracking-[-0.03em]">
              Four years.<br /><em className="italic gradient-text">One trajectory.</em>
            </h2>
            <div className="mt-8 overflow-hidden rounded-[24px]">
              <img src={expertiseImg} alt="Engineer reviewing a structural blueprint" className="h-[320px] w-full object-cover" loading="lazy" />
            </div>
          </div>

          <Stagger className="relative" gap={0.1}>
            <div aria-hidden className="absolute left-[88px] top-2 h-[calc(100%-40px)] w-px bg-gradient-to-b from-blue via-green to-transparent" />
            {milestones.map((m) => (
              <StaggerItem key={m.y} className="grid grid-cols-[100px_1fr] gap-6 pb-12">
                <div className="font-display text-3xl tracking-tight text-blue">{m.y}</div>
                <div>
                  <h3 className="font-display text-3xl leading-tight">{m.t}</h3>
                  <p className="mt-3 text-[15px] leading-[1.6] text-muted-ink">{m.b}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Values triptych */}
      <section className="border-t border-line bg-paper-2/50 py-24 lg:py-32">
        <div className="container-x">
          <div className="text-[11px] uppercase tracking-[0.22em] text-muted-ink">/ What guides us</div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-[28px] bg-line md:grid-cols-3">
            {[
              { k: "Mission", t: "Build structures that outlast their builders — measured, safe, signed." },
              { k: "Vision", t: "The most trusted construction partner in South India by 2030." },
              { k: "Values", t: "Engineering rigor. Site discipline. Honest reporting. Always." },
            ].map((v) => (
              <div key={v.k} className="bg-paper p-10 lg:p-14">
                <div className="text-[11px] uppercase tracking-[0.22em] text-blue">{v.k}</div>
                <p className="mt-6 font-display text-[clamp(22px,2.2vw,32px)] leading-[1.15] tracking-[-0.02em]">
                  {v.t}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-x py-24">
        <div className="flex flex-col items-start justify-between gap-8 border-t border-ink pt-10 md:flex-row md:items-center">
          <p className="max-w-xl font-display text-[clamp(28px,3vw,44px)] leading-[1.1] tracking-[-0.025em]">
            Want to see the discipline on a live site? We'll arrange a walkthrough.
          </p>
          <Link to="/contact" className="group inline-flex h-14 items-center gap-2 rounded-full bg-ink pl-7 pr-2 text-[15px] font-medium text-white">
            Arrange a visit
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-blue to-green text-white transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight className="h-5 w-5" /></span>
          </Link>
        </div>
      </section>

      {/* Sidebar mini-image used as offset visual */}
      <div aria-hidden className="hidden">{aboutImg}</div>
    </article>
  );
}
