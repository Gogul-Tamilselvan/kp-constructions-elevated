import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { WhyBento } from "@/components/home/WhyBento";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { Testimonials } from "@/components/home/Testimonials";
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
      <Hero />
      <Marquee />
      <WhyBento />
      <FeaturedProjects />
      <Testimonials />
      <ContactCTA />
    </>
  );
}
