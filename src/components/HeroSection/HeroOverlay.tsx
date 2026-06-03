"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export function HeroOverlay() {
  const [isMobileDevice, setIsMobileDevice] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobileDevice(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 2,
        pointerEvents: "none",
      }}
      className="hero-overlay-chamber"
    >
      {/* 1. Cinematic Dark Gradients & Radial Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `
            radial-gradient(circle at 50% 50%, rgba(5, 5, 5, 0.1) 0%, rgba(5, 5, 5, 0.88) 90%),
            linear-gradient(180deg, rgba(5, 5, 5, 0.6) 0%, transparent 15%, transparent 85%, rgba(5, 5, 5, 1) 100%)
          `,
          zIndex: 1,
        }}
      />

      {/* 2. Soft Edge Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          boxShadow: "inset 0 0 100px rgba(0, 0, 0, 0.95)",
          zIndex: 2,
        }}
      />

      {/* 3. Volumetric Golden Light Glow behind text */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "min(1200px, 90vw)",
          height: "450px",
          background: "radial-gradient(ellipse at top, rgba(212, 175, 55, 0.12) 0%, rgba(212, 175, 55, 0.02) 50%, transparent 70%)",
          zIndex: 3,
          mixBlendMode: "screen",
          filter: "blur(20px)",
        }}
      />

      {/* 4. Ambient Fog Layers (GPU-Accelerated) */}
      {!isMobileDevice && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            overflow: "hidden",
            zIndex: 4,
            opacity: 0.35,
          }}
        >
          <div className="fog-layer fog-1" />
          <div className="fog-layer fog-2" />
        </div>
      )}

      <style jsx global>{`
        .fog-layer {
          position: absolute;
          width: 200%;
          height: 100%;
          background: url("data:image/svg+xml,%3Csvg viewBox='0 0 1000 600' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='fog'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.012' numOctaves='3'/%3E%3CfeColorMatrix type='matrix' values='1 0 0 0 1 0 1 0 0 1 0 0 1 0 1 0 0 0 0.25 0'/%3E%3C/filter%3E%3Crect width='1000' height='600' filter='url(%23fog)'/%3E%3C/svg%3E");
          background-repeat: repeat-x;
          background-size: 50% 100%;
          will-change: transform;
          transform: translate3d(0, 0, 0);
        }

        .fog-1 {
          left: 0;
          animation: moveFogGPU 85s linear infinite;
        }

        .fog-2 {
          left: 0;
          animation: moveFogGPU 130s linear infinite reverse;
          top: 8%;
        }

        @keyframes moveFogGPU {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
      `}</style>
    </div>
  );
}
