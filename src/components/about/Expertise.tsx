"use client";

import { useRef, useLayoutEffect } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ExpertiseBlock {
  eyebrow: string;
  title: string;
  summary: string;
  href: string;
  items: string[];
}

const blocks: ExpertiseBlock[] = [
  {
    eyebrow: "Strategy",
    title: "Position your business to compete with confidence",
    summary:
      "We shape a practical plan around your audience, offer, and market so every execution decision has a clear reason.",
    href: "/services/branding",
    items: [
      "Growth Strategy",
      "Market Research",
      "Brand Positioning",
      "Competitive Analysis",
      "Customer Journey Mapping",
    ],
  },
  {
    eyebrow: "Marketing",
    title: "Build demand through channels that convert",
    summary:
      "We focus on lead quality and return, not vanity metrics, so your marketing budget supports real business outcomes.",
    href: "/services/marketing",
    items: [
      "Paid Advertising (Google, Meta, TikTok)",
      "SEO & Content Marketing",
      "Social Media Management",
      "Email Marketing Automation",
      "Local Search Optimization",
    ],
  },
  {
    eyebrow: "Technology",
    title: "Create digital experiences built for conversion",
    summary:
      "From landing pages to full websites, we design and build systems that are fast, clear, and ready to scale.",
    href: "/services/web-design",
    items: [
      "Web Design & Development",
      "AI-Powered Automation",
      "Ecommerce Solutions",
      "CRM Integration",
      "Analytics Dashboards",
    ],
  },
  {
    eyebrow: "AI Solutions",
    title: "Use automation where it saves time and increases output",
    summary:
      "We apply AI where it improves operations and customer experience, without creating unnecessary complexity.",
    href: "/services/webflow-development",
    items: [
      "AI Chatbots & Assistants",
      "Predictive Analytics",
      "Content Generation Pipelines",
      "Process Automation",
      "Data-Driven Insights",
    ],
  },
];

export default function Expertise() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".expertise-header",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        ".expertise-block",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".expertise-blocks",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[var(--bg-secondary)] px-8 py-24 md:px-14 md:py-32">
      <div className="mx-auto max-w-[1280px]">
        {/* Header */}
        <div className="expertise-header mb-12 md:mb-14">
          <h2 className="mb-3 text-[0.76rem] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
            AREA OF EXPERTISE
          </h2>
          <p
            className="max-w-4xl text-[var(--text-primary)]"
            style={{
              fontFamily: '"Satoshi", sans-serif',
              fontSize: "clamp(1.45rem, 2.6vw, 2.35rem)",
              lineHeight: 1.2,
              letterSpacing: "-0.025em",
            }}
          >
            A focused team of specialists combining strategy, marketing,
            technology, and AI implementation to improve how your business is
            discovered, trusted, and chosen.
          </p>
        </div>

        <div className="expertise-blocks grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          {blocks.map((block) => (
            <article
              key={block.eyebrow}
              className="expertise-block rounded-2xl border border-[var(--border)] bg-white/70 p-6 md:p-7"
            >
              <p className="mb-2 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                {block.eyebrow}
              </p>
              <h3
                className="mb-3 text-[var(--text-primary)]"
                style={{
                  fontFamily: '"Satoshi", sans-serif',
                  fontSize: "clamp(1.2rem, 2.1vw, 1.72rem)",
                  lineHeight: 1.18,
                  letterSpacing: "-0.02em",
                }}
              >
                {block.title}
              </h3>

              <p className="mb-4 text-[0.98rem] leading-[1.58] text-[var(--text-body)]">
                {block.summary}
              </p>

              <ul className="mb-5 grid gap-2">
                {block.items.map((item) => (
                  <li
                    key={item}
                    className="text-[0.95rem] leading-[1.45] text-[var(--text-body)]"
                  >
                    • {item}
                  </li>
                ))}
              </ul>

              <Link
                href={block.href}
                className="inline-flex border-b border-[var(--text-primary)]/35 pb-1 text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)] transition-opacity duration-300 hover:opacity-70"
                data-cursor="pointer"
              >
                Explore Service
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
