"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Howl } from "howler";
import { useRef } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
];

interface NavigationProps {
  onContactClick?: () => void;
}

export default function Navigation({ onContactClick }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const soundRef = useRef<Howl | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Listen for hero-scroll event to hide/show logo
  useEffect(() => {
    const handleHeroScroll = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail && typeof detail.showLogo === "boolean") {
        setShowLogo(detail.showLogo);
      }
    };
    window.addEventListener("hero-scroll", handleHeroScroll);
    return () => window.removeEventListener("hero-scroll", handleHeroScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  useEffect(() => {
    return () => {
      if (soundRef.current) {
        soundRef.current.stop();
        soundRef.current.unload();
      }
    };
  }, []);

  const handleAudioToggle = () => {
    if (!soundRef.current) {
      soundRef.current = new Howl({
        src: ["/audio/ambient.mp3"],
        format: ["mp3"],
        loop: true,
        volume: 0.15,
        html5: true,
        onplayerror: () => {
          setIsAudioPlaying(false);
        },
        onloaderror: () => {
          setIsAudioPlaying(false);
        },
      });
    }

    const sound = soundRef.current;

    if (isAudioPlaying) {
      sound.fade(0.15, 0, 450);
      window.setTimeout(() => sound.pause(), 450);
      setIsAudioPlaying(false);
      return;
    }

    sound.play();
    sound.fade(0, 0.15, 450);
    setIsAudioPlaying(true);
  };

  return (
    <>
      <nav
        aria-label="Main navigation"
        className="fixed top-0 left-0 right-0 z-[100] transition-all duration-500"
        style={{
          backgroundColor: hasScrolled
            ? "rgba(232, 230, 237, 0.85)"
            : "transparent",
          backdropFilter: hasScrolled ? "blur(12px)" : "none",
        }}
      >
        <div className={`flex items-center justify-between px-8 md:px-12 transition-all duration-500 ${hasScrolled ? 'py-4' : 'pt-8 pb-5'}`}>
          {/* Logo — LEFT zone — hidden on hero, appears on scroll */}
          <div
            className="flex-shrink-0 transition-all duration-500"
            style={{
              opacity: showLogo ? 1 : 0,
              transform: showLogo ? "translateY(0)" : "translateY(-8px)",
              pointerEvents: showLogo ? "auto" : "none",
            }}
          >
            <Link
              href="/"
              className="font-sans font-black text-3xl uppercase tracking-[0.05em] text-[#111]"
              data-cursor="pointer"
            >
              VYLO
            </Link>
          </div>

          {/* Nav Pills — RIGHT zone */}
          <div className="flex items-center gap-3 flex-shrink-0">
            {/* Dark circle icon */}
            <button
              onClick={handleAudioToggle}
              aria-label={isAudioPlaying ? "Pause ambient music" : "Play ambient music"}
              aria-pressed={isAudioPlaying}
              className="w-11 h-11 rounded-full bg-[#2A2A3A] flex items-center justify-center text-white hover:bg-[#3A3A4A] transition-colors duration-300"
              data-cursor="pointer"
            >
              <span className="sr-only">{isAudioPlaying ? "Sound on" : "Sound off"}</span>
              {isAudioPlaying ? (
                <span className="flex items-end gap-[2px] h-4" aria-hidden="true">
                  <span className="w-[2px] rounded-full bg-white/95" style={{ height: "7px", animation: "vyloSoundWave 0.7s ease-in-out infinite" }} />
                  <span className="w-[2px] rounded-full bg-white/95" style={{ height: "12px", animation: "vyloSoundWave 0.9s ease-in-out infinite 0.12s" }} />
                  <span className="w-[2px] rounded-full bg-white/95" style={{ height: "9px", animation: "vyloSoundWave 0.8s ease-in-out infinite 0.2s" }} />
                </span>
              ) : (
                <span className="text-sm leading-none" aria-hidden="true">♪</span>
              )}
            </button>

            {/* LET'S TALK pill */}
            <button
              onClick={() => {
                setIsMenuOpen(false);
                onContactClick?.();
              }}
              className="hidden md:flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#2A2A3A] text-white text-[0.9rem] font-medium hover:bg-[#3A3A4A] transition-colors duration-300"
              data-cursor="pointer"
            >
              LET&apos;S TALK
              <span className="w-2 h-2 rounded-full bg-green-400" />
            </button>

            {/* MENU pill */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-expanded={isMenuOpen}
              aria-controls="main-menu"
              className="flex items-center gap-2 px-7 py-3 rounded-full bg-[#F0EEF3] border border-black/[0.06] text-[#111] text-[0.9rem] font-medium hover:bg-white/80 transition-all duration-300"
              data-cursor="pointer"
            >
              {isMenuOpen ? "CLOSE" : "MENU"}
              <span className="flex gap-[3px]">
                <span className="w-[5px] h-[5px] rounded-full bg-[#111]" />
                <span className="w-[5px] h-[5px] rounded-full bg-[#111]" />
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* Full-screen overlay menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="main-menu"
            role="dialog"
            aria-label="Site navigation menu"
            className="fixed inset-0 z-[99] bg-[var(--bg-dark)] flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex flex-col items-center gap-4">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.1 + i * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block font-serif text-white text-[clamp(2.5rem,8vw,6rem)] leading-none hover:opacity-60 transition-opacity duration-300"
                    data-cursor="pointer"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-12"
              >
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    onContactClick?.();
                  }}
                  className="text-sm uppercase tracking-[0.2em] text-white/40 hover:text-white transition-colors duration-300"
                  data-cursor="pointer"
                >
                  Let&apos;s talk
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        @keyframes vyloSoundWave {
          0%,
          100% {
            transform: scaleY(0.45);
            opacity: 0.55;
          }
          50% {
            transform: scaleY(1.15);
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
}
