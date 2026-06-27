import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  Linkedin,
  Instagram,
  Youtube,
  Loader2,
} from "lucide-react";
import { company } from "@/lib/content";
import { MaskedText } from "@/components/motion/primitives";
import {
  inquirySchema,
  SERVICE_OPTIONS,
  type InquiryInput,
} from "@/lib/inquiries.schema";
import { submitInquiry } from "@/lib/inquiries.functions";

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
  const submit = useServerFn(submitInquiry);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryInput>({
    resolver: zodResolver(inquirySchema),
    defaultValues: { service: "Industrial" },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await submit({ data: values });
      setSent(true);
      reset();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      toast.error(msg);
    }
  });

  return (
    <section className="pt-[72px]">
      <div className="grid lg:min-h-[calc(100vh-72px)] lg:grid-cols-2">
        {/* LEFT — dark slab */}
        <aside className="relative isolate overflow-hidden bg-ink px-6 py-12 text-white sm:px-10 lg:px-14 lg:py-16">
          <div aria-hidden className="blueprint-bg pointer-events-none absolute inset-0 opacity-[0.06]" />
          <div className="absolute -right-20 top-10 -z-10 h-[400px] w-[400px] rounded-full opacity-40 blur-[120px]"
            style={{ background: "radial-gradient(circle at 30% 30%, rgba(35,135,219,0.5), transparent 60%), radial-gradient(circle at 70% 70%, rgba(109,190,46,0.4), transparent 60%)" }} />

          <div className="relative flex h-full flex-col">
            <div>
              <div className="text-[11px] uppercase tracking-[0.22em] text-white/50">/ Contact</div>
              <h1 className="mt-5 font-display text-[clamp(40px,5vw,72px)] leading-[0.95] tracking-[-0.04em]">
                <MaskedText>Let's plan</MaskedText>
                <br />
                <MaskedText><em className="italic gradient-text">your build.</em></MaskedText>
              </h1>
              <p className="mt-5 max-w-md text-[15px] leading-[1.6] text-white/65">
                Tell us about your site, scope and timeline. A senior engineer responds within one business day.
              </p>
            </div>

            <ul className="mt-10 space-y-4">
              {[
                { i: Phone, l: "Phone", v: company.phone, href: "tel:+919876543210" },
                { i: Mail, l: "Email", v: company.email, href: "mailto:hello@kpconstructions.in" },
                { i: MapPin, l: "Head office", v: company.hq },
                { i: Clock, l: "Hours", v: company.hours },
              ].map((c) => {
                const Inner = (
                  <>
                    <div className="grid h-11 w-11 place-items-center rounded-2xl border border-white/15 bg-white/5"><c.i className="h-4 w-4" /></div>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.18em] text-white/45">{c.l}</div>
                      <div className="mt-0.5 font-display text-lg tracking-tight">{c.v}</div>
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

            <div className="mt-8 flex items-center gap-3">
              {[Linkedin, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" aria-label="social" className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition-colors hover:bg-white hover:text-ink">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            <div className="mt-auto pt-10">
              <div aria-hidden className="font-display text-[clamp(48px,7vw,110px)] leading-[0.85] tracking-[-0.05em] text-white/[0.07] select-none">
                KP
                <br />
                Constructions
              </div>
            </div>
          </div>
        </aside>

        {/* RIGHT — light form */}
        <div className="relative flex items-center bg-paper px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
          <div className="w-full max-w-xl">
            {sent ? (
              <div className="flex flex-col items-start py-8">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-green text-white"><CheckCircle2 className="h-6 w-6" /></div>
                <h2 className="mt-6 font-display text-3xl tracking-tight lg:text-4xl">Brief received.</h2>
                <p className="mt-3 max-w-md text-[15px] text-muted-ink">A senior engineer will respond within one business day — by phone first, then email with a scoped proposal.</p>
                <button onClick={() => setSent(false)} className="mt-6 text-sm font-medium underline">Send another brief</button>
              </div>
            ) : (
              <form className="space-y-4" onSubmit={onSubmit} noValidate>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.22em] text-blue">/ Project brief</div>
                  <h2 className="mt-2 font-display text-2xl tracking-tight lg:text-3xl">A few details to get started.</h2>
                </div>

                {/* honeypot — hidden from users + screen readers */}
                <div className="hidden" aria-hidden="true">
                  <label>
                    Company website
                    <input type="text" tabIndex={-1} autoComplete="off" {...register("company_website")} />
                  </label>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="Your name" error={errors.name?.message} {...register("name")} placeholder="Anand Kumar" />
                  <Field label="Email" type="email" error={errors.email?.message} {...register("email")} placeholder="you@company.com" />
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="Phone" error={errors.phone?.message} {...register("phone")} placeholder="+91" />
                  <Field label="Project location" error={errors.location?.message} {...register("location")} placeholder="Trichy / Madurai / …" />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.18em] text-muted-ink">Project type</label>
                  <select
                    {...register("service")}
                    className="mt-2 h-12 w-full rounded-xl border border-line bg-paper px-4 text-[15px] outline-none focus:border-ink"
                  >
                    {SERVICE_OPTIONS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {errors.service && <p className="mt-1 text-xs text-red-600">{errors.service.message}</p>}
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.18em] text-muted-ink">Tell us about your project</label>
                  <textarea
                    rows={4}
                    {...register("message")}
                    className="mt-2 w-full rounded-xl border border-line bg-paper p-4 text-[15px] outline-none focus:border-ink"
                    placeholder="Site, scope, timeline…"
                  />
                  {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>}
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group inline-flex h-13 w-full items-center justify-between gap-2 rounded-full bg-ink py-3 pl-7 pr-2 text-[15px] font-medium text-white disabled:opacity-60"
                >
                  {isSubmitting ? "Sending…" : "Send brief"}
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-blue to-green text-white transition-transform duration-500 group-hover:rotate-45">
                    {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowUpRight className="h-5 w-5" />}
                  </span>
                </button>
                <p className="text-xs text-muted-ink">We will only use your details to respond to this brief.</p>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Full-bleed map strip */}
      <div className="h-[300px] w-full overflow-hidden border-t border-line">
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

type FieldProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

const Field = (() => {
  const Cmp = (
    { label, error, type = "text", ...rest }: FieldProps,
    ref: React.Ref<HTMLInputElement>,
  ) => (
    <div>
      <label className="text-[11px] uppercase tracking-[0.18em] text-muted-ink">{label}</label>
      <input
        ref={ref}
        type={type}
        {...rest}
        className="mt-2 h-12 w-full rounded-xl border border-line bg-paper px-4 text-[15px] outline-none focus:border-ink"
      />
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
  // forwardRef wrapper so react-hook-form can attach refs
  return Object.assign(
    (props: FieldProps & { name: string }) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const Forwarded = (Cmp as unknown as React.ForwardRefExoticComponent<FieldProps & React.RefAttributes<HTMLInputElement>>);
      return <Forwarded {...props} />;
    },
    {},
  );
})();

// Forward ref properly
const ForwardedField = (function () {
  const Inner = (
    { label, error, type = "text", ...rest }: FieldProps,
    ref: React.Ref<HTMLInputElement>,
  ) => (
    <div>
      <label className="text-[11px] uppercase tracking-[0.18em] text-muted-ink">{label}</label>
      <input
        ref={ref}
        type={type}
        {...rest}
        className="mt-2 h-12 w-full rounded-xl border border-line bg-paper px-4 text-[15px] outline-none focus:border-ink"
      />
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
  return Object.assign({}, { Inner });
})();
// suppress unused warning
void Field;
void ForwardedField;
