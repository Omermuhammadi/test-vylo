'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

const MotionImage = motion.create(Image);

const SCRUB_TEXT =
  "Vylo Studio combines strategic thinking with creative precision to help ambitious teams translate who they are into brands people can feel. Every project begins by understanding what drives your audience and aligning it with your brand's purpose, turning vision into emotional resonance. With a senior team and a process built for speed, Vylo crafts brands and websites that feel intentional, perform beautifully, and move fast without compromise.";

const images = [
  {
    title: 'Brand Strategy',
    src: '/assets/images/photo-1600880292203-757bb62b4baf_600.webp',
  },
  {
    title: 'Web Development',
    src: '/assets/images/photo-1547658719-da2b51169166_600.webp',
  },
  {
    title: 'UI/UX Design',
    src: '/assets/images/photo-1586717791821-3f44a563fa4c_600.webp',
  },
  {
    title: 'Performance Marketing',
    src: '/assets/images/photo-1542744094-3a31f272c490_600.webp',
  },
];

export default function HeroScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [activeImage, setActiveImage] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // Switch image based on scroll progress
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const index = Math.min(
      images.length - 1,
      Math.floor(latest * images.length)
    );
    setActiveImage(index);
  });

  // GSAP word highlight — same as before, untouched
  useEffect(() => {
    if (!sectionRef.current || !textRef.current) return;

    const words = textRef.current.querySelectorAll('.scrub-word');
    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5,
        },
      });

      words.forEach((word, i) => {
        tl.to(
          word,
          { opacity: 1, duration: 1 },
          i * 0.5
        );
      });

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });

    mm.add('(max-width: 767px)', () => {
      gsap.set(words, { opacity: 1 });
    });

    return () => mm.revert();
  }, []);

  const splitWords = SCRUB_TEXT.split(' ');

  return (
    <section
      ref={sectionRef}
      className="relative h-[240vh] bg-[var(--bg-primary)] md:h-[300vh]"
    >
      <div className="sticky top-0 min-h-screen">
        <div className="flex h-screen w-full gap-8 px-[24px] md:gap-12 md:px-[40px]">

          {/* Left: Single image that crossfades on scroll */}
          <div className="hidden flex-shrink-0 items-center md:flex md:w-[35%] lg:w-[32%]">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[var(--bg-secondary)] shadow-sm">
              <AnimatePresence mode="wait">
                <MotionImage
                  key={activeImage}
                  src={images[activeImage].src}
                  alt={images[activeImage].title}
                  fill
                  priority={true}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                />
              </AnimatePresence>

              {/* Label */}
              <div className="absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-black/70 to-transparent" />
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeImage}
                  className="absolute bottom-4 left-5 z-10 text-[11px] uppercase tracking-[0.15em] text-white/80"
                  style={{ fontFamily: '"Satoshi", sans-serif' }}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  {images[activeImage].title}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Text — fixed, words highlight on scroll (unchanged) */}
          <div className="flex flex-1 items-start pt-20 md:items-center md:pt-0">
            <div ref={textRef}>
              <div className="mb-6 md:hidden">
                <div className="relative mx-auto aspect-[16/10] w-full max-w-[340px] overflow-hidden rounded-xl bg-[var(--bg-secondary)] shadow-sm">
                  <AnimatePresence mode="wait">
                    <MotionImage
                      key={activeImage}
                      src={images[activeImage].src}
                      alt={images[activeImage].title}
                      fill
                      priority={true}
                      sizes="100vw"
                      className="object-cover"
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </AnimatePresence>
                </div>
              </div>

              <p
                className="leading-[1.45] text-[var(--text-primary)]"
                style={{
                  fontFamily: 'var(--font-manrope), "Manrope", sans-serif',
                  fontWeight: 500,
                  fontSize: 'clamp(1.15rem, 2.3vw, 2.375rem)',
                  textAlign: 'justify',
                }}
              >
                {splitWords.map((word, i) => (
                  <span
                    key={i}
                    className="scrub-word inline-block"
                    style={{
                      opacity: 0.15,
                      marginRight: '0.22em',
                    }}
                  >
                    {word}
                  </span>
                ))}
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
