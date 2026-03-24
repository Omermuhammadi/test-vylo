'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { PointerEvent as ReactPointerEvent } from 'react';
import {
  BriefcaseBusiness,
  Building2,
  Camera,
  Car,
  Dumbbell,
  GraduationCap,
  HardHat,
  Home,
  Hotel,
  Megaphone,
  PlugZap,
  Scale,
  Scissors,
  ShoppingCart,
  Sparkles,
  Stethoscope,
  Store,
  UtensilsCrossed,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { industries, type IndustryIcon } from '@/data/industries';

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<IndustryIcon, LucideIcon> = {
  'building-2': Building2,
  'briefcase-business': BriefcaseBusiness,
  'graduation-cap': GraduationCap,
  hotel: Hotel,
  'utensils-crossed': UtensilsCrossed,
  store: Store,
  'shopping-cart': ShoppingCart,
  scissors: Scissors,
  dumbbell: Dumbbell,
  sparkles: Sparkles,
  stethoscope: Stethoscope,
  'hard-hat': HardHat,
  wrench: Wrench,
  'plug-zap': PlugZap,
  home: Home,
  car: Car,
  scale: Scale,
  camera: Camera,
  megaphone: Megaphone,
};

export default function IndustriesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const rafRef = useRef<number | null>(null);
  const pointerRef = useRef<{
    x: number;
    y: number;
    target: HTMLAnchorElement | null;
  }>({ x: 18, y: 8, target: null });

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const setGlassPointer = (target: HTMLAnchorElement, x: number, y: number) => {
    target.style.setProperty('--glass-x', `${x}%`);
    target.style.setProperty('--glass-y', `${y}%`);
  };

  const handleItemPointerEnter = (event: ReactPointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType === 'touch') return;

    setGlassPointer(event.currentTarget, 18, 8);
  };

  const handleItemPointerMove = (event: ReactPointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType === 'touch') return;

    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    pointerRef.current = { x, y, target };

    if (rafRef.current !== null) return;

    rafRef.current = requestAnimationFrame(() => {
      const { target: nextTarget, x: nextX, y: nextY } = pointerRef.current;

      if (nextTarget) {
        setGlassPointer(nextTarget, nextX, nextY);
      }

      rafRef.current = null;
    });
  };

  const handleItemPointerLeave = (event: ReactPointerEvent<HTMLAnchorElement>) => {
    setGlassPointer(event.currentTarget, 18, 8);
  };

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const titleWords = gsap.utils.toArray<HTMLElement>('.industry-title-word');

        gsap.from(titleWords, {
          yPercent: 100,
          opacity: 0,
          duration: 0.65,
          stagger: 0.04,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        });
      });

      return () => {
        mm.revert();
      };
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-[var(--bg-secondary)] py-20 text-[var(--text-primary)] md:py-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.025)_1px,transparent_1px)] bg-[size:56px_56px] opacity-30" />
        <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-[var(--accent)]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[116rem] px-6 md:px-12 lg:px-16">
        <header className="mb-10 max-w-5xl md:mb-12">
          <h2
            className="mb-4 font-semibold tracking-[-0.03em] text-[var(--text-primary)]"
            style={{
              fontFamily: '"Satoshi", sans-serif',
              fontSize: 'clamp(2.15rem, 3.2vw, 3.45rem)',
              lineHeight: 1.02,
            }}
          >
            {'Industries We Work With'.split(' ').map((word, index) => (
              <span key={`${word}-${index}`} className="inline-block overflow-hidden pr-[0.22em]">
                <span className="industry-title-word inline-block">{word}</span>
              </span>
            ))}
          </h2>

          <p className="max-w-4xl font-body text-base leading-[1.45] text-[var(--text-body)] md:text-[1.05rem]">
            We partner with ambitious small businesses and local brands, tailoring positioning, websites,
            and performance marketing to match each market&apos;s real buying behavior.
          </p>
        </header>

        <div className="industry-list-grid border-t border-[var(--border)] pt-3">
          <div className="columns-1 gap-6 sm:columns-2 lg:columns-4">
            {industries.map((industry) => {
              const Icon = iconMap[industry.icon];

              return (
                <Link
                  key={industry.slug}
                  href={industry.href}
                  className="industry-row-item group relative mb-3 inline-flex w-full break-inside-avoid items-center gap-4 rounded-[18px] px-2 py-2.5 transition-all duration-300"
                  onPointerEnter={handleItemPointerEnter}
                  onPointerMove={handleItemPointerMove}
                  onPointerLeave={handleItemPointerLeave}
                >
                  <span className="pointer-events-none absolute inset-0 rounded-[18px] border border-transparent opacity-0 backdrop-blur-none transition-all duration-300 group-hover:border-black/[0.06] group-hover:bg-black/[0.02] group-hover:opacity-100 group-hover:backdrop-blur-2xl group-hover:shadow-[0_18px_38px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,1)]" />
                  <span className="pointer-events-none absolute inset-x-2 top-0 h-px rounded-full bg-gradient-to-r from-transparent via-white to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span
                    className="pointer-events-none absolute inset-0 rounded-[18px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        'radial-gradient(circle at var(--glass-x, 18%) var(--glass-y, 8%), rgba(255,255,255,0.9), rgba(255,255,255,0.4) 28%, rgba(255,255,255,0.02) 52%, transparent 76%)',
                    }}
                  />
                  <span
                    className="pointer-events-none absolute inset-0 rounded-[18px] opacity-0 mix-blend-screen transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        'radial-gradient(circle at calc(var(--glass-x, 18%) + 12%) calc(var(--glass-y, 8%) + 6%), rgba(255,255,255,0.6), transparent 42%)',
                    }}
                  />

                  <span className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-transparent text-[var(--text-primary)] transition-all duration-300 group-hover:border-[var(--accent)]/30 group-hover:bg-white group-hover:shadow-sm">
                    <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                  </span>

                  <span className="relative font-body text-[1.01rem] font-semibold leading-tight text-[var(--text-primary)] transition-colors duration-300 group-hover:text-[var(--text-primary)]">
                    {industry.name}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
