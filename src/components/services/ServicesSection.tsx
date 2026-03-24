'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import LogoMarquee from '@/components/ui/LogoMarquee';
import { startGlobalRouteTransition } from '@/components/layout/GlobalRouteTransition';
import { serviceCards } from '@/data/services';

gsap.registerPlugin(ScrollTrigger);

// ─── Data ────────────────────────────────────────────────────────────────────
// Headline lines are defined directly in ServicesHeadline component

// ─── Arrow SVG ───────────────────────────────────────────────────────────────
function ArrowRight() {
  return (
    <svg
      width="18"
      height="13"
      viewBox="0 0 18 13"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M11.5 1L17 6.5M17 6.5L11.5 12M17 6.5H1"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ─── Headline with scroll-triggered word reveal ──────────────────────────────
function ServicesHeadline() {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!headingRef.current) return;

    const words = headingRef.current.querySelectorAll('.s-word');

    gsap.set(words, { opacity: 0, y: 40, filter: 'blur(10px)' });

    const tween = gsap.to(words, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 1.2,
      stagger: 0.04,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: headingRef.current,
        start: 'top 82%',
        end: 'top 30%',
        toggleActions: 'play none none none',
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  const LINES = [
    "We don\u2019t just build",
    "brands, we shape how",
    "people feel about them.",
  ];

  return (
    <div className="px-[24px] pb-[60px] pt-[80px] md:px-[40px] md:pb-[80px] md:pt-[100px]">
      <h2
        ref={headingRef}
        className="ml-auto mr-0 text-right font-bold leading-[1.15] tracking-[-0.03em] text-[#0A0A0B]"
        style={{
          fontFamily: '"Satoshi", sans-serif',
          fontSize: 'clamp(2.5rem, 4.5vw, 4.5rem)',
        }}
      >
        {LINES.map((line, lineIdx) => (
          <span key={lineIdx}>
            {lineIdx > 0 && <br />}
            {line.split(' ').map((word, i) => (
              <span key={`${lineIdx}-${i}`} className="s-word inline-block" style={{ marginRight: '0.25em' }}>
                {word}
              </span>
            ))}
          </span>
        ))}
      </h2>
    </div>
  );
}

// ─── Single service row ──────────────────────────────────────────────────────
function ServiceRow({ service, index }: { service: (typeof serviceCards)[number]; index: number }) {
  const router = useRouter();
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rowRef.current) return;

    const title = rowRef.current.querySelector('.row-title-reveal');
    const img = rowRef.current.querySelector('.row-img');

    if (title) gsap.set(title, { opacity: 0, y: 30, filter: 'blur(10px)' });
    if (img) gsap.set(img, { opacity: 0, y: 40, scale: 0.95, filter: 'blur(10px)' });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: rowRef.current,
        start: 'top 84%',
        end: 'top 40%',
        toggleActions: 'play none none none',
      },
    });

    if (title) {
      tl.to(title, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 1.1,
        ease: 'power3.out',
      });
    }

    if (img) {
      tl.to(
        img,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration: 1.2,
          ease: 'power3.out',
        },
        0.15
      );
    }

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  const handleLearnMoreClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    startGlobalRouteTransition();
    router.push(service.href);
  };

  return (
    <div ref={rowRef} className="relative">
      {/* Top line */}
      <div className="absolute inset-x-0 top-0 h-px bg-[#0f1215]" />

      {/* Desktop: 12-col grid | Mobile: stacked */}
      <div
        className="grid gap-0 py-[8px] md:py-0"
        style={{
          gridTemplateColumns: 'repeat(12, 1fr)',
        }}
      >
        {/* Left: Service title — 4 cols */}
        <div className="col-span-12 flex flex-col justify-between pb-0 pr-0 pt-[24px] md:col-span-4 md:pb-[2.81em] md:pr-[4em] md:pt-[2em]">
          <h3
            className="row-title-reveal font-medium leading-[1.1em] tracking-[-0.03em] text-[#0f1215]"
            style={{
              fontFamily: '"Satoshi", sans-serif',
              fontSize: 'clamp(1.5rem, 2.5vw, 2.5rem)',
              whiteSpace: 'pre-line',
            }}
          >
            {service.title}
          </h3>
        </div>

        {/* Middle: Description + Learn more — 5 cols */}
        <div className="col-span-12 flex flex-col justify-between gap-[2em] pb-[24px] pt-[16px] md:col-span-5 md:pb-[2.81em] md:pr-[4em] md:pt-[2em]">
          <p
            className="leading-[1.4em] tracking-[-0.01em] text-[#0f1215]"
            style={{
              fontFamily: '"Satoshi", sans-serif',
              fontSize: 'clamp(0.915rem, 1.145vw, 1.145rem)',
            }}
          >
            {service.description}
          </p>

          {/* Learn more button */}
          <Link
            href={service.href}
            prefetch
            onClick={handleLearnMoreClick}
            className="group flex w-full max-w-[228px] items-center justify-between border-b border-[#0f1215]/30 pb-[12px] transition-all duration-300 hover:border-[#0f1215]"
          >
            <span
              className="text-[#0f1215] tracking-[-0.01em]"
              style={{
                fontFamily: '"Satoshi", sans-serif',
                fontSize: 'clamp(0.9rem, 1.125vw, 1.125rem)',
              }}
            >
              Learn more
            </span>
            <span className="text-[#0f1215] transition-transform duration-300 group-hover:translate-x-1">
              <ArrowRight />
            </span>
          </Link>
        </div>

        {/* Right: Image — 3 cols */}
        <div className="hidden items-center justify-center py-[16px] md:col-span-3 md:flex md:justify-end md:py-[24px]">
          <div className="row-img relative aspect-square max-h-[352px] w-full overflow-hidden rounded-lg md:max-w-[21.375em] bg-[#0f1215]/5">
            <Image
              src={service.image}
              alt={service.title.replace('\n', ' ')}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* Bottom line on last item */}
      {index === serviceCards.length - 1 && (
        <div className="absolute inset-x-0 bottom-0 h-px bg-[#0f1215]" />
      )}
    </div>
  );
}
// ─── Exported section ────────────────────────────────────────────────────────
export default function ServicesSection() {
  const router = useRouter();

  useEffect(() => {
    for (const service of serviceCards) {
      router.prefetch(service.href);
    }
  }, [router]);

  return (
    <section className="bg-white">
      {/* Big headline */}
      <ServicesHeadline />

      {/* Service rows */}
      <div className="px-[24px] pb-[80px] md:px-[40px] md:pb-[100px]">
        {serviceCards.map((service, i) => (
          <ServiceRow key={service.slug} service={service} index={i} />
        ))}
      </div>

      {/* Logo marquee */}
      <LogoMarquee />
    </section>
  );
}
