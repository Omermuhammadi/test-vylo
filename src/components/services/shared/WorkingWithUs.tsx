'use client';

import { useRef, useEffect } from 'react';
import { staggerReveal } from '@/utils/gsapServiceAnimations';
import { ArrowRight } from 'lucide-react';

export default function WorkingWithUs() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    staggerReveal(containerRef.current, '.stagger-item');
  }, []);

  return (
    <section className="bg-white text-[#0A0A0B] pt-[120px] pb-[60px] md:pt-[200px] md:pb-[100px] relative z-10 w-full overflow-hidden">
      <div ref={containerRef} className="mx-auto max-w-screen-2xl">
        
        {/* Header Section (Centered) */}
        <div className="flex flex-col items-center justify-center mb-[60px] md:mb-[80px] px-[24px] md:px-[60px]">
          <div className="flex items-center justify-center gap-[12px] text-[12px] tracking-[0.2em] font-mono mb-[32px] font-bold uppercase text-[#7542ff] border border-[#0A0A0B]/10 rounded-full px-6 py-2">
            <span className="w-1.5 h-1.5 bg-[#7542ff] rounded-full block"></span>
            TESTIMONIALS /
          </div>
          
          <h2 className="stagger-item opacity-0 text-[clamp(4.5rem,10vw,12rem)] font-bold text-center leading-[0.9] tracking-tighter font-display max-w-[1400px]">
            Working with Vylo Studio
          </h2>
        </div>

        {/* Global Divider */}
        <div className="w-full px-[24px] md:px-[60px] mb-[60px] md:mb-[100px]">
          <hr className="border-t border-[#0A0A0B] w-full" />
        </div>

        {/* 3-Column Testimonial Layout */}
        <div className="flex flex-col lg:flex-row gap-[40px] px-[24px] md:px-[60px] w-full justify-between items-start">
          
          {/* Left Column: Context & Link */}
          <div className="stagger-item opacity-0 w-full lg:w-[25%] flex flex-col font-medium">
            <p className="text-[1.1rem] md:text-[1.2rem] leading-[1.6] text-[#0A0A0B]/80 max-w-[280px] mb-[40px]">
              Take a deeper look at what we do for our clients and partners.
            </p>
            <a href="/projects" className="group flex items-center justify-between w-[90%] md:w-[220px] border-b border-[#0A0A0B] pb-3 text-[1.1rem] transition-colors hover:text-[#7542ff] hover:border-[#7542ff]">
              Portfolio
              <ArrowRight className="w-5 h-5 transform transition-transform group-hover:translate-x-2" strokeWidth={1.5} />
            </a>
          </div>

          {/* Middle Column: Portrait Image with tracking dashed line */}
          <div className="stagger-item opacity-0 w-full lg:w-[35%] flex justify-start lg:justify-center relative">
            {/* Native CSS Dashed Vertical Line */}
            <div className="hidden md:flex absolute left-[-20px] lg:left-[10%] top-[40px] bottom-[40px] w-[2px] border-l-[2px] border-dashed border-[#0A0A0B]/40" />
            
            <div className="w-[100%] max-w-[320px] aspect-square lg:aspect-[4/5] bg-[#E8E8E9] rounded-[24px] overflow-hidden ml-0 md:ml-[40px] lg:ml-0 relative z-10 shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop" 
                alt="Client Portrait" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-[800ms] scale-[1.03] hover:scale-100"
              />
            </div>
          </div>

          {/* Right Column: The Quote */}
          <div className="stagger-item opacity-0 w-full lg:w-[40%] flex flex-col pt-4 lg:pt-[20px]">
            <p className="text-[1.1rem] md:text-[1.3rem] leading-[1.6] text-[#0A0A0B]/90 font-medium mb-[40px]">
              We had a wonderful experience working with Vylo Studio for our recent web architecture redesign. We were incredibly grateful for their robust partnership, technical guidance, patience, and visual expertise. They're absolute masters of their craft, they helped us aggressively evolve our brand and scale up our corporate platform, and we're incredibly proud of exactly where we netted out.
            </p>
            <div className="flex flex-col gap-[4px] font-bold">
              <span className="text-[1.1rem]">Sarah Jenkins</span>
              <span className="text-[0.95rem] text-[#0A0A0B]/50 font-normal">Chief Product Officer</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
