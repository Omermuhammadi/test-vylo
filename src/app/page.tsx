import HeroSection from "@/components/home/HeroSection";
import HeroScroll from "@/components/hero/HeroScroll";
import AboutBlurb from "@/components/home/AboutBlurb";
import ServicesSection from "@/components/services/ServicesSection";
import FeaturedWork from "@/components/home/FeaturedWork";
import IndustriesSection from "@/components/sections/IndustriesSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import Philosophy from "@/components/home/Philosophy";
import FooterCTA from "@/components/layout/FooterCTA";

export default function Home() {
  return (
    <>
      <HeroSection />
      <HeroScroll />
      <AboutBlurb />
      <ServicesSection />
      <FeaturedWork />
      <IndustriesSection />
      <TestimonialsSection />
      <Philosophy />
      <FooterCTA />
    </>
  );
}
