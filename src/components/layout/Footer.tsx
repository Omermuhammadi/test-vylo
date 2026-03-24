"use client";

import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const socialLinks = [
  { label: "Twitter / X", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!footerRef.current) return;

    const ctx = gsap.context(() => {
      // Empty logic as we removed CTA
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="relative bg-[var(--bg-dark)]">

      {/* Footer Grid */}
      <div className="border-t border-white/[0.08] px-6 md:px-12 py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
          {/* Address */}
          <div>
            <h4 className="text-[0.7rem] uppercase tracking-[0.2em] text-white/30 mb-4 font-medium">
              Location
            </h4>
            <p className="text-sm text-white/60 leading-relaxed">
              Remote-First Agency
              <br />
              Islamabad, Pakistan
              <br />
              Serving clients worldwide
            </p>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-[0.7rem] uppercase tracking-[0.2em] text-white/30 mb-4 font-medium">
              Social
            </h4>
            <div className="flex flex-col gap-2">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-white/60 hover:text-white transition-colors duration-300 w-fit"
                  data-cursor="pointer"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Email */}
          <div>
            <h4 className="text-[0.7rem] uppercase tracking-[0.2em] text-white/30 mb-4 font-medium">
              Contact
            </h4>
            <div className="flex flex-col gap-2">
              <a
                href="mailto:hello@vylostudio.com"
                className="text-sm text-white/60 hover:text-white transition-colors duration-300"
                data-cursor="pointer"
              >
                hello@vylostudio.com
              </a>
              <a
                href="mailto:grow@vylostudio.com"
                className="text-sm text-white/60 hover:text-white transition-colors duration-300"
                data-cursor="pointer"
              >
                grow@vylostudio.com
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-[0.7rem] uppercase tracking-[0.2em] text-white/30 mb-4 font-medium">
              Newsletter
            </h4>
            <form
              className="flex gap-0"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-transparent border border-white/[0.15] rounded-l-lg px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/40 transition-colors duration-300"
              />
              <button
                type="submit"
                className="border border-white/[0.15] border-l-0 rounded-r-lg px-4 py-2.5 text-xs uppercase tracking-[0.1em] text-white/60 hover:text-white hover:bg-white/5 transition-all duration-300"
                data-cursor="pointer"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.08] px-6 md:px-12 py-6">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[0.7rem] uppercase tracking-[0.15em] text-white/30">
            &copy;2026 VYLO STUDIO
          </p>
          <p className="text-[0.7rem] uppercase tracking-[0.15em] text-white/30">
            Built by VYLO with precision
          </p>
        </div>
      </div>

    </footer>
  );
}
