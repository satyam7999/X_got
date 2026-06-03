"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { HeroBackground } from "./HeroBackground";
import { HeroOverlay } from "./HeroOverlay";
import { HeroParticles } from "./HeroParticles";
import { HeroContent } from "./HeroContent";
import { HeroActions } from "./HeroActions";
import { HeroAudioControl } from "./HeroAudioControl";
import { HeroScrollIndicator } from "./HeroScrollIndicator";

// Register ScrollTrigger plugin on client mount
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [isMediaReady, setIsMediaReady] = useState(false);

  // 1. Prevent Hydration Mismatch
  useEffect(() => {
    setIsMounted(true);
    
    // Fallback: If media load event takes too long, force reveal after 2.5s
    const timeout = setTimeout(() => {
      setIsMediaReady(true);
    }, 2500);

    return () => clearTimeout(timeout);
  }, []);

  // 2. GSAP ScrollTrigger setup for high-fidelity parallax
  useEffect(() => {
    if (!isMounted || !isMediaReady) return;

    const ctx = gsap.context(() => {
      // Background scroll parallax
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 15,
          scale: 1.05,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      }

      // Content fade & lift on scroll
      if (contentRef.current) {
        gsap.to(contentRef.current, {
          yPercent: -20,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom 30%",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      }
    }, containerRef);

    return () => {
      ctx.revert(); // Garbage collection to prevent memory leaks
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [isMounted, isMediaReady]);

  // 3. Mouse parallax effect for deep visual styling
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!isMounted || window.innerWidth < 1024) return;

    let rAFId: number;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    const handleMouseMove = (e: MouseEvent) => {
      target.x = (e.clientX - window.innerWidth / 2) * 0.05;
      target.y = (e.clientY - window.innerHeight / 2) * 0.05;
    };

    const updateParallax = () => {
      // Smooth interpolation (lerp)
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;
      
      setMousePos({ x: current.x, y: current.y });
      rAFId = requestAnimationFrame(updateParallax);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    updateParallax();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rAFId);
    };
  }, [isMounted]);

  const handleScrollToExplore = () => {
    const nextSection = document.querySelector("#about-series");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Prevent rendering on SSR to keep hydration clean
  if (!isMounted) {
    return (
      <section
        style={{
          height: "100vh",
          backgroundColor: "var(--bg-obsidian)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      />
    );
  }

  return (
    <section
      ref={containerRef}
      style={{
        position: "relative",
        height: "100vh",
        width: "100vw",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "var(--bg-obsidian)",
        overflow: "hidden",
      }}
      aria-label="Cinematic Game of Thrones Universe Entrance"
    >
      {/* Cinematic Media Loader */}
      <AnimatePresence>
        {!isMediaReady && (
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            style={{
              position: "absolute",
              inset: 0,
              background: "radial-gradient(ellipse at center, #111110 0%, #030303 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 999,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
              <div className="royal-spinner" />
              <span
                style={{
                  fontFamily: "var(--font-cinzel)",
                  fontSize: "0.75rem",
                  letterSpacing: "0.3em",
                  color: "var(--color-gold)",
                  textTransform: "uppercase",
                }}
              >
                Loading Westeros...
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Parallax Grouping Layer */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate3d(${mousePos.x * -0.3}px, ${mousePos.y * -0.3}px, 0)`,
          willChange: "transform",
        }}
      >
        <HeroBackground
          ref={bgRef}
          videoSrc="/001.mp4"
          fallbackImage="/westeros_landscape.png"
        />
      </div>

      <HeroOverlay />

      <HeroParticles />

      {/* Floating Dragon Silhouette */}
      <div className="dragon-silhouette-container" style={{ zIndex: 4 }}>
        <div className="dragon-silhouette" />
      </div>

      {/* Parallax Content Grouping Wrapper */}
      <div
        ref={contentRef}
        style={{
          position: "relative",
          zIndex: 5,
          transform: `translate3d(${mousePos.x * 0.4}px, ${mousePos.y * 0.4}px, 0)`,
          willChange: "transform, opacity",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
        }}
      >
        <HeroContent>
          <HeroActions
            onBeginJourney={handleScrollToExplore}
            onExplore={handleScrollToExplore}
          />
        </HeroContent>
      </div>

      <HeroAudioControl />

      <HeroScrollIndicator onClick={handleScrollToExplore} />

      <style jsx global>{`
        /* Royal Spinner */
        @keyframes spinnerRotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .royal-spinner {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 2px solid rgba(197, 168, 128, 0.1);
          border-top: 2px solid var(--color-gold);
          animation: spinnerRotate 1.2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        /* Dragon Animation details */
        .dragon-silhouette-container {
          position: absolute;
          top: 15%;
          left: -200px;
          width: 140px;
          height: 100px;
          pointer-events: none;
          opacity: 0.1;
          animation: flyDragon 50s linear infinite;
        }

        .dragon-silhouette {
          width: 100%;
          height: 100%;
          background-image: url('data:image/svg+xml,%3Csvg viewBox=\"0 0 100 70\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cpath d=\"M50,35 C55,25 65,15 80,10 C75,20 70,30 55,35 C65,42 75,48 85,50 C70,48 60,42 50,40 C45,45 35,55 25,60 C30,50 35,40 45,35 C35,32 25,28 15,25 C30,28 40,32 50,35 Z\" fill=\"%23000\"/%3E%3C/svg%3E');
          background-size: contain;
          background-repeat: no-repeat;
          animation: flapWings 1.4s ease-in-out infinite alternate;
        }

        @keyframes flyDragon {
          0% {
            left: -200px;
            top: 25%;
            transform: scale(0.6) rotate(5deg);
          }
          50% {
            top: 12%;
            transform: scale(0.8) rotate(-2deg);
          }
          100% {
            left: calc(100vw + 200px);
            top: 20%;
            transform: scale(0.95) rotate(5deg);
          }
        }

        @keyframes flapWings {
          0% { transform: scaleY(0.4); }
          100% { transform: scaleY(1.1); }
        }
      `}</style>
    </section>
  );
}
export { HeroBackground, HeroOverlay, HeroParticles, HeroContent, HeroActions, HeroAudioControl, HeroScrollIndicator };
