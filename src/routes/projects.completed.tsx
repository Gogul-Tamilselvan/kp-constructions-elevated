import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Calendar, Hammer, Loader2 } from "lucide-react";
import { MaskedText, FadeUp } from "@/components/motion/primitives";

const categories = ["All", "Industrial", "Infrastructure", "Specialty"] as const;

export const Route = createFileRoute("/projects/completed")({
  head: () => ({
    meta: [
      { title: "Completed Projects — KP Constructions" },
      { name: "description", content: "Delivered industrial campuses, infrastructure and specialty builds by KP Constructions across Trichy, Thuvakudi, Devakottai and more." },
      { property: "og:title", content: "Completed Projects — KP Constructions" },
      { property: "og:description", content: "Selected portfolio of completed industrial, infrastructure and specialty builds." },
    ],
    links: [{ rel: "canonical", href: "/projects/completed" }],
  }),
  component: CompletedPage,
});

function CompletedPage() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  
  const { data: fetchedProjects, isLoading } = useQuery({
    queryKey: ['completed-projects'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('status', 'completed')
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data || [];
    }
  });

  const items = useMemo(
    () => {
      if (!fetchedProjects) return [];
      return cat === "All" ? fetchedProjects : fetchedProjects.filter((c) => c.type === cat);
    },
    [cat, fetchedProjects],
  );

  return (
    <section className="container-x py-14 lg:py-20">
      <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <h2 className="max-w-2xl font-display text-display-2 leading-[1.02] tracking-[-0.035em]">
          <MaskedText>Work that</MaskedText>{" "}
          <MaskedText><em className="italic gradient-text">holds its weight.</em></MaskedText>
        </h2>
        <FadeUp className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={"h-10 rounded-full border px-4 text-sm font-medium transition-all " + (cat === c ? "border-ink bg-ink text-white" : "border-line bg-paper hover:border-ink/50")}>
              {c}
            </button>
          ))}
        </FadeUp>
      </div>

      <div className="mt-16 space-y-16 lg:space-y-0 lg:pb-32 relative">
        {isLoading && (
          <div className="absolute inset-0 flex justify-center pt-20 h-64 z-10">
            <Loader2 className="w-8 h-8 animate-spin text-ink/50" />
          </div>
        )}
        <AnimatePresence mode="popLayout">
          {items.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <motion.article
                key={p.id}
                layout
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className={"backdrop-blur-3xl bg-white/60 rounded-[40px] border border-white/40 shadow-sm p-4 sm:p-6 lg:p-8 lg:sticky lg:h-[calc(100vh-140px)] lg:min-h-[500px] grid gap-6 lg:grid-cols-2 lg:gap-12 lg:items-center " + (flip ? "lg:[&>*:first-child]:order-2" : "")}
                style={{ top: `calc(100px + ${i * 20}px)` }}
              >
                <div className="relative overflow-hidden rounded-[24px] lg:rounded-[32px] shadow-sm">
                  <img src={p.image_url || 'https://images.unsplash.com/photo-1541888087856-11b0e0ee0c38?q=80&w=2070&auto=format&fit=crop'} alt={p.title} className="h-[280px] sm:h-[320px] w-full object-cover lg:h-[480px]" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                  <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] text-white backdrop-blur">
                    Completed
                  </div>
                  <div className="absolute bottom-6 left-6 right-6 flex items-center gap-2 text-white">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm">{p.location}</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-display text-4xl lg:text-5xl tracking-tight text-muted-ink/30">0{i + 1}</span>
                    <span className="text-[11px] uppercase tracking-[0.22em] text-blue">{p.type}</span>
                  </div>
                  <h3 className="mt-4 lg:mt-5 font-display text-display-3 leading-[1.02] tracking-[-0.03em]">
                    {p.title}
                  </h3>
                  <p className="mt-4 lg:mt-5 max-w-md text-[15px] lg:text-[16px] leading-[1.65] text-muted-ink">
                    Delivered on time and built to the highest standard of quality and durability.
                  </p>

                  <div className="mt-8 lg:mt-10 flex flex-col gap-3 lg:gap-4 border-t border-line pt-6 lg:pt-8 w-full">
                    <Meta icon={Hammer} k="Built-up area" v={p.area || "—"} />
                    <Meta icon={Calendar} k="Completion Year" v={p.year || "—"} />
                    <Meta icon={MapPin} k="Location" v={p.location} />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>
    </section>
  );
}

function Meta({ icon: Icon, k, v }: { icon: typeof Hammer; k: string; v: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/60 pb-3 last:border-none">
      <div className="flex items-center gap-2 text-[11px] lg:text-[12px] uppercase tracking-[0.16em] text-muted-ink">
        <Icon className="h-3.5 w-3.5 shrink-0" /> {k}
      </div>
      <div className="font-display text-base lg:text-lg tracking-tight text-right">{v}</div>
    </div>
  );
}
