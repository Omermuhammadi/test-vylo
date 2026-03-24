"use client";

import { useState, useRef, useCallback } from "react";
import { Howl } from "howler";

export default function SoundToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const soundRef = useRef<Howl | null>(null);

  const toggle = useCallback(() => {
    // Lazy-initialize on first user gesture (respects autoplay policy)
    if (!soundRef.current) {
      soundRef.current = new Howl({
        src: ["/audio/ambient.mp3"],
        format: ["mp3"],
        loop: true,
        volume: 0.15,
        html5: true,
        onplayerror: () => {
          setIsPlaying(false);
        },
        onloaderror: () => {
          setIsPlaying(false);
        },
      });
    }

    const sound = soundRef.current;

    if (isPlaying) {
      sound.fade(0.15, 0, 500);
      setTimeout(() => sound.pause(), 500);
      setIsPlaying(false);
    } else {
      sound.play();
      sound.fade(0, 0.15, 500);
      setIsPlaying(true);
    }
  }, [isPlaying]);

  return (
    <button
      onClick={toggle}
      aria-label={isPlaying ? "Mute ambient audio" : "Play ambient audio"}
      className="fixed bottom-6 right-6 z-[100] text-[0.7rem] uppercase tracking-[0.2em] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors duration-300 font-medium"
      data-cursor="pointer"
    >
      {isPlaying ? "Mute" : "Play"}
    </button>
  );
}
