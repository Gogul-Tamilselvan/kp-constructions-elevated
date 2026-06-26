import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { About } from "@/components/home/About";
import { WhyBento } from "@/components/home/WhyBento";
import { ServicesPanels } from "@/components/home/ServicesPanels";
import { ExpertiseTimeline } from "@/components/home/ExpertiseTimeline";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { OngoingProjects } from "@/components/home/OngoingProjects";
import { QualitySafety } from "@/components/home/QualitySafety";
import { WorkProcess } from "@/components/home/WorkProcess";
import { Testimonials } from "@/components/home/Testimonials";
import { FAQ } from "@/components/home/FAQ";
import { BlogTeaser } from "@/components/home/BlogTeaser";
import { ContactCTA } from "@/components/home/ContactCTA";
import { Contact } from "@/components/home/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KP Constructions — Engineering Tomorrow's Infrastructure" },
      { name: "description", content: "Premium residential, commercial, industrial and steel-structure construction across South India. KP Constructions delivers on-time, on-quality, on-budget." },
      { property: "og:title", content: "KP Constructions — Engineering Tomorrow's Infrastructure" },
      { property: "og:description", content: "Premium residential, commercial, industrial and steel-structure construction across South India." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <WhyBento />
      <ServicesPanels />
      <ExpertiseTimeline />
      <FeaturedProjects />
      <OngoingProjects />
      <QualitySafety />
      <WorkProcess />
      <Testimonials />
      <FAQ />
      <BlogTeaser />
      <ContactCTA />
      <Contact />
      <Footer />
    </main>
  );
}
