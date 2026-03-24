"use client";

import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";

interface MarqueeProps {
  text: string;
  separator?: string;
  speed?: number;
  className?: string;
  textClassName?: string;
}

export default function Marquee({
  text,
  separator = " • ",
  speed = 20,
  className = "",
  textClassName = "text-white/30",
}: MarqueeProps) {
  const innerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!innerRef.current) return;

    const inner = innerRef.current;
    const width = inner.scrollWidth / 2;

    const tween = gsap.to(inner, {
      x: -width,
      duration: speed,
      ease: "none",
      repeat: -1,
    });

    return () => {
      tween.kill();
    };
  }, [speed]);

  const repeatedText = `${text}${separator}`.repeat(12);

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div ref={innerRef} className="inline-flex">
        <span className={`text-[0.75rem] uppercase tracking-[0.3em] font-medium ${textClassName}`}>
          {repeatedText}
        </span>
        <span className={`text-[0.75rem] uppercase tracking-[0.3em] font-medium ${textClassName}`}>
          {repeatedText}
        </span>
      </div>
    </div>
  );
}
