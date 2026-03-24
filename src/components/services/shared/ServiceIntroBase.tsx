'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { scrubTextReveal } from '@/utils/gsapServiceAnimations';

interface ServiceIntroBaseProps {
  headline: string;
  introText: string;
  leftBody: string;
  rightBody: string;
  imageSrc: string;
  imageAlt: string;
}

export default function ServiceIntroBase({
  headline,
  introText,
  leftBody,
  rightBody,
  imageSrc,
  imageAlt,
}: ServiceIntroBaseProps) {
  const introRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    scrubTextReveal(introRef.current);
  }, []);

  return (
    <section className="bg-white text-[#0A0A0B] py-[60px] md:py-[100px] px-[24px] md:px-[60px] relative z-10 w-full">
      <div className="mx-auto max-w-screen-2xl">
        <h2 className="text-[clamp(2.5rem,4.5vw,4.5rem)] font-bold leading-[1] tracking-[-0.03em] font-display mb-[40px] md:mb-[60px] max-w-[1200px]">
          {headline}
        </h2>

        <hr className="border-t border-[#0A0A0B]/10 w-full mb-[40px] md:mb-[80px]" />

        <div className="flex flex-col lg:flex-row gap-[40px] lg:gap-[80px]">
          <div className="w-full lg:w-[35%] rounded-[24px] overflow-hidden self-start">
            <Image
              src={imageSrc}
              alt={imageAlt}
              width={1200}
              height={900}
              sizes="(min-width: 1024px) 35vw, 100vw"
              className="w-full h-auto aspect-[4/3] lg:aspect-square object-cover scale-[1.02] transform transition-transform hover:scale-105 duration-[2s]"
            />
          </div>

          <div className="w-full lg:w-[65%] flex flex-col">
            <h3
              ref={introRef}
              className="text-[clamp(1.5rem,2.2vw,2.5rem)] font-normal leading-[1.2] tracking-tight mb-[40px]"
              style={{ fontFamily: '"Satoshi", sans-serif' }}
            >
              {introText.split(' ').map((word, i) => (
                <span key={`${word}-${i}`} className="scrub-word inline-block mr-[0.25em] text-[#0A0A0B]">
                  {word}
                </span>
              ))}
            </h3>

            <div className="flex flex-col md:flex-row gap-[30px] text-[0.95rem] leading-[1.6] text-[#0A0A0B]/80 font-medium">
              <div className="flex-1">{leftBody}</div>
              <div className="flex-1">{rightBody}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
