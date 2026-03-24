"use client";

import { useEffect, useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { ContactIntent } from "@/lib/contactOverlay";

interface ContactOverlayProps {
  isOpen: boolean;
  intent?: ContactIntent;
  onClose: () => void;
}

const businessTypes = [
  "Select your business type",
  "Restaurant / Food",
  "Retail / Ecommerce",
  "Healthcare / Dental",
  "Fitness / Wellness",
  "Professional Services",
  "Beauty / Salon",
  "Real Estate",
  "Technology / AI",
  "Education",
  "Other",
];

const budgetRanges = [
  "Select budget range",
  "Under $2,500",
  "$2,500 - $5,000",
  "$5,000 - $10,000",
  "$10,000 - $25,000",
  "$25,000+",
];

export default function ContactOverlay({ isOpen, intent = "general", onClose }: ContactOverlayProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [businessType, setBusinessType] = useState(businessTypes[0]);
  const [budgetRange, setBudgetRange] = useState(budgetRanges[0]);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<"idle" | "success" | "error">("idle");
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    if (intent === "book-call" && !message) {
      setMessage("I want to book a discovery call and discuss goals, timeline, and budget.");
    }

    setSubmitState("idle");
  }, [isOpen, intent, message]);

  useEffect(() => {
    if (submitState !== "success") return;

    setShowSuccessToast(true);
    const timeoutId = window.setTimeout(() => {
      setShowSuccessToast(false);
    }, 1800);

    return () => window.clearTimeout(timeoutId);
  }, [submitState]);

  const headingText =
    intent === "book-call"
      ? "Book a Discovery Call"
      : "Let's Build Something That Scales";

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitState("idle");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          intent,
          name,
          email,
          businessType,
          budgetRange,
          message,
        }),
      });

      if (!res.ok) {
        setSubmitState("error");
        return;
      }

      setSubmitState("success");
      setName("");
      setEmail("");
      setBusinessType(businessTypes[0]);
      setBudgetRange(budgetRanges[0]);
      setMessage(intent === "book-call" ? "I want to book a discovery call and discuss goals, timeline, and budget." : "");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-label="Contact form"
          className="fixed inset-0 z-[200] bg-[var(--bg-dark)]/95 backdrop-blur-sm overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            aria-label="Close contact form"
            className="fixed top-6 right-8 z-[201] text-white/60 hover:text-white text-sm uppercase tracking-[0.15em] transition-colors duration-300"
            data-cursor="pointer"
          >
            Close
          </button>

          <div className="min-h-screen flex items-center justify-center px-8 py-24">
            <motion.div
              className="max-w-[600px] w-full"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Headline */}
              <h2
                className="font-serif font-normal text-white leading-[1.1] mb-12"
                style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
              >
                {headingText}
              </h2>

              <p className="mb-8 text-sm uppercase tracking-[0.14em] text-white/35">
                {intent === "book-call" ? "Request Type: Book a Call" : "Request Type: General Contact"}
              </p>

              {/* Form */}
              <form
                className="flex flex-col gap-8"
                onSubmit={handleSubmit}
              >
                {/* Name */}
                <div>
                  <label className="text-[0.7rem] uppercase tracking-[0.2em] text-white/40 font-medium block mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full bg-transparent border-b border-white/20 text-white text-base pb-3 focus:outline-none focus:border-white/60 transition-colors duration-300 placeholder:text-white/20"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="text-[0.7rem] uppercase tracking-[0.2em] text-white/40 font-medium block mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full bg-transparent border-b border-white/20 text-white text-base pb-3 focus:outline-none focus:border-white/60 transition-colors duration-300 placeholder:text-white/20"
                  />
                </div>

                {/* Business Type */}
                <div>
                  <label className="text-[0.7rem] uppercase tracking-[0.2em] text-white/40 font-medium block mb-2">
                    Business Type
                  </label>
                  <select
                    className="w-full bg-transparent border-b border-white/20 text-white/60 text-base pb-3 focus:outline-none focus:border-white/60 transition-colors duration-300 appearance-none"
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                  >
                    {businessTypes.map((type) => (
                      <option
                        key={type}
                        value={type}
                        className="bg-[var(--bg-dark)] text-white"
                      >
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Budget Range */}
                <div>
                  <label className="text-[0.7rem] uppercase tracking-[0.2em] text-white/40 font-medium block mb-2">
                    Budget Range
                  </label>
                  <select
                    className="w-full bg-transparent border-b border-white/20 text-white/60 text-base pb-3 focus:outline-none focus:border-white/60 transition-colors duration-300 appearance-none"
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                  >
                    {budgetRanges.map((range) => (
                      <option
                        key={range}
                        value={range}
                        className="bg-[var(--bg-dark)] text-white"
                      >
                        {range}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="text-[0.7rem] uppercase tracking-[0.2em] text-white/40 font-medium block mb-2">
                    Message
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your project..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    className="w-full bg-transparent border-b border-white/20 text-white text-base pb-3 focus:outline-none focus:border-white/60 transition-colors duration-300 placeholder:text-white/20 resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="self-start px-8 py-3 rounded-full bg-white text-[var(--bg-dark)] text-sm font-semibold hover:opacity-80 transition-opacity duration-300 mt-4"
                  data-cursor="pointer"
                >
                  {isSubmitting ? "SENDING..." : "SEND MESSAGE"}
                </button>

                {submitState === "error" && (
                  <p className="text-sm text-red-300">Your request could not be submitted right now. Please try again in a moment.</p>
                )}
              </form>

              {/* Direct contacts */}
              <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row gap-8">
                <div>
                  <p className="text-[0.7rem] uppercase tracking-[0.2em] text-white/30 font-medium mb-2">
                    General
                  </p>
                  <a
                    href="mailto:hello@vylostudio.com"
                    className="text-white/60 hover:text-white text-sm transition-colors duration-300"
                    data-cursor="pointer"
                  >
                    hello@vylostudio.com
                  </a>
                </div>
                <div>
                  <p className="text-[0.7rem] uppercase tracking-[0.2em] text-white/30 font-medium mb-2">
                    New Business
                  </p>
                  <a
                    href="mailto:grow@vylostudio.com"
                    className="text-white/60 hover:text-white text-sm transition-colors duration-300"
                    data-cursor="pointer"
                  >
                    grow@vylostudio.com
                  </a>
                </div>
              </div>

              {/* Social links */}
              <div className="flex gap-6 mt-8">
                {["Twitter/X", "Instagram", "LinkedIn"].map((social) => (
                  <a
                    key={social}
                   href="/"
                    className="text-white/30 hover:text-white text-sm transition-colors duration-300"
                    data-cursor="pointer"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          <AnimatePresence>
            {showSuccessToast && (
              <motion.div
                role="status"
                aria-live="polite"
                className="fixed top-6 left-1/2 -translate-x-1/2 z-[210] rounded-full border border-emerald-300/40 bg-emerald-500/20 px-5 py-2 text-sm text-emerald-100 backdrop-blur-md"
                initial={{ opacity: 0, y: -12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                Message sent successfully.
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
