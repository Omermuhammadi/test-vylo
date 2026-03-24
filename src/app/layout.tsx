import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono, Outfit, Manrope } from "next/font/google";
import "./globals.css";

import ClientShell from "@/components/layout/ClientShell";

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-hero",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vylostudio.com"),
  title: {
    default: "VYLO Studio — Digital Growth Agency",
    template: "%s | VYLO Studio",
  },
  description:
    "VYLO Studio helps small businesses scale with AI solutions, web design, data analytics, and digital marketing. Enterprise-grade digital services, accessible pricing.",
  keywords: [
    "digital marketing agency",
    "small business growth",
    "AI solutions",
    "web design",
    "data analytics",
    "paid ads",
    "SEO agency",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "VYLO Studio",
    title: "VYLO Studio — We Scale Businesses That Matter",
    description:
      "Digital growth agency combining AI, analytics, and design to scale small businesses.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@vylostudio",
  },
  robots: { index: true, follow: true },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "VYLO Studio",
  url: "https://vylostudio.com",
  description:
    "Digital growth agency helping small businesses scale with AI, analytics, and design.",
  contactPoint: {
    "@type": "ContactPoint",
    email: "hello@vylostudio.com",
  },
  sameAs: [
    "https://twitter.com/vylostudio",
    "https://instagram.com/vylostudio",
    "https://linkedin.com/company/vylostudio",
  ],
};

const siteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "VYLO Studio",
  url: "https://vylostudio.com",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${syne.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} ${outfit.variable} ${manrope.variable} antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }}
        />
      </head>
      <body className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] overflow-x-hidden">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[999] focus:px-4 focus:py-2 focus:bg-[var(--accent)] focus:text-white focus:rounded-full focus:text-sm focus:font-medium"
        >
          Skip to content
        </a>
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
