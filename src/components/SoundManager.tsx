"use client";

import { useAudio } from "@/context/AudioContext";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

export default function SoundManager() {
  const { isPlaying, toggleAudio } = useAudio();

  // Equalizer heights mapping
  const equalizerBars = [
    { delay: 0.1, duration: 0.8 },
    { delay: 0.4, duration: 1.2 },
    { delay: 0.2, duration: 0.9 },
    { delay: 0.6, duration: 1.4 },
    { delay: 0.3, duration: 1.0 },
  ];

  return (
    <div style={{ position: "relative" }}>
      {/* Small rotating sound waves behind/around button when playing */}
      {isPlaying && (
        <>
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
            style={{
              position: "absolute",
              inset: "-6px",
              borderRadius: "30px",
              border: "1.5px dashed rgba(212, 175, 55, 0.25)",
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
              border: "1px dotted rgba(212, 175, 55, 0.12)",
              pointerEvents: "none",
              zIndex: 1,
            }}
          />
        </>
      )}

      <motion.div
        layout
        onClick={toggleAudio}
        className="clickable sound-pill-widget"
        animate={
          isPlaying
            ? {
                scale: [1, 1.018, 1],
                boxShadow: [
                  "0 0 15px rgba(212, 175, 55, 0.25)",
                  "0 0 28px rgba(212, 175, 55, 0.45)",
                  "0 0 15px rgba(212, 175, 55, 0.25)",
                ],
              }
            : {
                scale: 1,
                boxShadow: "0 4px 15px rgba(0, 0, 0, 0.3)",
              }
        }
        transition={
          isPlaying
            ? {
                scale: { repeat: Infinity, duration: 3.5, ease: "easeInOut" },
                boxShadow: { repeat: Infinity, duration: 3.5, ease: "easeInOut" },
              }
            : { duration: 0.3 }
        }
        whileHover={{
          scale: 1.05,
          borderColor: "rgba(212, 175, 55, 0.6)",
          boxShadow: "0 0 25px rgba(212, 175, 55, 0.55), inset 0 0 10px rgba(212, 175, 55, 0.15)",
        }}
        whileTap={{ scale: 0.97 }}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          cursor: "pointer",
          padding: "10px 20px",
          borderRadius: "30px",
          border: isPlaying
            ? "1.5px solid rgba(212, 175, 55, 0.5)"
            : "1px solid rgba(212, 175, 55, 0.22)",
          backgroundColor: isPlaying
            ? "rgba(18, 18, 17, 0.72)"
            : "rgba(10, 10, 10, 0.45)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          opacity: isPlaying ? 1 : 0.75,
          transition: "border-color 0.4s ease, background-color 0.4s ease, opacity 0.4s ease",
          zIndex: 2,
          position: "relative",
          userSelect: "none",
        }}
        title={isPlaying ? "Mute Game of Thrones Theme" : "Play Game of Thrones Theme"}
      >
        {/* Equalizer Bars */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            gap: "2.5px",
            height: "14px",
            width: "20px",
          }}
        >
          {equalizerBars.map((bar, index) => (
            <motion.span
              key={index}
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
                  : { duration: 0.3 }
              }
              style={{
                width: "2px",
                backgroundColor: isPlaying ? "#D4AF37" : "rgba(255, 255, 255, 0.4)",
                borderRadius: "1px",
                boxShadow: isPlaying ? "0 0 6px rgba(212, 175, 55, 0.7)" : "none",
                display: "inline-block",
              }}
            />
          ))}
        </div>

        {/* Morphing Icon Container */}
        <motion.div
          layout
          style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
        >
          {isPlaying ? (
            <motion.div
              initial={{ scale: 0.7, rotate: -25 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
            >
              <Volume2 size={16} style={{ color: "#D4AF37", filter: "drop-shadow(0 0 4px rgba(212,175,55,0.7))" }} />
            </motion.div>
          ) : (
            <motion.div
              initial={{ scale: 0.7, rotate: 25 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
            >
              <VolumeX size={16} style={{ color: "rgba(255, 255, 255, 0.55)" }} />
            </motion.div>
          )}
        </motion.div>

        {/* Smooth transitioning text label */}
        <motion.span
          layout
          style={{
            fontFamily: "var(--font-cinzel)",
            fontSize: "0.68rem",
            letterSpacing: "0.12em",
            color: isPlaying ? "#D4AF37" : "rgba(255, 255, 255, 0.55)",
            fontWeight: 600,
            whiteSpace: "nowrap",
            textShadow: isPlaying ? "0 0 10px rgba(212,175,55,0.4)" : "none",
            transition: "color 0.4s ease",
          }}
        >
          {isPlaying ? "Westeros Ambience" : "Sound Muted"}
        </motion.span>
      </motion.div>
    </div>
  );
}
