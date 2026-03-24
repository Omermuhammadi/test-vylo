"use client";

import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const handleScroll = () => {
      if (rafId !== 0) return;

      rafId = window.requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;

        if (docHeight > 0) {
          const next = scrollTop / docHeight;
          setProgress((prev) => (Math.abs(prev - next) > 0.001 ? next : prev));
        }

        rafId = 0;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-[90] hidden md:flex flex-col items-center gap-2">
      <div className="w-px h-16 bg-[var(--text-primary)]/10 relative overflow-hidden">
        <div
          className="absolute top-0 left-0 w-full bg-[var(--text-primary)]/40 transition-all duration-150"
          style={{ height: `${progress * 100}%` }}
        />
      </div>
      <div
        className="w-[6px] h-[6px] rounded-full bg-[var(--text-primary)]/30"
        style={{
          boxShadow:
            progress > 0
              ? "0 0 8px rgba(59, 75, 249, 0.15)"
              : "none",
        }}
      />
    </div>
  );
}
