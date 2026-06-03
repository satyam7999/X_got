"use client";

import React from "react";
import { motion } from "framer-motion";

interface HeroScrollIndicatorProps {
  onClick?: () => void;
}

export function HeroScrollIndicator({ onClick }: HeroScrollIndicatorProps) {
  return (
    <motion.button
      onClick={onClick}
      aria-label="Scroll down to exploration chamber"
      style={{
        position: "absolute",
        bottom: "35px",
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "10px",
        cursor: "pointer",
        background: "none",
        border: "none",
        outline: "none",
        zIndex: 10,
      }}
      className="hero-scroll-btn"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <span className="scroll-helper-text">SCROLL TO DISCOVER</span>

      {/* Mouse shape scroll indicator */}
      <div className="mouse-wheel-container">
        <motion.div
          className="mouse-wheel-dot"
          animate={{
            y: [0, 12, 0],
            opacity: [1, 0.2, 1],
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <style jsx global>{`
        .scroll-helper-text {
          font-family: var(--font-cinzel);
          font-size: 0.65rem;
          letter-spacing: 0.24em;
          color: rgba(255, 255, 255, 0.45);
          transition: color 0.4s ease, text-shadow 0.4s ease;
          user-select: none;
        }

        .hero-scroll-btn:hover .scroll-helper-text {
          color: var(--color-gold-bright);
          text-shadow: 0 0 8px rgba(212, 175, 55, 0.3);
        }

        .mouse-wheel-container {
          width: 22px;
          height: 38px;
          border-radius: 12px;
          border: 1.5px solid rgba(212, 175, 55, 0.35);
          position: relative;
          display: flex;
          justify-content: center;
          padding-top: 6px;
          transition: border-color 0.4s ease, box-shadow 0.4s ease;
        }

        .hero-scroll-btn:hover .mouse-wheel-container {
          border-color: var(--color-gold);
          box-shadow: 0 0 10px rgba(212, 175, 55, 0.15);
        }

        .mouse-wheel-dot {
          width: 3px;
          height: 7px;
          border-radius: 1.5px;
          background-color: var(--color-gold);
          box-shadow: 0 0 4px var(--color-gold);
        }

        .hero-scroll-btn:focus-visible .mouse-wheel-container {
          border-color: #fff;
          box-shadow: 0 0 0 2px var(--color-gold);
        }

        @media (max-width: 768px) {
          .hero-scroll-btn {
            bottom: 24px !important;
          }
          .mouse-wheel-container {
            height: 32px !important;
            width: 18px !important;
            padding-top: 4px !important;
          }
          .scroll-helper-text {
            font-size: 0.58rem !important;
          }
        }
      `}</style>
    </motion.button>
  );
}
