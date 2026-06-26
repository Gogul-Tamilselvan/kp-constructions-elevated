import { ArrowUpRight } from "lucide-react";
import { posts } from "@/lib/content";
import { Stagger, StaggerItem, MaskedText } from "@/components/motion/primitives";
import projIndustrial from "@/assets/project-industrial.jpg";
import projHospital from "@/assets/project-hospital.jpg";
import projResidential from "@/assets/project-residential.jpg";

const covers = [projIndustrial, projHospital, projResidential];

export function BlogTeaser() {
  return (
    <section className="section-y">
      <div className="container-x">
        <div className="flex items-end justify-between gap-8">
          <h2 className="font-display text-[clamp(36px,4.8vw,64px)] leading-[1] tracking-[-0.035em] max-w-2xl">
            <MaskedText>Field notes from </MaskedText>
            <MaskedText><em className="italic">the site.</em></MaskedText>
          </h2>
          <a href="#" className="hidden items-center gap-2 text-sm text-muted-ink hover:text-ink md:inline-flex">All articles <ArrowUpRight className="h-4 w-4" /></a>
        </div>

        <Stagger className="mt-14 grid gap-8 md:grid-cols-3">
          {posts.map((p, i) => (
            <StaggerItem key={p.slug}>
              <a href="#" className="group block">
                <div className="aspect-[4/5] overflow-hidden rounded-[24px]">
                  <img src={covers[i]} alt={p.title} loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105" />
                </div>
                <div className="mt-5 flex items-center gap-3 text-[12px] uppercase tracking-[0.16em] text-muted-ink">
                  <span>{p.category}</span><span>·</span><span>{p.readTime}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl leading-tight tracking-tight transition-colors group-hover:text-blue">{p.title}</h3>
                <p className="mt-3 max-w-sm text-[14.5px] leading-[1.6] text-muted-ink">{p.excerpt}</p>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
