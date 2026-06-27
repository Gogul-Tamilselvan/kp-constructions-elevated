import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Logo } from "./Logo";

type NavItem =
  | { to: string; label: string }
  | { label: string; children: { to: string; label: string }[] };

const nav: NavItem[] = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/strengths-services", label: "Strengths & Services" },
  {
    label: "Projects",
    children: [
      { to: "/projects/ongoing", label: "Ongoing Projects" },
      { to: "/projects/completed", label: "Completed Projects" },
    ],
  },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact Us" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={
          "fixed inset-x-0 top-0 z-50 transition-[backdrop-filter,background-color,border-color] duration-500 " +
          (scrolled
            ? "border-b border-line/70 bg-paper/80 backdrop-blur-xl"
            : "border-b border-transparent bg-paper/40 backdrop-blur-md")
        }
      >
        <div className="container-x flex h-[72px] items-center justify-between">
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex">
            {nav.map((n) => {
              if ("children" in n) {
                const childActive = n.children.some((c) => pathname.startsWith(c.to));
                return (
                  <div
                    key={n.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(n.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      className={
                        "group relative inline-flex items-center gap-1 px-4 py-2 text-sm font-medium " +
                        (childActive ? "text-ink" : "text-ink-2")
                      }
                    >
                      <span>{n.label}</span>
                      <ChevronDown className="h-3.5 w-3.5 transition-transform" style={{ transform: openDropdown === n.label ? "rotate(180deg)" : "none" }} />
                      <span className={"absolute inset-x-4 -bottom-0.5 h-px origin-left bg-gradient-to-r from-blue to-green transition-transform duration-500 " + (childActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100")} />
                    </button>
                    <AnimatePresence>
                      {openDropdown === n.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.2 }}
                          className="absolute left-0 top-full min-w-[240px] pt-3"
                        >
                          <div className="overflow-hidden rounded-2xl border border-line bg-paper p-2 shadow-lift">
                            {n.children.map((c) => (
                              <Link
                                key={c.to}
                                to={c.to}
                                className="flex items-center justify-between rounded-xl px-4 py-3 text-sm text-ink-2 transition-colors hover:bg-paper-2 hover:text-ink"
                                activeProps={{ className: "flex items-center justify-between rounded-xl px-4 py-3 text-sm bg-paper-2 text-ink" }}
                              >
                                <span>{c.label}</span>
                                <ArrowUpRight className="h-4 w-4 opacity-50" />
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }
              const isActive = n.to === "/" ? pathname === "/" : pathname.startsWith(n.to);
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  className={"group relative px-4 py-2 text-sm font-medium " + (isActive ? "text-ink" : "text-ink-2")}
                >
                  <span>{n.label}</span>
                  <span className={"absolute inset-x-4 -bottom-0.5 h-px origin-left bg-gradient-to-r from-blue to-green transition-transform duration-500 " + (isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100")} />
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/contact" className="group hidden h-11 items-center gap-2 rounded-full bg-ink pl-5 pr-1.5 text-sm font-medium text-white transition-colors hover:bg-ink-2 md:inline-flex">
              Get Free Consultation
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:translate-x-0.5 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
            <button onClick={() => setOpen(true)} className="grid h-11 w-11 place-items-center rounded-full border border-line lg:hidden" aria-label="Menu">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] overflow-y-auto bg-ink/95 backdrop-blur-xl lg:hidden"
          >
            <div className="container-x flex h-[72px] items-center justify-between">
              <Logo dark />
              <button onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white" aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="container-x mt-10 flex flex-col gap-1 pb-20">
              {nav.map((n, i) => {
                if ("children" in n) {
                  return (
                    <motion.div
                      key={n.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0, transition: { delay: 0.05 + i * 0.05 } }}
                      className="border-b border-white/10 py-4"
                    >
                      <div className="font-display text-4xl text-white">{n.label}</div>
                      <div className="mt-3 flex flex-col gap-2 pl-2">
                        {n.children.map((c) => (
                          <Link key={c.to} to={c.to} className="text-base text-white/70">— {c.label}</Link>
                        ))}
                      </div>
                    </motion.div>
                  );
                }
                return (
                  <motion.div
                    key={n.to}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0, transition: { delay: 0.05 + i * 0.05 } }}
                  >
                    <Link to={n.to} className="block border-b border-white/10 py-4 font-display text-4xl text-white">
                      {n.label}
                    </Link>
                  </motion.div>
                );
              })}
              <Link to="/contact" className="mt-10 inline-flex h-14 items-center justify-center rounded-full bg-white px-6 text-base font-medium text-ink">
                Get Free Consultation
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
