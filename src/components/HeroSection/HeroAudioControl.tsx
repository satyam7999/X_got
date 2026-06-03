"use client";

import React from "react";
import { useAudio } from "@/context/AudioContext";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

export function HeroAudioControl() {
  const { isPlaying, toggleAudio } = useAudio();

  const equalizerBars = [
    { delay: 0.1, duration: 0.8 },
    { delay: 0.4, duration: 1.2 },
    { delay: 0.2, duration: 0.9 },
    { delay: 0.6, duration: 1.4 },
    { delay: 0.3, duration: 1.0 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        bottom: "30px",
        right: "4%",
        zIndex: 10,
      }}
      className="hero-audio-wrapper"
    >
      {/* Decorative dashed rings when playing */}
      {isPlaying && (
        <>
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
            style={{
              position: "absolute",
              inset: "-6px",
              borderRadius: "30px",
              border: "1.5px dashed rgba(212, 175, 55, 0.22)",
              pointerEvents: "none",
              zIndex: 1,
            }}
          />
          <motion.span
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            style={{
              position: "absolute",
              inset: "-12px",
              borderRadius: "36px",
              border: "1px dotted rgba(212, 175, 55, 0.1)",
              pointerEvents: "none",
              zIndex: 1,
            }}
          />
        </>
      )}

      {/* Main button layout */}
      <motion.button
        onClick={toggleAudio}
        aria-label={isPlaying ? "Mute Westeros ambience" : "Play Westeros ambience"}
        className="hero-audio-pill"
        whileHover={{
          scale: 1.05,
          borderColor: "rgba(212, 175, 55, 0.55)",
          boxShadow: "0 0 20px rgba(212, 175, 55, 0.45), inset 0 0 8px rgba(212, 175, 55, 0.12)",
        }}
        whileTap={{ scale: 0.96 }}
        animate={
          isPlaying
            ? {
                boxShadow: [
                  "0 0 12px rgba(212, 175, 55, 0.2)",
                  "0 0 24px rgba(212, 175, 55, 0.38)",
                  "0 0 12px rgba(212, 175, 55, 0.2)",
                ],
              }
            : { boxShadow: "0 4px 12px rgba(0, 0, 0, 0.4)" }
        }
        transition={
          isPlaying
            ? { repeat: Infinity, duration: 4.0, ease: "easeInOut" }
            : { duration: 0.2 }
        }
      >
        {/* Animated equalizer waves */}
        <div className="audio-equalizer">
          {equalizerBars.map((bar, idx) => (
            <motion.span
              key={idx}
              animate={
                isPlaying
                  ? { height: ["20%", "95%", "20%"] }
                  : { height: "20%" }
              }
              transition={
                isPlaying
                  ? {
                      repeat: Infinity,
                      duration: bar.duration,
                      delay: bar.delay,
                      ease: "easeInOut",
                    }
                  : { duration: 0.2 }
              }
              style={{
                width: "2px",
                backgroundColor: isPlaying ? "#D4AF37" : "rgba(255, 255, 255, 0.38)",
                borderRadius: "1px",
                boxShadow: isPlaying ? "0 0 5px rgba(212, 175, 55, 0.5)" : "none",
                display: "inline-block",
              }}
            />
          ))}
        </div>

        {/* Icon toggle */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          {isPlaying ? (
            <Volume2 size={14} style={{ color: "#D4AF37", filter: "drop-shadow(0 0 3px rgba(212,175,55,0.5))" }} />
          ) : (
            <VolumeX size={14} style={{ color: "rgba(255, 255, 255, 0.45)" }} />
          )}
        </div>

        {/* Floating Label */}
        <span className="audio-label">
          {isPlaying ? "Westeros Sound" : "Muted"}
        </span>
      </motion.button>

      <style jsx global>{`
        .hero-audio-pill {
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          padding: 8px 18px;
          height: 38px;
          border-radius: 20px;
          border: 1px solid rgba(212, 175, 55, 0.2);
          background-color: rgba(10, 10, 10, 0.45);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          color: inherit;
          outline: none;
          user-select: none;
          z-index: 2;
          position: relative;
          transition: border-color 0.4s ease, background-color 0.4s ease;
        }

        .hero-audio-pill:focus-visible {
          border-color: var(--color-gold);
          box-shadow: 0 0 0 2px #fff;
        }

        .audio-equalizer {
          display: flex;
          align-items: flex-end;
          gap: 2px;
          height: 12px;
          width: 18px;
        }

        .audio-label {
          font-family: var(--font-cinzel);
          font-size: 0.65rem;
          letter-spacing: 0.1em;
          color: rgba(255, 255, 255, 0.55);
          font-weight: 600;
          white-space: nowrap;
          transition: color 0.4s ease;
        }

        .hero-audio-pill:hover .audio-label {
          color: var(--color-gold-bright);
        }

        @media (max-width: 768px) {
          .hero-audio-wrapper {
            bottom: auto !important;
            top: 24px !important;
            right: 24px !important;
          }
          .hero-audio-pill {
            padding: 6px 14px !important;
            height: 34px !important;
          }
          .audio-label {
            display: none !important; /* Hide text on mobile to save screen space */
          }
        }
      `}</style>
    </div>
  );
}
