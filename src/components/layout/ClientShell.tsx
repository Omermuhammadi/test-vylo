"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Navigation from "./Navigation";
import PageTransition from "./PageTransition";
import CustomCursor from "@/components/ui/CustomCursor";
import NoiseOverlay from "@/components/ui/NoiseOverlay";
import ScrollProgress from "@/components/ui/ScrollProgress";
import type { ContactIntent } from "@/lib/contactOverlay";

const ContactOverlay = dynamic(() => import("./ContactOverlay"), {
  ssr: false,
});

interface ClientShellProps {
  children: React.ReactNode;
}

export default function ClientShell({ children }: ClientShellProps) {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [contactIntent, setContactIntent] = useState<ContactIntent>("general");

  useEffect(() => {
    const openHandler = (event: Event) => {
      const detail = (event as CustomEvent<{ intent?: ContactIntent }>).detail;
      setContactIntent(detail?.intent === "book-call" ? "book-call" : "general");
      setIsContactOpen(true);
    };

    window.addEventListener("open-contact-overlay", openHandler);
    return () => window.removeEventListener("open-contact-overlay", openHandler);
  }, []);

  return (
    <>
      <CustomCursor />
      <NoiseOverlay />
      <Navigation
        onContactClick={() => {
          setContactIntent("general");
          setIsContactOpen(true);
        }}
      />
      <ContactOverlay
        isOpen={isContactOpen}
        intent={contactIntent}
        onClose={() => setIsContactOpen(false)}
      />
      <ScrollProgress />
      <main id="main-content">
        <PageTransition>{children}</PageTransition>
      </main>
    </>
  );
}
