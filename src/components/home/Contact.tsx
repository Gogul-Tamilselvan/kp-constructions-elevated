import { useState } from "react";
import { ArrowUpRight, Mail, MapPin, Phone, Clock, CheckCircle2 } from "lucide-react";
import { company } from "@/lib/content";
import { FadeUp, MaskedText, BlueprintGrid } from "@/components/motion/primitives";

export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="section-y relative overflow-hidden">
      <BlueprintGrid className="opacity-50" />
      <div className="container-x relative grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        {/* LEFT */}
        <div>
          <div className="text-[11px] uppercase tracking-[0.22em] text-muted-ink">/ Contact</div>
          <h2 className="mt-5 font-display text-[clamp(40px,5vw,68px)] leading-[1] tracking-[-0.035em] text-balance">
            <MaskedText>Let's plan</MaskedText>
            <br />
            <MaskedText><em className="italic gradient-text">your build.</em></MaskedText>
          </h2>

          <ul className="mt-12 space-y-7">
            {[
              { i: Phone, l: "Phone", v: company.phone },
              { i: Mail, l: "Email", v: company.email },
              { i: MapPin, l: "Office", v: company.hq },
              { i: Clock, l: "Hours", v: company.hours },
            ].map((c) => (
              <li key={c.l} className="flex items-start gap-4 border-b border-line pb-7">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-soft text-blue"><c.i className="h-5 w-5" /></div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.18em] text-muted-ink">{c.l}</div>
                  <div className="mt-1 font-display text-xl tracking-tight">{c.v}</div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 overflow-hidden rounded-[24px] border border-line">
            <iframe
              title="KP Constructions HQ map"
              src="https://www.google.com/maps?q=Tiruchirappalli&output=embed"
              className="h-[260px] w-full grayscale-[0.4]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* RIGHT — glass form */}
        <FadeUp className="relative">
          <div className="relative rounded-[32px] border border-white/60 bg-white/70 p-8 shadow-lift backdrop-blur-xl md:p-10">
            {sent ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-green text-white"><CheckCircle2 className="h-7 w-7" /></div>
                <h3 className="mt-6 font-display text-3xl tracking-tight">Brief received.</h3>
                <p className="mt-3 max-w-sm text-[15px] text-muted-ink">A senior engineer will respond within one business day.</p>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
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
              </form>
            )}
          </div>
        </FadeUp>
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
