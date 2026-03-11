"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

type IntroPhase = "intro" | "reveal" | "done";

const REVEAL_TRIGGER_SECONDS = 3.4;
const REVEAL_DURATION_MS = 1700;
const FALLBACK_REVEAL_MS = 6200;

export default function IntroSequence({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<IntroPhase>("intro");
  const revealTimeoutRef = useRef<number | null>(null);
  const fallbackTimeoutRef = useRef<number | null>(null);

  const startReveal = useCallback(() => {
    setPhase((current) => {
      if (current !== "intro") return current;
      return "reveal";
    });
  }, []);

  useEffect(() => {
    if (phase === "done") {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  useEffect(() => {
    fallbackTimeoutRef.current = window.setTimeout(startReveal, FALLBACK_REVEAL_MS);

    return () => {
      if (fallbackTimeoutRef.current) window.clearTimeout(fallbackTimeoutRef.current);
    };
  }, [startReveal]);

  useEffect(() => {
    if (phase !== "reveal") return;

    revealTimeoutRef.current = window.setTimeout(() => {
      setPhase("done");
    }, REVEAL_DURATION_MS);

    return () => {
      if (revealTimeoutRef.current) window.clearTimeout(revealTimeoutRef.current);
    };
  }, [phase]);

  const handleVideoTimeUpdate = (currentTime: number) => {
    if (phase !== "intro") return;
    if (currentTime >= REVEAL_TRIGGER_SECONDS) startReveal();
  };

  return (
    <div className="relative">
      <div className={`landing-layer ${phase === "intro" ? "landing-hidden" : "landing-revealing"}`}>
        {children}
      </div>

      {phase !== "done" && (
        <div
          className={`intro-overlay ${phase === "reveal" ? "intro-reveal" : ""}`}
          aria-hidden={phase === "done"}
        >
          <video
            autoPlay
            muted
            playsInline
            preload="auto"
            className="intro-video"
            onTimeUpdate={(event) => handleVideoTimeUpdate(event.currentTarget.currentTime)}
            onEnded={startReveal}
          >
            <source src="/novo%20video.mp4" type="video/mp4" />
          </video>

          <div className="intro-shade" />

          <div className={`intro-energy ${phase === "reveal" ? "intro-energy-active" : ""}`}>
            <div className="intro-energy-wave" />
            <div className="intro-energy-wave intro-energy-wave-soft" />
            {Array.from({ length: 18 }).map((_, index) => (
              <span
                key={index}
                className="intro-energy-particle"
                style={
                  {
                    "--idx": index,
                  } as CSSProperties
                }
              />
            ))}
          </div>

          <button type="button" className="intro-skip" onClick={startReveal}>
            Skip Intro
          </button>
        </div>
      )}
    </div>
  );
}
