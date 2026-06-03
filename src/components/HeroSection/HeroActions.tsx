"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { Compass, Crown } from "lucide-react";

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
  hasBurst?: boolean;
}

interface BurstParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
}

// Magnetic Button component with mouse pull & particle burst triggers
function MagneticButton({ children, onClick, className, style, hasBurst = false }: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 90, damping: 14, mass: 0.3 });
  const springY = useSpring(y, { stiffness: 90, damping: 14, mass: 0.3 });

  const [burstParticles, setBurstParticles] = useState<BurstParticle[]>([]);
  const nextParticleId = useRef(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    // Disable magnetic physics on mobile/touch interfaces to conserve performance
    setIsDesktop(window.innerWidth >= 1024 && !("ontouchstart" in window));
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!isDesktop) return;
    const button = ref.current;
    if (!button) return;

    const { clientX, clientY } = e;
    const rect = button.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const pullX = (clientX - centerX) * 0.32;
    const pullY = (clientY - centerY) * 0.32;
    
    x.set(pullX);
    y.set(pullY);
  };

  const handleMouseEnter = () => {
    if (!hasBurst || !isDesktop) return;

    const colors = ["#D4AF37", "#F5E6B3", "#FFF", "#8c6d41", "#f0d6b2"];
    const count = 12; // Moderate count to stay lightweight
    const newParticles: BurstParticle[] = Array.from({ length: count }).map(() => {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 75 + 25;
      return {
        id: nextParticleId.current++,
        x: Math.cos(angle) * speed,
        y: Math.sin(angle) * speed,
        size: Math.random() * 3.2 + 1.8,
        color: colors[Math.floor(Math.random() * colors.length)]
      };
    });

    setBurstParticles((prev) => [...prev, ...newParticles]);

    setTimeout(() => {
      setBurstParticles((prev) => prev.filter(p => !newParticles.find(np => np.id === p.id)));
    }, 800);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        x: isDesktop ? springX : 0,
        y: isDesktop ? springY : 0,
        ...style,
        position: "relative",
      }}
      className={`clickable ${className}`}
    >
      {/* Particle bursts */}
      {hasBurst && (
        <span style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "visible" }}>
          {burstParticles.map((p) => (
            <motion.span
              key={p.id}
              initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
              animate={{ x: p.x, y: p.y, scale: 0, opacity: 0 }}
              transition={{ duration: 0.75, ease: "easeOut" }}
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                width: p.size,
                height: p.size,
                borderRadius: "50%",
                backgroundColor: p.color,
                boxShadow: `0 0 6px ${p.color}`,
                zIndex: 10,
              }}
            />
          ))}
        </span>
      )}
      {children}
    </motion.button>
  );
}

interface HeroActionsProps {
  onBeginJourney?: () => void;
  onExplore?: () => void;
}

export function HeroActions({ onBeginJourney, onExplore }: HeroActionsProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "24px",
        flexWrap: "wrap",
        justifyContent: "center",
        width: "100%",
      }}
      className="hero-actions-row"
    >
      {/* Primary Golden Crown Button */}
      <MagneticButton
        onClick={onBeginJourney}
        hasBurst={true}
        className="hero-btn-primary"
      >
        <Crown size={15} style={{ flexShrink: 0 }} />
        <span>Begin The Journey</span>

        {/* Sliding Sheen Overlay */}
        <span className="btn-sheen-slide" />
      </MagneticButton>

      {/* Secondary Outline Glass Compass Button */}
      <MagneticButton
        onClick={onExplore}
        className="hero-btn-secondary"
      >
        <Compass size={16} className="compass-icon" style={{ flexShrink: 0 }} />
        <span>Explore Westeros</span>
      </MagneticButton>

      <style jsx global>{`
        /* Primary Gold CTA Styling */
        .hero-btn-primary {
          font-family: var(--font-cinzel);
          font-size: 0.78rem;
          letter-spacing: 0.16em;
          color: #050505;
          font-weight: 700;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          gap: 10px;
          border-radius: 14px;
          height: 60px;
          padding: 0 38px;
          cursor: pointer;
          border: none;
          outline: none;
          background: linear-gradient(135deg, #D4AF37 0%, #F5E6B3 100%);
          box-shadow: 0 4px 15px rgba(212, 175, 55, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.4);
          transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.4s ease, filter 0.4s ease;
          overflow: hidden;
          will-change: transform, box-shadow;
        }

        .hero-btn-primary:hover {
          transform: translateY(-4px) scale(1.03);
          box-shadow: 
            0 12px 30px rgba(212, 175, 55, 0.5), 
            0 0 12px rgba(212, 175, 55, 0.15), 
            inset 0 1px 0 rgba(255, 255, 255, 0.4);
        }

        .hero-btn-primary:focus-visible {
          box-shadow: 0 0 0 3px #ffffff, 0 0 0 5px var(--color-gold);
          transform: translateY(-2px);
        }

        .btn-sheen-slide {
          position: absolute;
          top: 0;
          left: -120%;
          width: 50%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.6), transparent);
          transform: skewX(-30deg);
          pointer-events: none;
          transition: left 0.75s ease;
        }

        .hero-btn-primary:hover .btn-sheen-slide {
          left: 170%;
          transition: left 0.9s cubic-bezier(0.25, 1, 0.5, 1);
        }

        /* Secondary Glass Outline CTA Styling */
        .hero-btn-secondary {
          font-family: var(--font-cinzel);
          font-size: 0.78rem;
          letter-spacing: 0.16em;
          color: #f5f3e9;
          font-weight: 600;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          gap: 10px;
          border-radius: 14px;
          height: 60px;
          padding: 0 38px;
          cursor: pointer;
          background-color: rgba(255, 255, 255, 0.04);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(212, 175, 55, 0.25);
          box-shadow: inset 0 0 10px rgba(212, 175, 55, 0.08), 0 4px 12px rgba(0, 0, 0, 0.45);
          transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1), border-color 0.4s ease, background-color 0.4s ease, box-shadow 0.4s ease;
          outline: none;
          overflow: hidden;
          will-change: transform, border-color, background-color, box-shadow;
        }

        .hero-btn-secondary:hover {
          transform: translateY(-4px) scale(1.02);
          border-color: var(--color-gold);
          background-color: rgba(255, 255, 255, 0.08);
          box-shadow: 
            inset 0 0 12px rgba(212, 175, 55, 0.2), 
            0 0 20px rgba(212, 175, 55, 0.25), 
            0 6px 18px rgba(0, 0, 0, 0.5);
        }

        .hero-btn-secondary:focus-visible {
          box-shadow: 0 0 0 3px #ffffff, 0 0 0 5px var(--color-gold);
          transform: translateY(-2px);
        }

        .hero-btn-secondary .compass-icon {
          transition: transform 0.8s cubic-bezier(0.25, 1, 0.5, 1);
        }

        .hero-btn-secondary:hover .compass-icon {
          transform: rotate(45deg);
        }

        /* Mobile specific layouts */
        @media (max-width: 768px) {
          .hero-actions-row {
            flex-direction: column;
            gap: 16px !important;
            padding: 0 12px;
          }
          .hero-btn-primary, .hero-btn-secondary {
            width: 100% !important;
            justify-content: center !important;
            height: 54px !important;
            border-radius: 12px !important;
            font-size: 0.75rem !important;
          }
        }
      `}</style>
    </div>
  );
}
