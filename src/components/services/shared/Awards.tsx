'use client';

import { useRef, useEffect } from 'react';
import { motion, useInView, useSpring, useTransform } from 'framer-motion';
import { scrubTextReveal, staggerReveal } from '@/utils/gsapServiceAnimations';
import { Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';
import Link from 'next/link';
import { openContactOverlay } from '@/lib/contactOverlay';

function AnimatedCounter({ endValue, prefix = "", suffix = "" }: { endValue: number, prefix?: string, suffix?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const spring = useSpring(0, { bounce: 0, duration: 2500 });
  const display = useTransform(spring, (current) => `${prefix}${Math.floor(current)}${suffix}`);

  useEffect(() => {
    if (inView) {
      spring.set(endValue);
    }
  }, [inView, spring, endValue]);

  return <motion.span ref={ref}>{display}</motion.span>;
}

export default function Awards() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const pRef = useRef<HTMLParagraphElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrubTextReveal(titleRef.current);
    scrubTextReveal(pRef.current);
    staggerReveal(statsRef.current, '.stagger-stat');
  }, []);

  const descText = "Awards are proof of creativity, impact, and pushing boundaries to create memorable brand experiences that fuel our client's positioning.";

  return (
    <section className="bg-white text-[#0A0A0B] relative w-full overflow-hidden flex flex-col">
      
      {/* Top Half: White Background (Image 2) */}
      <div className="pt-[100px] md:pt-[160px] px-[24px] md:px-[60px] mx-auto max-w-screen-2xl w-full z-10 relative">
        <div className="flex flex-col lg:flex-row gap-[60px] lg:gap-[120px]">
          
          {/* Left Side: Massive Scrub Text */}
          <div className="w-full lg:w-[60%] flex items-start">
            <h2 
              ref={titleRef}
              className="text-[clamp(5.5rem,14vw,14rem)] font-bold leading-[0.8] tracking-[-0.03em] font-display uppercase"
            >
              {['HIGH-', 'END'].map((word, i) => (
                <span key={i} className="scrub-word block">
                  {word}
                </span>
              ))}
            </h2>
          </div>

          {/* Right Side: Description paragraph */}
          <div className="w-full lg:w-[40%] flex justify-start lg:justify-end pt-2">
            <p 
              ref={pRef}
              className="text-[clamp(1.2rem,2vw,1.6rem)] font-medium leading-[1.4] tracking-tight max-w-[400px]"
              style={{ fontFamily: '"Satoshi", sans-serif' }}
            >
              {descText.split(' ').map((word, i) => (
                <span key={i} className="scrub-word inline-block mr-[0.25em] text-[#0A0A0B]">
                  {word}
                </span>
              ))}
            </p>
          </div>
        </div>

        {/* Thick Divider */}
        <hr className="border-t-[1px] border-[#0A0A0B]/20 w-full mt-[60px] md:mt-[100px]" />
      </div>

      {/* Bottom Half: Custom Laser Background (Image 3) */}
      <div className="relative w-full z-0 flex flex-col pt-[80px] md:pt-[120px] min-h-[800px]">
        {/* CSS Vertical Violet Bars Masked Background */}
        <div 
          className="absolute inset-0 bg-[#7542ff] opacity-[0.25]"
          style={{
            backgroundImage: `linear-gradient(90deg, #7542ff 2px, transparent 2px)`,
            backgroundSize: `40px 100%`,
            maskImage: `linear-gradient(to bottom, transparent 0%, black 15%, black 40%, transparent 80%)`,
            WebkitMaskImage: `linear-gradient(to bottom, transparent 0%, black 15%, black 40%, transparent 80%)`
          }}
        />

        {/* Counter Grid */}
        <div ref={statsRef} className="relative z-10 mx-auto max-w-screen-2xl w-full flex flex-col md:flex-row gap-[40px] px-[24px] md:px-[60px]">
          {/* Stat 1 */}
          <div className="stagger-stat opacity-0 flex-1 flex flex-col items-center">
            <div className="text-[clamp(6rem,12vw,14rem)] font-normal leading-[1] font-display tracking-tighter text-[#0A0A0B] mb-[20px]">
              <AnimatedCounter endValue={59} />
            </div>
            <p className="text-[1.1rem] leading-[1.6] text-[#0A0A0B] font-medium max-w-[340px] text-center md:text-left">
              <strong>Collected Awards</strong> with Site of the Day wins from Awwwards, FWA and CSSDA among other awards and recognitions.
            </p>
          </div>

          {/* Stat 2 */}
          <div className="stagger-stat opacity-0 flex-1 flex flex-col items-center">
            <div className="text-[clamp(6rem,12vw,14rem)] font-normal leading-[1] font-display tracking-tighter text-[#0A0A0B] mb-[20px]">
              <AnimatedCounter endValue={5} suffix="x" />
            </div>
            <p className="text-[1.1rem] leading-[1.6] text-[#0A0A0B] font-medium max-w-[340px] text-center md:text-left">
              <strong>Nominated for Agency of the Year</strong> at Awwwards 2024, CSSDA 2024, and Webflow Agency of the year 2022, 2023 & 2024.
            </p>
          </div>
        </div>

        {/* Spacer to push Navigation to the bottom */}
        <div className="flex-1" />

        {/* Lower Navigation Ring (From Image 3) */}
        <div className="relative z-10 w-full px-[24px] md:px-[60px] pb-[40px]">
          <hr className="border-t-[1px] border-[#0A0A0B]/10 w-full mb-[40px]" />
          
          <div className="mx-auto max-w-screen-2xl flex flex-col md:flex-row justify-between items-end gap-10">
            {/* Social Icons */}
            <div className="flex gap-[16px]">
              {[Instagram, Linkedin, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="/" className="w-[56px] h-[56px] rounded-full border border-[#0A0A0B] flex items-center justify-center text-[#0A0A0B] hover:bg-[#7542ff] hover:text-white hover:border-[#7542ff] transition-all duration-300">
                  <Icon className="w-5 h-5" strokeWidth={1.5} />
                </a>
              ))}
            </div>

            {/* Links List */}
            <div className="flex flex-col gap-4 text-right">
              {[
                { label: 'HOME', href: '/' },
                { label: 'PORTFOLIO', href: '/projects' },
                { label: 'SERVICES', href: '/services' },
                { label: 'ABOUT', href: '/about' },
              ].map((link, i) => (
                <div key={link.label} className="flex items-center justify-end gap-4 group cursor-pointer">
                  <Link href={link.href} className="text-[14px] font-bold text-[#7542ff] uppercase tracking-wide group-hover:tracking-widest transition-all duration-300">
                    {link.label}
                  </Link>
                  {i === 0 && <span className="w-1.5 h-1.5 bg-[#7542ff] block"></span>}
                </div>
              ))}
              <div className="flex items-center justify-end gap-4 group cursor-pointer">
                <button
                  type="button"
                  onClick={() => openContactOverlay('general')}
                  className="text-[14px] font-bold text-[#7542ff] uppercase tracking-wide group-hover:tracking-widest transition-all duration-300"
                >
                  LET&apos;S TALK
                </button>
              </div>
              <div className="w-full border-t border-[#0A0A0B]/20 my-2" />
            </div>
          </div>
        </div>

      </div>

    </section>
  );
}
