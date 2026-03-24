'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { scrubTextReveal } from '@/utils/gsapServiceAnimations';

interface ServiceHeroBaseProps {
  titleLines: string[];
  description: string;
  eyebrow: string;
  introText: string;
  videoSrc: string;
  sideImageSrc: string;
  sideImageAlt: string;
  ctaHref?: string;
  titleClamp?: string;
}

export default function ServiceHeroBase({
  titleLines,
  description,
  eyebrow,
  introText,
  videoSrc,
  sideImageSrc,
  sideImageAlt,
  ctaHref = '/about',
  titleClamp = 'clamp(4.5rem,10vw,12rem)',
}: ServiceHeroBaseProps) {
  const introRef = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);

  useEffect(() => {
    scrubTextReveal(introRef.current);
  }, []);

  return (
    <>
      <style>{`
        @keyframes pulse-zoom {
          0%, 100% { transform: scale(1.05); }
          50% { transform: scale(1.15); }
        }
        .animate-zoom-slow {
          animation: pulse-zoom 20s ease-in-out infinite;
        }
      `}</style>

      <section className="relative w-full h-screen min-h-[700px] flex flex-col justify-end overflow-hidden bg-[#0A0A0B] text-white">
        <motion.div style={{ y: yBg }} className="absolute inset-0 z-0 w-full h-full transform-gpu">
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/40 to-transparent z-10" />
          <video
            src={videoSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="w-full h-full object-cover animate-zoom-slow"
          />
        </motion.div>

        <div className="relative z-20 mx-auto max-w-screen-2xl w-full px-[24px] md:px-[60px] pb-[40px] md:pb-[80px]">
          <h1
            className="leading-[0.85] font-medium tracking-tight mb-[30px] font-display"
            style={{ fontSize: titleClamp }}
          >
            {titleLines.map((line, index) => (
              <span key={line}>
                {index > 0 && <br />}
                {line}
              </span>
            ))}
          </h1>

          <hr className="border-t border-white/20 mb-[30px] w-full" />

          <div className="flex flex-col md:flex-row justify-between items-start md:items-end font-light text-white/90 gap-6">
            <p className="max-w-[550px] leading-[1.6] text-[15px] md:text-[18px]">{description}</p>
            <Link
              href={ctaHref}
              prefetch
              className="hidden lg:flex items-center gap-3 border-b border-white pb-2 group whitespace-nowrap text-[15px] hover:text-[#7542ff] hover:border-[#7542ff] transition-colors"
            >
              Start a Project
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="group-hover:translate-x-1 transition-transform">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <section className="relative w-full bg-[#0A0A0B] text-white py-[60px] md:py-[120px] px-[24px] md:px-[60px]">
        <div className="mx-auto max-w-screen-2xl flex flex-col lg:flex-row gap-[60px] lg:gap-[100px] relative">
          <div className="w-full lg:w-[60%] flex flex-col justify-center min-h-[50vh] z-10">
            <div className="flex items-center gap-4 text-[11px] tracking-[0.2em] font-mono mb-[40px] uppercase font-bold text-white">
              <span className="w-1.5 h-1.5 bg-white rounded-full block"></span>
              {eyebrow}
            </div>

            <h2
              ref={introRef}
              className="text-[clamp(1.5rem,2.5vw,2.5rem)] font-normal leading-[1.3] tracking-[-0.01em]"
              style={{ fontFamily: '"Satoshi", sans-serif' }}
            >
              {introText.split(' ').map((word, i) => (
                <span key={`${word}-${i}`} className="scrub-word inline-block mr-[0.25em]">
                  {word}
                </span>
              ))}
            </h2>
          </div>

          <div className="w-full lg:w-[40%] flex items-center justify-center lg:justify-end z-0 lg:sticky lg:top-[15vh] lg:self-start lg:h-[70vh]">
            <div className="w-full aspect-square md:aspect-[4/5] rounded-[24px] overflow-hidden bg-[#2D1B69] relative">
              <Image
                src={sideImageSrc}
                alt={sideImageAlt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
