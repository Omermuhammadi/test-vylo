"use client";

import { useEffect, useRef } from "react";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dispatchLogoState = (showLogo: boolean) => {
      window.dispatchEvent(
        new CustomEvent("hero-scroll", { detail: { showLogo } })
      );
    };

    const handleScroll = () => {
      dispatchLogoState(window.scrollY > 32);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      dispatchLogoState(true);
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.hero}>
      <div className={styles.headlineWrap}>
        <h1 className={styles.headline} aria-label="Vylo Studio">
          <span className={styles.wordTop}>Vylo</span>
          <span className={styles.wordBottom}>Studio</span>
          <sup className={styles.tm}>TM</sup>
        </h1>
      </div>

      <div className={styles.colorField} aria-hidden="true">
        <div className={styles.colorBlobA} />
        <div className={styles.colorBlobB} />
        <div className={styles.colorBlobC} />
        <div className={styles.colorMesh} />
      </div>

      <div className={styles.bottom}>
        <p className={styles.subtitle}>
          A digital growth agency helping small businesses scale. We solve the
          complicated.
        </p>
      </div>
    </section>
  );
}
