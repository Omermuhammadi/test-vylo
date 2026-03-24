import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Initializes GSAP ScrollTrigger if it isn't already.
 */
export const initGSAP = () => {
  if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }
};

/**
 * Animates a block of text word-by-word on scroll.
 * Used heavily in Refokus headers and intro paragraphs.
 */
export const scrubTextReveal = (textElement: HTMLElement | null) => {
  if (!textElement) return;
  initGSAP();

  const words = textElement.querySelectorAll('.scrub-word');
  
  if (words.length > 0) {
    gsap.fromTo(
      words,
      { opacity: 0.2 },
      {
        opacity: 1,
        ease: 'none',
        stagger: 0.1,
        scrollTrigger: {
          trigger: textElement,
          start: 'top 85%',
          end: 'center 45%',
          scrub: true,
        },
      }
    );
  }
};

/**
 * Stagger reveals elements (like Bento grid boxes) vertically on entering viewport.
 */
export const staggerReveal = (container: HTMLElement | null, elementsSelector: string) => {
  if (!container) return;
  initGSAP();

  const elements = container.querySelectorAll(elementsSelector);
  
  if (elements.length > 0) {
    gsap.fromTo(
      elements,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }
};
