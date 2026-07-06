import { createFileRoute } from "@tanstack/react-router";
import { Marquee } from "@/components/home/Marquee";
import { ScrollShowcase } from "@/components/home/ScrollShowcase";
import { WhyBento } from "@/components/home/WhyBento";
import { ServicesPanels } from "@/components/home/ServicesPanels";
import { WorkProcess } from "@/components/home/WorkProcess";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { OngoingProjects } from "@/components/home/OngoingProjects";
import { Testimonials } from "@/components/home/Testimonials";
import { FAQ } from "@/components/home/FAQ";
import { ContactCTA } from "@/components/home/ContactCTA";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KP Constructions — Engineering Tomorrow's Infrastructure" },
      { name: "description", content: "Premium residential, commercial, industrial and steel-structure construction across South India. On-time, on-quality, on-budget — delivered by senior engineers." },
      { property: "og:title", content: "KP Constructions — Engineering Tomorrow's Infrastructure" },
      { property: "og:description", content: "Premium construction across South India. Industrial, commercial, residential and steel-structure projects delivered with discipline." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <ScrollShowcase />
      <Marquee />
      <WhyBento />
      <ServicesPanels />
      <WorkProcess />
      <FeaturedProjects />
      <OngoingProjects />
      <Testimonials />
      <FAQ />
      <ContactCTA />
    </>
  );
}
