import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Target, Eye, Shield } from "lucide-react";
import { company } from "@/lib/content";
import { FadeUp, MaskedText, Counter, Stagger, StaggerItem } from "@/components/motion/primitives";
import expertiseImg from "@/assets/expertise.jpg";
import heroImg from "@/assets/about-hero.png";
import teamImg from "@/assets/about-team.png";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — KP Constructions" },
      { name: "description", content: "KP Constructions is a Trichy-based construction firm founded in 2021. We build industrial, commercial, residential and steel-structure projects across South India." },
      { property: "og:title", content: "About KP Constructions" },
      { property: "og:description", content: "Senior-engineer-led construction firm building across South India since 2021." },
      { property: "og:image", content: heroImg },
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
    <article className="">
      {/* Immersive Cover Hero */}
      <section className="relative flex min-h-[90vh] flex-col justify-end pb-24 pt-[200px] lg:min-h-screen lg:pb-32">
        <div className="absolute inset-0 z-0">
          <img src={heroImg} alt="Construction Site" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-ink/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-transparent" />
        </div>
        
        <div className="container-x relative z-10 text-white">
          <div className="grid gap-12 lg:grid-cols-[1fr_320px] lg:gap-20 lg:items-end">
            <div>
              <div className="text-[11px] uppercase tracking-[0.22em] text-white/60">/ Chapter one</div>
              <h1 className="mt-6 font-display text-display-1 leading-[0.86] tracking-[-0.05em]">
                <MaskedText>A construction</MaskedText>
                <br />
                <MaskedText>firm built on</MaskedText>
                <br />
                <MaskedText><em className="italic gradient-text">discipline,</em></MaskedText>
                <br />
                <MaskedText>not slogans.</MaskedText>
              </h1>
            </div>
            
            <FadeUp delay={0.3} className="border-l-2 border-white/20 pl-6">
              <p className="text-[11px] uppercase tracking-[0.22em] text-white/50">Established</p>
              <p className="mt-2 font-display text-3xl text-white/95">June 2021</p>
              <p className="mt-8 text-[11px] uppercase tracking-[0.22em] text-white/50">Headquarters</p>
              <p className="mt-2 font-display text-2xl leading-tight text-white/95">Trichy<br />Tamil Nadu, India</p>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="container-x border-t border-line py-16 lg:py-24">
        <div className="grid gap-16 lg:grid-cols-[1fr_1fr] lg:gap-24 lg:items-center">
          <FadeUp className="relative overflow-hidden rounded-[24px] shadow-sm lg:rounded-[32px] order-2 lg:order-1">
            <img src="/profile.webp" alt="Dhinesh Kumar, Founder & Managing Director" className="h-[400px] w-full object-cover lg:h-[640px]" />
          </FadeUp>
          <div className="order-1 lg:order-2">
            <FadeUp>
              <div className="text-[11px] uppercase tracking-[0.22em] text-blue">/ Meet Our Founder</div>
              <h2 className="mt-6 font-display text-display-2 leading-[1.02] tracking-[-0.03em]">
                Dhinesh Kumar
              </h2>
              <p className="mt-2 text-[14px] uppercase tracking-[0.15em] text-muted-ink">Founder & Managing Director</p>
            </FadeUp>
            <FadeUp delay={0.15} className="mt-10 space-y-6 text-[16px] leading-[1.75] text-ink-2">
              <p>
                Dhinesh Kumar is the visionary founder of KP Constructions, driven by a passion for creating high-quality residential, commercial, and industrial spaces that stand the test of time.
              </p>
              <p>
                With years of hands-on experience in the construction industry, he has built the company on the core values of quality, integrity, innovation, and customer satisfaction. Under his guidance, KP Constructions continues to grow as a trusted construction partner, delivering durable, functional, and aesthetically appealing projects while maintaining the highest standards of safety and professionalism.
              </p>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Two-column magazine body + image */}
      <section className="container-x border-t border-line py-16 lg:py-24">
        <div className="grid gap-16 lg:grid-cols-[1fr_1fr] lg:gap-24 lg:items-center">
          <div>
            <FadeUp>
              <div className="text-[11px] uppercase tracking-[0.22em] text-blue">/ Who we are</div>
              <h2 className="mt-6 font-display text-display-2 leading-[1.02] tracking-[-0.03em] max-w-xl">
                We measure twice, pour once, and sign every page.
              </h2>
            </FadeUp>
            <FadeUp delay={0.15} className="mt-10 space-y-6 text-[16px] leading-[1.75] text-ink-2">
              <p className="first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-[68px] first-letter:leading-[0.85] first-letter:text-ink">
                {company.intro}
              </p>
              <p>Our work covers six disciplines — residential, commercial, industrial, steel-structure, infrastructure and turnkey — but our method is one: senior engineers on every site, daily logs, three-stage quality control, digital handover.</p>
              <p>We don't run sub-contracted job sites. Every KP site is led by an engineer who can answer for every weld and every pour. That is how a four-year-old firm earns a 98% repeat-client rate.</p>
            </FadeUp>
          </div>
          <FadeUp delay={0.3} className="relative overflow-hidden rounded-[24px] shadow-sm lg:rounded-[32px]">
            <img src={teamImg} alt="Our engineers on site" className="h-[400px] w-full object-cover lg:h-[640px]" />
          </FadeUp>
        </div>

        <FadeUp delay={0.4} className="mt-24 border-y-2 border-ink py-16">
          <blockquote className="mx-auto max-w-4xl text-center font-display text-display-2 leading-[1.08] tracking-[-0.025em]">
            "We don't just construct buildings—we build trust, lasting relationships, and spaces where people can live, work, and grow with confidence."
          </blockquote>
          <p className="mt-8 text-center text-[11px] uppercase tracking-[0.24em] text-muted-ink">— Dhinesh Kumar, Founder</p>
        </FadeUp>
      </section>


      {/* Stats band — dark slab */}
      <section className="bg-ink text-white">
        <div className="container-x grid gap-y-12 py-16 sm:grid-cols-1 lg:grid-cols-3 lg:gap-x-12 lg:py-20">
          {[
            { v: 200, s: "+", l: "Skilled Workforce", d: "Dedicated professionals delivering exceptional quality, precision, and craftsmanship across every project." },
            { v: 10, s: "+", l: "Experienced Engineers", d: "Industry-qualified engineers providing expert planning, technical excellence, and efficient project execution." },
            { v: 50, s: "+", l: "Projects Delivered", d: "Successfully completed residential, commercial, and industrial projects with a strong focus on quality, safety, and client satisfaction." },
          ].map((s) => (
            <div key={s.l} className="border-l border-white/15 pl-6">
              <div className="font-display text-display-1 leading-none text-blue">
                <Counter to={s.v} suffix={s.s} />
              </div>
              <div className="mt-4 font-display text-2xl tracking-tight text-white/95">{s.l}</div>
              <div className="mt-3 text-[14px] leading-[1.6] text-white/60">{s.d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline — vertical newspaper rail */}
      <section className="container-x py-16 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-[360px_1fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <div className="text-[11px] uppercase tracking-[0.22em] text-muted-ink">/ Milestones</div>
            <h2 className="mt-6 font-display text-display-2 leading-[1] tracking-[-0.03em]">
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
      <section className="border-t border-line bg-paper-2/50 py-16 lg:py-24">
        <div className="container-x">
          <div className="text-center">
            <div className="text-[11px] uppercase tracking-[0.22em] text-muted-ink">/ What guides us</div>
            <h2 className="mt-4 font-display text-display-2 leading-[1] tracking-[-0.03em]">
              Our Foundation
            </h2>
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {[
              { k: "Mission", icon: Target, t: "Build structures that outlast their builders — measured, safe, signed." },
              { k: "Vision", icon: Eye, t: "The most trusted construction partner in South India by 2030." },
              { k: "Values", icon: Shield, t: "Engineering rigor. Site discipline. Honest reporting. Always." },
            ].map((v, i) => {
              const Icon = v.icon;
              return (
                <FadeUp key={v.k} delay={i * 0.1} className="group relative overflow-hidden rounded-[24px] bg-white p-8 shadow-soft transition-all hover:-translate-y-1 hover:shadow-md lg:rounded-[32px] lg:p-12">
                  <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-gradient-to-br from-blue/10 to-green/10 blur-3xl transition-all duration-700 group-hover:scale-150 group-hover:from-blue/20 group-hover:to-green/20" />
                  <div className="absolute inset-0 rounded-[24px] ring-1 ring-inset ring-ink/5 lg:rounded-[32px]" />
                  <div className="relative z-10 flex h-full flex-col">
                    <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-paper-2 text-blue shadow-sm ring-1 ring-ink/5 transition-all duration-500 group-hover:-translate-y-1 group-hover:bg-gradient-to-br group-hover:from-blue group-hover:to-blue-dark group-hover:text-white group-hover:ring-blue/50 group-hover:shadow-glow">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="mt-12 text-[11px] uppercase tracking-[0.22em] text-muted-ink">{v.k}</div>
                    <p className="mt-4 font-display text-display-4 leading-[1.2] tracking-[-0.02em] text-ink">
                      {v.t}
                    </p>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-x py-16">
        <div className="flex flex-col items-start justify-between gap-8 border-t border-ink pt-10 md:flex-row md:items-center">
          <p className="max-w-xl font-display text-display-3 leading-[1.1] tracking-[-0.025em]">
            Want to see the discipline on a live site? We'll arrange a walkthrough.
          </p>
          <Link to="/contact" className="group inline-flex h-14 items-center gap-2 rounded-full bg-ink pl-7 pr-2 text-[15px] font-medium text-white">
            Arrange a visit
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-blue to-green text-white transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight className="h-5 w-5" /></span>
          </Link>
        </div>
      </section>

    </article>
  );
}
