'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { usePathname } from 'next/navigation';

type TransitionPhase = 'idle' | 'covering' | 'revealing';

const TRANSITION_EVENT = 'vylo:route-transition-start';

export function startGlobalRouteTransition() {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(TRANSITION_EVENT));
}

export default function GlobalRouteTransition() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<TransitionPhase>('idle');
  const previousPathname = useRef(pathname);

  useEffect(() => {
    const handleTransitionStart = () => {
      if (prefersReducedMotion) return;
      setPhase('covering');
    };

    window.addEventListener(TRANSITION_EVENT, handleTransitionStart);

    return () => {
      window.removeEventListener(TRANSITION_EVENT, handleTransitionStart);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    if (phase !== 'covering') return;

    const didPathChange = previousPathname.current !== pathname;
    const revealTimeoutId = didPathChange
      ? window.setTimeout(() => {
          setPhase('revealing');
        }, 0)
      : undefined;

    const idleTimeoutId = window.setTimeout(() => {
      setPhase('idle');
    }, didPathChange ? 620 : 420);

    return () => {
      if (revealTimeoutId !== undefined) {
        window.clearTimeout(revealTimeoutId);
      }
      window.clearTimeout(idleTimeoutId);
    };
  }, [pathname, phase, prefersReducedMotion]);

  useEffect(() => {
    previousPathname.current = pathname;
  }, [pathname]);

  if (prefersReducedMotion) return null;

  // Visual page overlay removed to prevent persistent layer artifacts on service pages.
  if (phase === 'idle' || phase === 'covering' || phase === 'revealing') {
    return null;
    }

  return null;
}
