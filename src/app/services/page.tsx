import type { Metadata } from "next";
import ServicesIndex from "@/components/services/ServicesIndex";

export const metadata: Metadata = {
  title: "Services — Digital Growth Systems",
  description:
    "Explore VYLO Studio services for small-business growth: branding, web design, web development, performance marketing, AI chatbots, and automated booking systems.",
  openGraph: {
    title: "VYLO Services — Growth Systems for Small Businesses",
    description:
      "A focused services hub covering strategy, design, marketing, and automation systems that help small businesses scale.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

export default function ServicesPage() {
  return <ServicesIndex />;
}
