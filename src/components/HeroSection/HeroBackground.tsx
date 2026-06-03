"use client";

import React, { useState, useEffect, forwardRef } from "react";
import Image from "next/image";

interface HeroBackgroundProps {
  videoSrc?: string;
  fallbackImage?: string;
}

export const HeroBackground = forwardRef<HTMLDivElement, HeroBackgroundProps>(
  ({ videoSrc = "/001.mp4", fallbackImage = "/westeros_landscape.png" }, ref) => {
    const [isVideoLoaded, setIsVideoLoaded] = useState(false);
    const [isMobileOrTablet, setIsMobileOrTablet] = useState(false);

    useEffect(() => {
      // Determine if we should load the video (disable on screens less than 1024px)
      const handleResize = () => {
        setIsMobileOrTablet(window.innerWidth < 1024);
      };

      handleResize(); // Initial check
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }, []);

    const handleVideoPlay = () => {
      setIsVideoLoaded(true);
    };

    return (
      <div
        ref={ref}
        style={{
          position: "absolute",
          top: "-10%",
          left: "-10%",
          width: "120%",
          height: "120%",
          zIndex: 0,
          overflow: "hidden",
          transformStyle: "preserve-3d",
          backfaceVisibility: "hidden",
        }}
        className="hero-background-container"
      >
        {/* Layer 1: Optimized Fantasy Landscape Fallback Image */}
        <img
          src={fallbackImage}
          alt="Westeros Dark Fantasy Landscape"
          fetchPriority="high"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            position: "absolute",
            top: 0,
            left: 0,
            zIndex: 1,
            opacity: isVideoLoaded ? 0 : 1,
            transition: "opacity 1.2s cubic-bezier(0.25, 1, 0.5, 1)",
            filter: "contrast(1.1) brightness(0.4) saturate(0.85)",
          }}
        />

        {/* Layer 2: Defer-Loaded HTML5 Video for Desktop/Laptop */}
        {!isMobileOrTablet && (
          <video
            src={videoSrc}
            autoPlay
            loop
            muted
            playsInline
            onLoadedData={handleVideoPlay}
            onCanPlayThrough={handleVideoPlay}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              position: "absolute",
              top: 0,
              left: 0,
              zIndex: 2,
              opacity: isVideoLoaded ? 1 : 0,
              transition: "opacity 1.5s cubic-bezier(0.25, 1, 0.5, 1)",
              filter: "contrast(1.15) brightness(0.45) saturate(0.85) sepia(0.04)",
              willChange: "opacity",
            }}
          />
        )}
      </div>
    );
  }
);

HeroBackground.displayName = "HeroBackground";
