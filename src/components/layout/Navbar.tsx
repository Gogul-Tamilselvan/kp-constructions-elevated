import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";

const nav = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={
          "fixed inset-x-0 top-0 z-50 transition-[backdrop-filter,background-color,border-color] duration-500 " +
          (scrolled
            ? "border-b border-line/70 bg-paper/75 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent")
        }
      >
        <div className="container-x flex h-[72px] items-center justify-between">
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="group relative px-4 py-2 text-sm font-medium text-ink-2">
                <span>{n.label}</span>
                <span className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-gradient-to-r from-blue to-green transition-transform duration-500 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href="#contact" className="group hidden h-11 items-center gap-2 rounded-full bg-ink pl-5 pr-1.5 text-sm font-medium text-white transition-colors hover:bg-ink-2 md:inline-flex">
              Get Free Consultation
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:translate-x-0.5 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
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
            className="fixed inset-0 z-[60] bg-ink/95 backdrop-blur-xl lg:hidden"
          >
            <div className="container-x flex h-[72px] items-center justify-between">
              <Logo dark />
              <button onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white" aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="container-x mt-16 flex flex-col gap-2">
              {nav.map((n, i) => (
                <motion.a
                  key={n.href} href={n.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0, transition: { delay: 0.05 + i * 0.05 } }}
                  className="border-b border-white/10 py-5 font-display text-5xl text-white"
                >
                  {n.label}
                </motion.a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)} className="mt-10 inline-flex h-14 items-center justify-center rounded-full bg-white px-6 text-base font-medium text-ink">
                Get Free Consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
