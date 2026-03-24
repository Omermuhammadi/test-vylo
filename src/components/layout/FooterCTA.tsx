'use client';

import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { openContactOverlay } from '@/lib/contactOverlay';

export default function FooterCTA() {
  const [hoveredCard, setHoveredCard] = useState<'left' | 'right' | null>(null);
  
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  // Parallax the container up 150px and fade in smoothly as it enters the viewport
  const y = useTransform(scrollYProgress, [0, 1], [150, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 1], [0, 1, 1]);

  // Use dynamic colors based on hover state.
  // When 'left' is hovered, the left card turns white, and the right card turns accent.
  const leftBg = hoveredCard === 'left' ? '#ffffff' : '#3B4BF9'; // var(--accent)
  const leftColor = hoveredCard === 'left' ? '#111111' : '#ffffff';

  const rightBg = hoveredCard === 'left' ? '#3B4BF9' : '#ffffff';
  const rightColor = hoveredCard === 'left' ? '#ffffff' : '#111111';

  return (
    <motion.section 
      ref={containerRef}
      style={{ y, opacity }}
      className="relative w-full bg-[var(--bg-primary)] px-4 md:px-8 lg:px-12 py-16 md:py-24 z-10 flex flex-col items-center"
    >
      <div className="relative w-full max-w-[1400px] flex flex-col md:flex-row gap-6 md:gap-8 z-10 min-h-[450px]">
        {/* Left Card: Portfolio (Fixed 35%) */}
        <motion.div
          onMouseEnter={() => setHoveredCard('left')}
          onMouseLeave={() => setHoveredCard(null)}
          animate={{ backgroundColor: leftBg, color: leftColor }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-full md:w-[35%] overflow-hidden rounded-[32px] p-8 md:p-10 flex flex-col justify-between group shadow-sm hover:shadow-md transition-shadow relative"
        >
          <Link href="/projects" className="absolute inset-0 z-20" aria-label="Projects & Case Studies" />
          <div className="relative z-10 flex flex-col">
            <div className="flex justify-between items-start text-[11px] font-bold tracking-widest mb-10 uppercase opacity-90">
              PORTFOLIO
              <ArrowRight className="w-5 h-5 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-medium leading-[1.05] tracking-[-0.03em] max-w-[400px]">
              Projects &<br />Case Studies
            </h2>
          </div>

          <div className="relative z-10 font-medium text-sm md:text-base max-w-[250px] opacity-70 mt-16 md:mt-24">
            Web Design, Webflow Development, and Creative Development.
          </div>
        </motion.div>

        {/* Right Card: Contact (Fixed 65%) */}
        <motion.div
          onMouseEnter={() => setHoveredCard('right')}
          onMouseLeave={() => setHoveredCard(null)}
          animate={{ backgroundColor: rightBg, color: rightColor }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-full md:w-[65%] overflow-hidden rounded-[32px] p-8 md:p-10 lg:p-12 flex flex-col justify-between group shadow-sm hover:shadow-md transition-shadow relative"
        >
          <button
            type="button"
            onClick={() => openContactOverlay('general')}
            className="absolute inset-0 z-20"
            aria-label="Start a Project"
          />
          <div className="relative z-10 flex flex-col">
            <div className="flex justify-between items-start text-[11px] font-bold tracking-widest mb-8 md:mb-12 uppercase opacity-90">
              GET IN TOUCH
              <ArrowRight className="w-5 h-5 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-medium leading-[1.05] tracking-[-0.03em] max-w-[400px]">
              Let&apos;s get to it.<br />together.
            </h2>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between w-full mt-16 lg:mt-32 gap-8">
            <h3 className="text-6xl md:text-7xl lg:text-[8rem] font-sans tracking-tighter leading-[0.8] font-bold">
              Start a<br />Project
            </h3>
            <div className="flex flex-col border-b border-current pb-2 opacity-60 group-hover:opacity-100 transition-opacity duration-300 w-fit shrink-0 mb-2">
              <span className="text-base font-bold flex items-center gap-2">
                Contact us <ArrowRight className="w-4 h-4" strokeWidth={3} />
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
