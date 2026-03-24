'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { staggerReveal } from '@/utils/gsapServiceAnimations';

interface ServiceFocusItem {
  title: string;
  desc: string;
}

interface ServiceFocusBaseProps {
  sectionTitleLines: string[];
  items: ServiceFocusItem[];
  imageSrc: string;
  imageAlt: string;
}

export default function ServiceFocusBase({
  sectionTitleLines,
  items,
  imageSrc,
  imageAlt,
}: ServiceFocusBaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    staggerReveal(containerRef.current, '.stagger-item');
  }, []);

  return (
    <section className="bg-white text-[#0A0A0B] py-[60px] md:py-[100px] px-[24px] md:px-[60px] relative z-10">
      <div ref={containerRef} className="mx-auto max-w-screen-2xl flex flex-col lg:flex-row gap-[40px] md:gap-[80px]">
        <div className="w-full lg:w-[50%] flex flex-col">
          <h2 className="stagger-item opacity-0 text-[clamp(3rem,5vw,5.5rem)] font-bold leading-[0.9] tracking-[-0.03em] font-display mb-[60px]">
            {sectionTitleLines.map((line, index) => (
              <span key={line}>
                {index > 0 && <br />}
                {line}
              </span>
            ))}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[40px] gap-y-[30px]">
            {items.map((item) => (
              <div key={item.title} className="stagger-item opacity-0 flex flex-col">
                <h3 className="text-[1.2rem] font-bold leading-[1.2] tracking-tight mb-[12px]">{item.title}</h3>
                <p className="text-[0.95rem] leading-[1.6] text-[#0A0A0B]/80 font-medium">{item.desc}</p>
                <div className="border-b border-[#0A0A0B]/20 w-full mt-[24px] md:mt-[32px]"></div>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full lg:w-[50%] lg:sticky lg:top-[120px] h-[50vh] lg:h-[70vh]">
          <div className="w-full h-full rounded-[32px] overflow-hidden bg-[#2D1B69] relative">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
