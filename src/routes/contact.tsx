import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, Phone, Clock, CheckCircle2, Linkedin, Instagram, Youtube } from "lucide-react";
import { company } from "@/lib/content";
import { MaskedText } from "@/components/motion/primitives";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — KP Constructions" },
      { name: "description", content: "Talk to KP Constructions. Share your site, scope and timeline — a senior engineer responds within one business day." },
      { property: "og:title", content: "Contact KP Constructions" },
      { property: "og:description", content: "Send a brief. A senior engineer replies within one business day." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <section className="min-h-screen pt-[72px]">
      <div className="grid min-h-[calc(100vh-72px)] lg:grid-cols-2">
        {/* LEFT — dark slab */}
        <aside className="relative isolate overflow-hidden bg-ink px-6 py-16 text-white sm:px-10 lg:px-16 lg:py-20">
          <div aria-hidden className="blueprint-bg pointer-events-none absolute inset-0 opacity-[0.06]" />
          <div className="absolute -right-20 top-10 -z-10 h-[400px] w-[400px] rounded-full opacity-40 blur-[120px]"
            style={{ background: "radial-gradient(circle at 30% 30%, rgba(35,135,219,0.5), transparent 60%), radial-gradient(circle at 70% 70%, rgba(109,190,46,0.4), transparent 60%)" }} />

          <div className="relative flex h-full flex-col">
            <div>
              <div className="text-[11px] uppercase tracking-[0.22em] text-white/50">/ Contact</div>
              <h1 className="mt-6 font-display text-[clamp(48px,6vw,96px)] leading-[0.9] tracking-[-0.04em]">
                <MaskedText>Let's plan</MaskedText>
                <br />
                <MaskedText><em className="italic gradient-text">your build.</em></MaskedText>
              </h1>
              <p className="mt-6 max-w-md text-[16px] leading-[1.65] text-white/65">
                Tell us about your site, scope and timeline. A senior engineer responds within one business day — no call centres, no scripts.
              </p>
            </div>

            <ul className="mt-12 space-y-5 lg:mt-16">
              {[
                { i: Phone, l: "Phone", v: company.phone, href: "tel:+919876543210" },
                { i: Mail, l: "Email", v: company.email, href: "mailto:hello@kpconstructions.in" },
                { i: MapPin, l: "Head office", v: company.hq },
                { i: Clock, l: "Hours", v: company.hours },
              ].map((c) => {
                const Inner = (
                  <>
                    <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/15 bg-white/5"><c.i className="h-5 w-5" /></div>
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.18em] text-white/45">{c.l}</div>
                      <div className="mt-1 font-display text-xl tracking-tight">{c.v}</div>
                    </div>
                  </>
                );
                return (
                  <li key={c.l}>
                    {c.href ? (
                      <a href={c.href} className="flex items-center gap-4 transition-opacity hover:opacity-80">{Inner}</a>
                    ) : (
                      <div className="flex items-center gap-4">{Inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mt-10 flex items-center gap-3">
              {[Linkedin, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" aria-label="social" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition-colors hover:bg-white hover:text-ink">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            <div className="mt-auto pt-16">
              <div aria-hidden className="font-display text-[clamp(60px,9vw,140px)] leading-[0.85] tracking-[-0.05em] text-white/[0.07] select-none">
                KP
                <br />
                Constructions
              </div>
            </div>
          </div>
        </aside>

        {/* RIGHT — light form */}
        <div className="relative flex items-center bg-paper px-6 py-16 sm:px-10 lg:px-16 lg:py-20">
          <div className="w-full max-w-xl">
            {sent ? (
              <div className="flex flex-col items-start py-10">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-green text-white"><CheckCircle2 className="h-7 w-7" /></div>
                <h2 className="mt-8 font-display text-4xl tracking-tight lg:text-5xl">Brief received.</h2>
                <p className="mt-4 max-w-md text-[16px] text-muted-ink">A senior engineer will respond within one business day. We will reach out by phone first, then follow up by email with a scoped proposal.</p>
                <button onClick={() => setSent(false)} className="mt-8 text-sm font-medium underline">Send another brief</button>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.22em] text-blue">/ Project brief</div>
                  <h2 className="mt-3 font-display text-3xl tracking-tight lg:text-4xl">A few details to get started.</h2>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Your name" name="name" placeholder="Anand Kumar" />
                  <Field label="Email" name="email" type="email" placeholder="you@company.com" />
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Phone" name="phone" placeholder="+91" />
                  <Field label="Project location" name="location" placeholder="Trichy / Madurai / …" />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.18em] text-muted-ink">Project type</label>
                  <select required className="mt-2 h-12 w-full rounded-xl border border-line bg-paper px-4 text-[15px] outline-none focus:border-ink">
                    <option>Industrial</option><option>Commercial</option><option>Residential</option>
                    <option>Steel structure</option><option>Infrastructure</option><option>Turnkey</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.18em] text-muted-ink">Tell us about your project</label>
                  <textarea required rows={4} className="mt-2 w-full rounded-xl border border-line bg-paper p-4 text-[15px] outline-none focus:border-ink" placeholder="Site, scope, timeline…" />
                </div>
                <button className="group inline-flex h-14 w-full items-center justify-between gap-2 rounded-full bg-ink pl-7 pr-2 text-[15px] font-medium text-white">
                  Send brief
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-blue to-green text-white transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight className="h-5 w-5" /></span>
                </button>
                <p className="text-xs text-muted-ink">We will only use your details to respond to this brief.</p>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Full-bleed map strip */}
      <div className="h-[360px] w-full overflow-hidden border-t border-line">
        <iframe
          title="KP Constructions HQ map"
          src="https://www.google.com/maps?q=Tiruchirappalli&output=embed"
          className="h-full w-full grayscale-[0.4]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", placeholder }: { label: string; name: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={name} className="text-[11px] uppercase tracking-[0.18em] text-muted-ink">{label}</label>
      <input id={name} name={name} type={type} required placeholder={placeholder} className="mt-2 h-12 w-full rounded-xl border border-line bg-paper px-4 text-[15px] outline-none focus:border-ink" />
    </div>
  );
}
