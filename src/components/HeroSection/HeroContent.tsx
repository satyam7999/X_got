"use client";

import React from "react";
import { motion } from "framer-motion";

interface HeroContentProps {
  children?: React.ReactNode;
}

export function HeroContent({ children }: HeroContentProps) {
  // Container stagger animation settings
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
  } as const;

  // Subtitle reveal variant
  const subtitleVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.0,
        ease: "easeOut" as const,
      },
    },
  } as const;

  // Letter reveal variant
  const letterVariants = {
    hidden: { opacity: 0, y: 30, filter: "blur(10px)", scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 80,
        damping: 15,
      },
    },
  } as const;

  // Text fade-in variant
  const textVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 0.95,
      y: 0,
      transition: {
        duration: 1.0,
        ease: "easeOut" as const,
      },
    },
  } as const;

  const titleString = "GAME OF THRONES";

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      style={{
        position: "relative",
        zIndex: 5,
        textAlign: "center",
        maxWidth: "850px",
        padding: "0 24px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%",
      }}
      className="hero-content-chamber"
    >
      {/* Soft Radial Gold Ambient Glow behind text */}
      <div
        style={{
          position: "absolute",
          width: "min(600px, 90vw)",
          height: "400px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(212, 175, 55, 0.08) 0%, rgba(212, 175, 55, 0.02) 50%, transparent 70%)",
          pointerEvents: "none",
          zIndex: -1,
          top: "40%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          filter: "blur(35px)",
        }}
      />

      {/* Subtitle Element */}
      <motion.div
        variants={subtitleVariants}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "14px",
          marginBottom: "20px",
        }}
        className="hero-subtitle-container"
      >
        <div className="subtitle-line left-line" />
        <span className="subtitle-star">✦</span>
        <span className="subtitle-text">A Premium Digital Experience</span>
        <span className="subtitle-star">✦</span>
        <div className="subtitle-line right-line" />
      </motion.div>

      {/* Cinematic Main Title */}
      <h1 className="hero-royal-title" aria-label="Game of Thrones">
        {titleString.split(" ").map((word, wordIdx) => (
          <span key={wordIdx} className="title-word">
            {word.split("").map((char, charIdx) => (
              <motion.span
                key={charIdx}
                variants={letterVariants}
                style={{ display: "inline-block" }}
              >
                {char}
              </motion.span>
            ))}
          </span>
        ))}
      </h1>

      {/* Tagline */}
      <motion.div variants={textVariants} className="hero-tagline-container">
        <h2 className="hero-tagline-text">
          Seven Kingdoms. Countless Betrayals. One Iron Throne.
        </h2>
      </motion.div>

      {/* Readable Description */}
      <motion.p variants={textVariants} className="hero-description-text">
        Enter the world of Westeros, where noble houses battle for power,
        dragons return to the skies, and the fate of kingdoms is decided by
        honor, ambition, and war.
      </motion.p>

      {/* Actions / CTA Buttons */}
      <motion.div variants={textVariants} style={{ width: "100%" }}>
        {children}
      </motion.div>

      <style jsx global>{`
        /* Subtitle Styling */
        .hero-subtitle-container {
          user-select: none;
        }
        .subtitle-line {
          width: 40px;
          height: 1px;
          opacity: 0.5;
        }
        .left-line {
          background: linear-gradient(90deg, transparent, var(--color-gold));
        }
        .right-line {
          background: linear-gradient(90deg, var(--color-gold), transparent);
        }
        .subtitle-star {
          color: var(--color-gold);
          font-size: 0.75rem;
          text-shadow: 0 0 6px rgba(212, 175, 55, 0.5);
        }
        .subtitle-text {
          font-family: var(--font-cinzel);
          font-size: clamp(0.7rem, 2vw, 0.82rem);
          letter-spacing: 0.38em;
          color: var(--color-gold);
          text-transform: uppercase;
          text-shadow: 0 0 10px rgba(212, 175, 55, 0.3);
          font-weight: 600;
        }

        /* Title Styling (Cinematic Awwwards look) */
        .hero-royal-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.6rem, 8vw, 5.4rem);
          letter-spacing: 0.08em;
          font-weight: 700;
          line-height: 1.05;
          margin: 0 0 24px 0;
          display: flex;
          flex-wrap: wrap;
          justifyContent: center;
          text-transform: uppercase;
          filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.95));
          user-select: none;
        }
        .title-word {
          display: flex;
          white-space: nowrap;
        }
        .title-word:first-child {
          margin-right: 0.3em;
        }

        @keyframes goldShineGPU {
          0% { background-position: -150% 0, 0 0; }
          22% { background-position: 150% 0, 0 0; }
          100% { background-position: 150% 0, 0 0; }
        }
        
        .hero-royal-title span {
          background-image: 
            linear-gradient(120deg, transparent 35%, rgba(255, 255, 255, 0.65) 45%, rgba(255, 255, 255, 0.65) 50%, transparent 60%),
            linear-gradient(180deg, #ffffff 0%, #f5e8c8 45%, #d4af37 100%);
          background-size: 200% 100%, auto;
          background-repeat: no-repeat, repeat;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: goldShineGPU 9s infinite ease-in-out;
          will-change: background-position;
        }

        /* Tagline Text */
        .hero-tagline-container {
          margin-bottom: 22px;
        }
        .hero-tagline-text {
          font-family: var(--font-cinzel);
          font-size: clamp(0.95rem, 2.5vw, 1.3rem);
          letter-spacing: 0.22em;
          color: var(--color-gold-bright);
          fontWeight: 400;
          text-shadow: 0 2px 8px rgba(0,0,0,0.9);
          line-height: 1.3;
        }

        /* Description */
        .hero-description-text {
          font-family: var(--font-inter);
          font-size: clamp(0.88rem, 2vw, 1.05rem);
          color: #f5f3e9; /* ivory */
          line-height: 1.8;
          max-width: 680px;
          margin: 0 auto 40px auto;
          text-shadow: 0 2px 6px rgba(0,0,0,0.95), 0 0 10px rgba(255,255,255,0.05);
          opacity: 0.9;
        }

        @media (max-width: 768px) {
          .hero-royal-title {
            font-size: clamp(2.2rem, 10vw, 3.2rem) !important;
            margin-bottom: 16px;
          }
          .hero-tagline-text {
            font-size: 1.0rem !important;
            letter-spacing: 0.15em !important;
          }
          .hero-description-text {
            margin-bottom: 28px !important;
            line-height: 1.6;
          }
        }
      `}</style>
    </motion.div>
  );
}
