'use client';

import { useEffect, useRef, useState } from 'react';
import { staggerReveal } from '@/utils/gsapServiceAnimations';

interface ServiceAccordionItem {
  title: string;
  desc: string;
}

interface ServiceAccordionBaseProps {
  sectionTitleLines: string[];
  items: ServiceAccordionItem[];
}

export default function ServiceAccordionBase({
  sectionTitleLines,
  items,
}: ServiceAccordionBaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState(0);

  useEffect(() => {
    staggerReveal(containerRef.current, '.stagger-item');
  }, []);

  return (
    <section className="bg-white text-[#0A0A0B] py-[40px] md:py-[80px] px-[24px] md:px-[60px] relative z-10 w-full">
      <div ref={containerRef} className="mx-auto max-w-screen-2xl flex flex-col lg:flex-row gap-[40px] lg:gap-[80px]">
        <div className="w-full lg:w-[35%] relative">
          <div className="lg:sticky lg:top-[120px]">
            <h2 className="stagger-item opacity-0 text-[clamp(3rem,4.5vw,5rem)] font-bold leading-[0.95] tracking-[-0.03em] font-display">
              {sectionTitleLines.map((line, index) => (
                <span key={line}>
                  {index > 0 && <br />}
                  {line}
                </span>
              ))}
            </h2>
          </div>
        </div>

        <div className="w-full lg:w-[65%] flex flex-col pt-4 lg:pt-0">
          <div className="border-t border-[#0A0A0B] w-full" />

          <ul className="flex flex-col">
            {items.map((item, i) => (
              <li
                key={item.title}
                className="stagger-item opacity-0 flex flex-col group cursor-pointer border-b border-[#0A0A0B] transition-colors"
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
              >
                <div className="flex items-start py-[16px] md:py-[24px] gap-[20px]">
                  <span className="text-[12px] font-mono font-bold text-[#7542ff] mt-2">0{i + 1}</span>

                  <span className="text-[1.3rem] md:text-[1.6rem] font-medium tracking-[-0.01em] leading-[1.1] flex-1">
                    {item.title}
                  </span>

                  <span className="text-[1.8rem] font-light leading-none -mt-1">{openIndex === i ? '—' : '+'}</span>
                </div>

                <div
                  className={`overflow-hidden transition-all duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    openIndex === i ? 'max-h-[300px] opacity-100 pb-[24px]' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="pl-[38px] lg:pl-[38px] max-w-[550px] text-[1rem] leading-[1.6] text-[#0A0A0B]/80 font-medium">
                    {item.desc}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
