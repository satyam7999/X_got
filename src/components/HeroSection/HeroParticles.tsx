"use client";

import React, { useRef, useEffect } from "react";

export function HeroParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Adaptive settings based on device resolution
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
    
    const maxParticles = isMobile ? 12 : isTablet ? 30 : 65;
    const initialParticles = isMobile ? 6 : isTablet ? 15 : 30;
    
    // Enable shadows only on high-performance desktop displays
    const enableShadows = !isMobile && !isTablet && window.devicePixelRatio <= 2;

    const particles: Array<{
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      opacity: number;
      color: string;
      wavePhase: number;
      waveSpeed: number;
      waveAmplitude: number;
    }> = [];

    const mouse = { x: -1000, y: -1000, radius: isMobile ? 60 : 120 };

    // Throttle mouse moves to avoid excessive CPU overhead
    let lastMouseMove = 0;
    const handleMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - lastMouseMove < 16) return; // ~60fps throttling
      lastMouseMove = now;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    // Throttle resize events
    let resizeTimeout: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        if (!canvas) return;
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      }, 150);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    const colors = [
      "rgba(158, 35, 35, 0.7)",   // Crimson Red
      "rgba(229, 62, 62, 0.65)",  // Flame Orange-Red
      "rgba(240, 214, 178, 0.6)",  // Golden Sparkle
      "rgba(197, 168, 128, 0.5)",  // Bronze Gold
      "rgba(243, 156, 18, 0.65)"   // Ember Amber
    ];

    const spawnParticle = (initY = false) => {
      return {
        x: Math.random() * width,
        y: initY ? Math.random() * height : height + Math.random() * 20,
        size: Math.random() * (isMobile ? 1.2 : 2.2) + 0.4,
        speedY: -(Math.random() * 1.0 + 0.3),
        speedX: Math.random() * 0.4 - 0.2,
        opacity: Math.random() * 0.5 + 0.25,
        color: colors[Math.floor(Math.random() * colors.length)],
        wavePhase: Math.random() * Math.PI * 2,
        waveSpeed: Math.random() * 0.01 + 0.003,
        waveAmplitude: Math.random() * 0.3 + 0.1,
      };
    };

    // Initialize particle pool
    for (let i = 0; i < initialParticles; i++) {
      particles.push(spawnParticle(true));
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Add new particles incrementally
      if (particles.length < maxParticles && Math.random() < 0.15) {
        particles.push(spawnParticle(false));
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.wavePhase += p.waveSpeed;
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.wavePhase) * p.waveAmplitude;

        // Interaction with mouse: push particles smoothly
        if (mouse.x > -1000) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;
          const radiusSq = mouse.radius * mouse.radius;

          if (distSq < radiusSq) {
            const dist = Math.sqrt(distSq);
            const force = (mouse.radius - dist) / mouse.radius;
            // Using fast approximations
            p.x += (dx / (dist || 1)) * force * (isMobile ? 1.2 : 2.5);
            p.y -= force * (isMobile ? 0.6 : 1.2);
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;

        if (enableShadows) {
          ctx.shadowBlur = 4;
          ctx.shadowColor = p.color;
        }

        ctx.globalAlpha = p.opacity;
        ctx.fill();

        // Recycle/Remove off-screen particles
        if (p.y < -10 || p.x < -10 || p.x > width + 10) {
          particles.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
      clearTimeout(resizeTimeout);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        mixBlendMode: "screen",
        zIndex: 3,
        opacity: 0.65,
      }}
    />
  );
}
