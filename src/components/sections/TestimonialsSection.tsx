'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useInView, useSpring, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';
import { openContactOverlay } from '@/lib/contactOverlay';

gsap.registerPlugin(ScrollTrigger);

const MotionImage = motion.create(Image);

// ─── Arrow SVG ───────────────────────────────────────────────────────────────
function ArrowRight() {
  return (
    <svg width="18" height="13" viewBox="0 0 18 13" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M11.5 1L17 6.5M17 6.5L11.5 12M17 6.5H1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Testimonials Data ───────────────────────────────────────────────────────
const TESTIMONIALS = [
  {
    name: 'Ron Rof\u00e9',
    company: 'Rainfall - Venture Capital',
    quote: 'Working with Vylo is an absolute pleasure, they are artists of their craft, work with passion and patience to understand the objective and reach it in an ultimate way!',
    image: '/assets/images/667ae964fcd573a2a10160dc_1646153912707.webp',
  },
  {
    name: 'Moritz Spranger',
    company: 'Cula',
    quote: 'Imagine a team of wizards from proposal to website launch \u2013 that\u2019s how magically focused their execution was!',
    image: '/assets/images/667ae8a26688ee7fc5b9550c_1695057471482.webp',
  },
  {
    name: 'Katie Kearsey',
    company: 'Right Side Up',
    quote: 'We had a wonderful experience working with Vylo for our recent website redesign. They helped us evolve our brand and level up our website, and we\u2019re incredibly proud of where we netted out.',
    image: '/assets/images/667ae8e32f13725553690e91_6564a71eafd6c0c2a1a49006_0.webp',
  },
  {
    name: 'Eugene Ernoult',
    company: 'Weglot',
    quote: 'Vylo was efficient and proactive in achieving quality results. The final output was well made and created a huge impact with regards to brand awareness for our brand. Their response timing was always on point as well.',
    image: '/assets/images/667ae8f98e07e4a0fc971c5d_651434df8ac15a6b417c94bb_Eugene_01.webp',
  },
];

// ─── Animated Counter ────────────────────────────────────────────────────────
function AnimatedCounter({ endValue, suffix = '' }: { endValue: number; suffix?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const spring = useSpring(0, { bounce: 0, duration: 2500 });
  const display = useTransform(spring, (current) => `${Math.floor(current)}${suffix}`);

  useEffect(() => {
    if (inView) spring.set(endValue);
  }, [inView, spring, endValue]);

  return <motion.span ref={ref}>{display}</motion.span>;
}

// ─── Slider Dots ─────────────────────────────────────────────────────────────
function SliderDots({ count, active, onSelect }: { count: number; active: number; onSelect: (i: number) => void }) {
  return (
    <div className="flex flex-col gap-3">
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          onClick={() => onSelect(i)}
          className={`h-2 w-2 rounded-full transition-all duration-300 md:h-2.5 md:w-2.5 ${
            i === active ? 'bg-vylo-accent scale-110' : 'bg-[#e2e2e2] hover:bg-[#c0c0c0]'
          }`}
          aria-label={`Go to slide ${i + 1}`}
        />
      ))}
    </div>
  );
}

// ─── Testimonials Section ────────────────────────────────────────────────────
export function TestimonialsBlock() {
  const [active, setActive] = useState(0);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startAuto = useCallback(() => {
    if (autoRef.current) clearInterval(autoRef.current);
    autoRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
  }, []);

  useEffect(() => {
    startAuto();
    return () => { if (autoRef.current) clearInterval(autoRef.current); };
  }, [startAuto]);

  const handleSelect = (i: number) => {
    setActive(i);
    startAuto();
  };

  // Heading reveal
  useEffect(() => {
    if (!headingRef.current) return;
    const words = headingRef.current.querySelectorAll('.t-word');
    gsap.set(words, { opacity: 0, y: 40, filter: 'blur(10px)' });
    gsap.to(words, {
      opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2, stagger: 0.05, ease: 'power3.out',
      scrollTrigger: { trigger: headingRef.current, start: 'top 80%', toggleActions: 'play none none none' },
    });
  }, []);

  const t = TESTIMONIALS[active];

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[90rem] px-[24px] pb-[80px] pt-[120px] md:px-[40px] md:pb-[120px] md:pt-[160px]">
        {/* Tag — top left */}
        <div className="mb-[16px] flex items-center gap-[6px]">
          <span className="text-[0.75rem] font-medium uppercase tracking-[0.03em] text-[#7542FF]">&bull;</span>
          <span className="text-[0.75rem] font-medium uppercase tracking-[0.03em] text-[#7542FF]">testimonials</span>
          <span className="text-[0.75rem] font-medium uppercase tracking-[0.03em] text-[#7542FF]">/</span>
        </div>

        {/* Heading — right-aligned, single line, matching refokus c-heading-3 size */}
        <h2
          ref={headingRef}
          className="mb-[40px] text-right font-medium leading-[1em] tracking-[-0.03em] text-[#0f1215]"
          style={{
            fontFamily: '"Satoshi", sans-serif',
            fontSize: 'clamp(2.5rem, 5vw, 5rem)',
          }}
        >
          {'Working with Vylo Studio'.split(' ').map((word, i) => (
            <span key={i} className="t-word inline-block" style={{ marginRight: '0.25em' }}>{word}</span>
          ))}
        </h2>

        {/* Horizontal line */}
        <div className="mb-[60px] h-px w-full bg-[#0f1215]" />

        {/* Content grid: left CTA + center image/dots + right quote */}
        <div className="grid grid-cols-1 gap-[40px] md:grid-cols-12 md:gap-0">
          {/* Left: CTA (3 cols) */}
          <div className="hidden flex-col justify-between md:col-span-3 md:flex">
            <p
              className="mb-[32px] max-w-[220px] leading-[1.4] tracking-[-0.01em] text-[#0f1215]"
              style={{ fontFamily: '"Satoshi", sans-serif', fontSize: '1.125rem' }}
            >
              Take a deeper look at what we do for our clients and partners.
            </p>
            <Link
              href="/projects"
              className="group flex w-full max-w-[228px] items-center justify-between border-b border-[#0f1215]/30 pb-[12px] transition-all duration-300 hover:border-[#0f1215]"
            >
              <span className="text-[#0f1215] tracking-[-0.01em]" style={{ fontFamily: '"Satoshi", sans-serif', fontSize: '1.125rem' }}>
                Portfolio
              </span>
              <span className="text-[#0f1215] transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight />
              </span>
            </Link>
          </div>

          {/* Center: Image + Dots (6 cols) */}
          <div className="flex items-center justify-center gap-[16px] md:col-span-4 md:gap-[24px]">
            {/* Dots */}
            <SliderDots count={TESTIMONIALS.length} active={active} onSelect={handleSelect} />

            {/* Image */}
            <div className="relative h-[240px] w-[200px] overflow-hidden rounded-lg md:h-[260px] md:w-[220px] bg-[#0f1215]/5">
              {TESTIMONIALS.map((item, i) => (
                <MotionImage
                  key={i}
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={false}
                  animate={{ opacity: i === active ? 1 : 0, x: i === active ? 0 : 20 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                />
              ))}
            </div>
          </div>

          {/* Right: Quote + Info (5 cols) */}
          <div className="flex flex-col justify-between md:col-span-5 md:pl-[40px]">
            <div className="relative min-h-[180px]">
              {TESTIMONIALS.map((item, i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 flex flex-col justify-between"
                  initial={false}
                  animate={{ opacity: i === active ? 1 : 0, filter: i === active ? 'blur(0px)' : 'blur(4px)', y: i === active ? 0 : 10 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  style={{ pointerEvents: i === active ? 'auto' : 'none' }}
                >
                  <p
                    className="mb-[24px] leading-[1.4] tracking-[-0.01em] text-[#0f1215]"
                    style={{ fontFamily: '"Satoshi", sans-serif', fontSize: 'clamp(0.95rem, 1.125vw, 1.125rem)' }}
                  >
                    {item.quote}
                  </p>
                  <div>
                    <p className="text-[15px] font-medium leading-[1.8] text-[#0f1215]" style={{ fontFamily: '"Satoshi", sans-serif' }}>
                      {item.name}
                    </p>
                    <p className="text-[0.88rem] leading-[1.3] text-[#686875]" style={{ fontFamily: '"Satoshi", sans-serif' }}>
                      {item.company}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Awards / HIGH-END Section ───────────────────────────────────────────────
export function AwardsBlock() {
  const titleRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!titleRef.current || !descRef.current) return;

    // HIGH-END text reveal with Blur
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: 60, filter: 'blur(10px)' },
      {
        opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2, ease: 'power3.out',
        scrollTrigger: { trigger: titleRef.current, start: 'top 85%', toggleActions: 'play none none none' },
      }
    );

    // Description text reveal with Blur
    const words = descRef.current.querySelectorAll('.a-word');
    gsap.set(words, { opacity: 0, y: 20, filter: 'blur(10px)' });
    gsap.to(words, {
      opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2, stagger: 0.04, ease: 'power3.out',
      scrollTrigger: { trigger: descRef.current, start: 'top 80%', toggleActions: 'play none none none' },
    });
  }, []);

  const descText = "Awards are proof of creativity, impact, and pushing boundaries to create memorable brand experiences that fuel our client\u2019s positioning.";

  return (
    <section className="relative w-full overflow-hidden bg-white text-[#0A0A0B]">
      {/* Top: HIGH-END + Description */}
      <div className="mx-auto max-w-[90rem] px-[24px] pt-[100px] md:px-[40px] md:pt-[160px]">
        <div className="flex flex-col gap-[40px] lg:flex-row lg:items-start lg:justify-between lg:gap-[80px]">
          {/* LEFT: HIGH-END */}
          <div className="w-full lg:w-[58%]">
            <div
              ref={titleRef}
              className="whitespace-nowrap font-medium uppercase leading-[0.9em] tracking-[-0.03em]"
              style={{
                fontFamily: '"Satoshi", sans-serif',
                fontSize: 'clamp(4rem, 10vw, 10rem)',
              }}
            >
              HIGH-END
            </div>
          </div>

          {/* RIGHT: Description */}
          <div className="flex w-full items-start lg:w-[42%] lg:pt-[1em]">
            <h2
              ref={descRef}
              className="max-w-[400px] font-medium leading-[1.4em] tracking-[-0.02em] text-[#0f1215]"
              style={{ fontFamily: '"Satoshi", sans-serif', fontSize: 'clamp(1.1rem, 1.5vw, 1.5rem)' }}
            >
              {descText.split(' ').map((word, i) => (
                <span key={i} className="a-word inline-block" style={{ marginRight: '0.25em' }}>{word}</span>
              ))}
            </h2>
          </div>
        </div>

        {/* Line under HIGH-END */}
        <div className="mt-[40px] h-px w-full bg-[#0f1215]/30 md:mt-[2.5em]" />
      </div>

      {/* Bottom: Stats with purple bars background */}
      <div className="relative min-h-[600px] w-full">
        {/* Purple vertical bars background */}
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage: 'linear-gradient(90deg, #7542ff 2px, transparent 2px)',
            backgroundSize: '40px 100%',
            maskImage: 'linear-gradient(to bottom, transparent 0%, black 15%, black 50%, transparent 90%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 15%, black 50%, transparent 90%)',
          }}
        />

        {/* Stats grid */}
        <div className="relative z-10 mx-auto flex max-w-[90rem] flex-col gap-[60px] px-[24px] pt-[80px] md:flex-row md:justify-end md:gap-[8.3em] md:px-[40px] md:pt-[8em]">
          {/* Stat 1: 59 */}
          <motion.div 
            initial={{ opacity: 0, filter: 'blur(10px)', y: 40 }}
            whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, margin: '-50px' }}
            className="w-full max-w-[25.25em]"
          >
            <div
              className="mb-[16px] font-medium leading-[0.9em] tracking-[-0.03em] text-[#0A0A0B]"
              style={{ fontFamily: '"Satoshi", sans-serif', fontSize: 'clamp(5rem, 10vw, 10rem)' }}
            >
              <AnimatedCounter endValue={59} />
            </div>
            <p
              className="leading-[1.4em] tracking-[0.01em] text-[#0f1215]"
              style={{ fontFamily: '"Satoshi", sans-serif', fontSize: '1.125rem' }}
            >
              <strong>Collected Awards</strong> with Site of the Day wins from Awwwards, FWA and CSSDA among other awards and recognitions.
            </p>
            {/* Award logos */}
            <div className="mt-[24px] flex items-center gap-[20px]">
              <img src="/assets/images/6796cbd90e91519a09b8b326_awwwards.svg" alt="Awwwards" className="h-[20px] w-auto opacity-60" loading="lazy" />
              <img src="/assets/images/6796cbd9401c4b4e8378786d_fwa.svg" alt="FWA" className="h-[20px] w-auto opacity-60" loading="lazy" />
              <img src="/assets/images/6796cbd97af8fb6fc9bbb4c6_cssda.svg" alt="CSSDA" className="h-[20px] w-auto opacity-60" loading="lazy" />
            </div>
          </motion.div>

          {/* Stat 2: 5x */}
          <motion.div 
            initial={{ opacity: 0, filter: 'blur(10px)', y: 40 }}
            whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, margin: '-50px' }}
            className="w-full max-w-[25.25em]"
          >
            <div
              className="mb-[16px] font-medium leading-[0.9em] tracking-[-0.03em] text-[#0A0A0B]"
              style={{ fontFamily: '"Satoshi", sans-serif', fontSize: 'clamp(5rem, 10vw, 10rem)' }}
            >
              <AnimatedCounter endValue={5} suffix="x" />
            </div>
            <p
              className="leading-[1.4em] tracking-[0.01em] text-[#0f1215]"
              style={{ fontFamily: '"Satoshi", sans-serif', fontSize: '1.125rem' }}
            >
              <strong>Nominated for Agency of the Year</strong> at Awwwards 2024, CSSDA 2024, and Webflow Agency of the year 2022, 2023 &amp; 2024.
            </p>
          </motion.div>
        </div>

        {/* Bottom gradient fade to purple */}
        <div
          className="absolute inset-x-0 bottom-0 top-[50%] pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, transparent, rgba(117, 66, 255, 0.08))' }}
        />

        {/* Lower Navigation Ring / Static Footer Extension */}
        <div className="relative z-20 w-full px-[24px] md:px-[60px] pb-[40px] pt-[80px] mt-[100px]">
          <hr className="border-t-[1px] border-[#0A0A0B]/20 w-full mb-[40px]" />
          
          <div className="mx-auto max-w-screen-2xl flex flex-col md:flex-row justify-between items-end gap-10">
            {/* Social Icons */}
            <div className="flex gap-[16px]">
              {[
                <svg key="ig" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>,
                <svg key="in" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>,
                <svg key="x" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z" /><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" /></svg>,
                <svg key="yt" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
              ].map((Icon, i) => (
                <a key={i} href="/" className="w-[56px] h-[56px] rounded-full border border-[#0A0A0B] flex items-center justify-center text-[#0A0A0B] hover:bg-[#7542ff] hover:text-white hover:border-[#7542ff] hover:scale-105 transition-all duration-300">
                  {Icon}
                </a>
              ))}
            </div>

            {/* Links List */}
            <div className="flex flex-col text-right w-full md:w-[320px]">
              {[
                { label: 'HOME', href: '/' },
                { label: 'PORTFOLIO', href: '/projects' },
                { label: 'SERVICES', href: '/services' },
                { label: 'ABOUT', href: '/about' },
              ].map((link, i, arr) => (
                <div key={link.label} className={`flex flex-col group cursor-pointer ${i !== arr.length - 1 ? 'border-b border-[#0A0A0B]/20' : 'border-b border-[#0A0A0B]/20'}`}>
                  <div className="flex items-center justify-between py-3">
                    <Link href={link.href} className={`text-[12px] font-bold uppercase tracking-widest transition-all duration-300 ${i === 0 ? 'text-[#7542ff]' : 'text-[#0A0A0B] group-hover:text-[#7542ff]'}`}>
                      {link.label}
                    </Link>
                    {i === 0 && <span className="w-1.5 h-1.5 bg-[#7542ff] block"></span>}
                  </div>
                </div>
              ))}
              <div className="flex flex-col group cursor-pointer border-b border-[#0A0A0B]/20">
                <div className="flex items-center justify-between py-3">
                  <button
                    type="button"
                    onClick={() => openContactOverlay('general')}
                    className="text-[12px] font-bold uppercase tracking-widest text-[#0A0A0B] transition-all duration-300 group-hover:text-[#7542ff]"
                  >
                    LET&apos;S TALK
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Combined Export ─────────────────────────────────────────────────────────
export default function TestimonialsSection() {
  return (
    <>
      <TestimonialsBlock />
      <AwardsBlock />
    </>
  );
}
