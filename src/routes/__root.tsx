import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { LenisProvider } from "@/components/motion/LenisProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { ArrowUpRight } from "lucide-react";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-paper px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-[120px] leading-none text-ink">404</h1>
        <p className="mt-3 text-base text-muted-ink">This page isn't on the blueprint.</p>
        <Link to="/" className="mt-8 inline-flex h-12 items-center rounded-full bg-ink px-6 text-sm font-medium text-white hover:bg-ink-2">
          Return home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-paper px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-3xl text-ink">Something went wrong</h1>
        <p className="mt-2 text-sm text-muted-ink">Refresh or head back home.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button onClick={() => { router.invalidate(); reset(); }} className="inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-white">Try again</button>
          <a href="/" className="inline-flex h-11 items-center rounded-full border border-line px-5 text-sm font-medium">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "KP Constructions — Engineering Tomorrow's Infrastructure" },
      { name: "description", content: "KP Constructions delivers premium residential, commercial, industrial and steel-structure construction across India. Built on precision, safety and trust since 2021." },
      { name: "author", content: "KP Constructions" },
      { name: "theme-color", content: "#111827" },
      { property: "og:site_name", content: "KP Constructions" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500;9..144,600&family=Inter+Tight:wght@400;500;600;700&display=swap" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "GeneralContractor",
          name: "KP Constructions",
          foundingDate: "2021-06",
          areaServed: "IN",
          address: { "@type": "PostalAddress", addressLocality: "Trichy", addressRegion: "Tamil Nadu", addressCountry: "IN" },
          description: "Residential, commercial, industrial and steel structure construction.",
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const location = useRouter().state.location;
  const isAdminOrLogin = location.pathname.startsWith('/admin') || location.pathname === '/login';

  return (
    <QueryClientProvider client={queryClient}>
      <LenisProvider>
        <AmbientBackground />
        {!isAdminOrLogin && <Navbar />}
        <main className="relative min-h-screen">
          <Outlet />
        </main>
        {!isAdminOrLogin && (
          <>
            <Footer />
            {/* Sticky mobile CTA */}
            <div className="fixed bottom-0 inset-x-0 z-40 p-4 pb-5 lg:hidden pointer-events-none">
              <a
                href="/contact"
                className="pointer-events-auto flex h-14 w-full items-center justify-center gap-2 rounded-full bg-ink text-[15px] font-medium text-white shadow-lift backdrop-blur transition-colors hover:bg-ink-2"
              >
                Get Free Quote
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </>
        )}
      </LenisProvider>
    </QueryClientProvider>
  );
}
