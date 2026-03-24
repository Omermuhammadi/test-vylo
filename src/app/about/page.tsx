import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import AboutIntro from "@/components/about/AboutIntro";
import AboutProcess from "@/components/about/AboutProcess";
import AboutConversionCTA from "@/components/about/AboutConversionCTA";
import Expertise from "@/components/about/Expertise";
import ExpertiseCards from "@/components/about/ExpertiseCards";
import IndustriesSection from "@/components/sections/IndustriesSection";
import { AwardsBlock, TestimonialsBlock } from "@/components/sections/TestimonialsSection";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "About Us — Meet the VYLO Studio Team",
  description:
    "Meet the team behind VYLO Studio. We combine strategy, AI, analytics, and creative design to help small businesses compete at enterprise level.",
  openGraph: {
    title: "About VYLO Studio — Digital Growth Agency",
    description:
      "Strategy, AI, analytics, and creative design — all under one roof.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutIntro />
      <IndustriesSection />
      <Expertise />
      <AboutProcess />
      <AwardsBlock />
      <TestimonialsBlock />
      <AboutConversionCTA />
      <ExpertiseCards />
      <Footer />
    </>
  );
}
