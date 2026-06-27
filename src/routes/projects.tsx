import { createFileRoute, Outlet, Link, useRouterState } from "@tanstack/react-router";
import { MaskedText } from "@/components/motion/primitives";
import { BlueprintGrid } from "@/components/motion/primitives";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — KP Constructions" },
      { name: "description", content: "Ongoing and completed projects by KP Constructions — industrial campuses, healthcare buildings, residential blocks and specialty works across South India." },
      { property: "og:title", content: "Projects — KP Constructions" },
      { property: "og:description", content: "What we are building now, and what we have built." },
    ],
  }),
  component: ProjectsLayout,
});

function ProjectsLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const tabs = [
    { to: "/projects/ongoing", label: "Ongoing" },
    { to: "/projects/completed", label: "Completed" },
  ];
  return (
    <div className="bg-paper">
      {/* Banner */}
      <section className="relative isolate overflow-hidden border-b border-line bg-paper-2/40 pt-[140px] pb-14 lg:pt-[180px] lg:pb-20">
        <BlueprintGrid className="opacity-50" />
        <div className="container-x relative">
          <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
            <div>
              <div className="text-[11px] uppercase tracking-[0.22em] text-muted-ink">/ Portfolio</div>
              <h1 className="mt-6 font-display text-[clamp(52px,8vw,128px)] leading-[0.9] tracking-[-0.04em]">
                <MaskedText>Projects.</MaskedText>
              </h1>
            </div>
            {/* sub-nav pills */}
            <div className="inline-flex rounded-full border border-line bg-paper p-1.5 shadow-soft">
              {tabs.map((t) => {
                const active = pathname.startsWith(t.to);
                return (
                  <Link
                    key={t.to}
                    to={t.to}
                    className={"relative inline-flex h-11 items-center gap-2 rounded-full px-6 text-sm font-medium transition-colors " + (active ? "bg-ink text-white" : "text-ink-2 hover:text-ink")}
                  >
                    {active && <span className="h-2 w-2 animate-pulse rounded-full bg-green" />}
                    {t.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <Outlet />
    </div>
  );
}
