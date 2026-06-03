"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { BookOpen, Scroll, Crown, Trophy, Globe, Shield } from "lucide-react";

import { CornerOrnament } from "./CornerOrnament";

// Right Staggered Premium Info Card Component
interface InfoCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  offsetY: number;
}

function StaggeredInfoCard({ icon, label, value, offsetY }: InfoCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: offsetY + 40 }}
      whileInView={{ opacity: 1, y: offsetY }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: offsetY - 8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 90, damping: 14 }}
      style={{
        position: "relative",
        padding: "26px 30px",
        backgroundColor: "rgba(12, 12, 11, 0.45)",
        backdropFilter: "blur(20px)",
        border: isHovered
          ? "1px solid rgba(212, 175, 55, 0.35)"
          : "1px solid rgba(197, 168, 128, 0.12)",
        borderRadius: "18px",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        cursor: "pointer",
        overflow: "hidden",
        boxShadow: isHovered
          ? "0 15px 35px rgba(212,175,55,0.06), inset 0 0 15px rgba(212,175,55,0.02)"
          : "0 10px 30px rgba(0,0,0,0.3)",
        transition: "border-color 0.4s ease, box-shadow 0.4s ease",
      }}
    >
      {/* Dynamic Cursor Light Reflection (Sheen Glow) */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              zIndex: 1,
              background: `radial-gradient(circle 130px at ${mousePos.x}px ${mousePos.y}px, rgba(212, 175, 55, 0.08), transparent 75%)`,
            }}
          />
        )}
      </AnimatePresence>

      {/* Gold Edge Highlights */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "15%",
          width: "70%",
          height: "1px",
          background: isHovered
            ? "linear-gradient(90deg, transparent, var(--color-gold-bright), transparent)"
            : "linear-gradient(90deg, transparent, rgba(197, 168, 128, 0.15), transparent)",
          transition: "background 0.4s ease",
        }}
      />

      <div style={{ display: "flex", alignItems: "center", gap: "12px", position: "relative", zIndex: 2 }}>
        <motion.div
          animate={isHovered ? { rotate: 360 } : { rotate: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            backgroundColor: "rgba(197, 168, 128, 0.06)",
            border: "1px solid rgba(197, 168, 128, 0.15)",
            color: "var(--color-gold)",
          }}
        >
          {icon}
        </motion.div>
        <span
          style={{
            fontFamily: "var(--font-cinzel)",
            fontSize: "0.75rem",
            letterSpacing: "0.2em",
            color: isHovered ? "var(--color-gold-bright)" : "var(--text-muted)",
            fontWeight: 600,
            textTransform: "uppercase",
            transition: "color 0.4s ease",
          }}
        >
          {label}
        </span>
      </div>

      <span
        style={{
          fontFamily: "var(--font-inter)",
          fontSize: "1rem",
          color: "var(--text-light)",
          fontWeight: 400,
          lineHeight: "1.4",
          position: "relative",
          zIndex: 2,
          opacity: 0.9,
          paddingLeft: "2px",
        }}
      >
        {value}
      </span>
    </motion.div>
  );
}

export default function AboutSeries() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const leftPanelRef = useRef<HTMLDivElement | null>(null);
  const [isLeftHovered, setIsLeftHovered] = useState(false);
  const [leftMousePos, setLeftMousePos] = useState({ x: 0, y: 0 });

  // Floating background particles inside the section to enforce immersive depth
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let w = (canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth);
    let h = (canvas.height = canvas.parentElement?.offsetHeight || 800);

    const particles: Array<{
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      opacity: number;
      fadeSpeed: number;
    }> = [];

    const spawnCount = 20;

    const createParticle = (init = false) => ({
      x: Math.random() * w,
      y: init ? Math.random() * h : h + 10,
      size: Math.random() * 1.8 + 0.6,
      speedY: -(Math.random() * 0.35 + 0.15),
      speedX: Math.random() * 0.2 - 0.1,
      opacity: Math.random() * 0.4 + 0.1,
      fadeSpeed: Math.random() * 0.002 + 0.001,
    });

    for (let i = 0; i < spawnCount; i++) {
      particles.push(createParticle(true));
    }

    const handleResize = () => {
      if (!canvas) return;
      w = canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth;
      h = canvas.height = canvas.parentElement?.offsetHeight || 800;
    };
    window.addEventListener("resize", handleResize);

    const run = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#c5a880";

      particles.forEach((p, idx) => {
        p.y += p.speedY;
        p.x += p.speedX;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.globalAlpha = p.opacity;
        ctx.fill();

        if (p.y < -10) {
          particles[idx] = createParticle();
        }
      });

      animId = requestAnimationFrame(run);
    };

    run();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  const infoCards = [
    {
      icon: <BookOpen size={16} />,
      label: "Adaptation Of",
      value: "A Song of Ice and Fire by George R. R. Martin",
      offsetY: -15,
    },
    {
      icon: <Scroll size={16} />,
      label: "Creators",
      value: "David Benioff & D. B. Weiss",
      offsetY: 20,
    },
    {
      icon: <Crown size={16} />,
      label: "Original Network",
      value: "HBO Max / Home Box Office",
      offsetY: -5,
    },
    {
      icon: <Trophy size={16} />,
      label: "Awards Won",
      value: "59 Primetime Emmy Awards (All-Time Record)",
      offsetY: 30,
    },
    {
      icon: <Globe size={16} />,
      label: "Global Popularity",
      value: "Broadcast in over 207 countries worldwide",
      offsetY: 10,
    },
    {
      icon: <Shield size={16} />,
      label: "Genre Matrix",
      value: "Epic Fantasy, Political Drama, Royal Tragedy",
      offsetY: 35,
    },
  ];

  const stats = [
    { number: "8", label: "SEASONS", detail: "Of Epic Storytelling" },
    { number: "73", label: "EPISODES", detail: "Of Blood and Fire" },
    { number: "59", label: "EMMY AWARDS", detail: "Record-Breaking Wins" },
    { number: "9.2", label: "IMDB SCORE", detail: "From Millions of Fans" },
    { number: "207", label: "COUNTRIES", detail: "Global Broadcast Scope" },
    { number: "90M+", label: "VIEWERS", detail: "Average Global Audience" },
  ];

  const handleLeftMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setLeftMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section
      id="about-series"
      style={{
        padding: "160px 4% 120px 4%",
        position: "relative",
        backgroundColor: "var(--bg-charcoal)",
        borderBottom: "1px solid rgba(197, 168, 128, 0.15)",
        zIndex: 5,
        overflow: "hidden",
      }}
    >
      {/* Background Gold Dust Canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* Atmospheric Volumetric Lighting Glow */}
      <div
        style={{
          position: "absolute",
          top: "-200px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "1200px",
          height: "600px",
          background: "radial-gradient(circle, rgba(197, 168, 128, 0.05) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      <div style={{ maxWidth: "1600px", margin: "0 auto", position: "relative", zIndex: 2 }}>
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "96px" }}>
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{
              fontFamily: "var(--font-cinzel)",
              fontSize: "0.85rem",
              letterSpacing: "0.45em",
              color: "var(--color-bronze)",
              textTransform: "uppercase",
              display: "block",
              marginBottom: "12px",
            }}
          >
            Chronicles of Westeros
          </motion.span>

          {/* Luxury Serif Title with Diagonal Sheen Sweep */}
          <div style={{ position: "relative", display: "inline-block" }}>
            <motion.h2
              initial={{ opacity: 0, filter: "blur(14px)", y: 15 }}
              whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="about-section-title"
              style={{
                fontFamily: "'Cormorant Garamond', var(--font-cinzel), serif",
                fontSize: "clamp(3rem, 5vw, 5.2rem)",
                letterSpacing: "0.08em",
                fontWeight: 800,
                margin: 0,
                lineHeight: "1.1",
                textTransform: "uppercase",
                background: "linear-gradient(180deg, #ffffff 0%, #f5e8c8 45%, #d4af37 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                filter: "drop-shadow(0 5px 12px rgba(0,0,0,0.9))",
              }}
            >
              ABOUT THE SERIES
            </motion.h2>
          </div>

          {/* Subtitle Horizontal Separators scaling from center */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "24px",
              marginTop: "20px",
            }}
          >
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              whileInView={{ width: "100px", opacity: 0.5 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: "easeOut" }}
              style={{
                height: "1px",
                background: "linear-gradient(90deg, transparent, var(--color-gold))",
              }}
            />
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 0.9, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              style={{
                fontFamily: "var(--font-cinzel)",
                fontSize: "0.85rem",
                color: "var(--color-gold)",
                letterSpacing: "0.2em",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              ✦ AN EPIC HBO PRODUCTION ✦
            </motion.span>
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              whileInView={{ width: "100px", opacity: 0.5 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: "easeOut" }}
              style={{
                height: "1px",
                background: "linear-gradient(270deg, transparent, var(--color-gold))",
              }}
            />
          </div>
        </div>

        {/* Narrative & Info Three-Column Grid */}
        <div className="about-narrative-composition">
          {/* LEFT SIDE: Manuscript Storytelling Panel */}
          <motion.div
            ref={leftPanelRef}
            onMouseMove={handleLeftMouseMove}
            onMouseEnter={() => setIsLeftHovered(true)}
            onMouseLeave={() => setIsLeftHovered(false)}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="manuscript-story-panel"
            style={{
              position: "relative",
              padding: "54px 50px",
              backgroundColor: "rgba(10, 10, 9, 0.45)",
              backdropFilter: "blur(24px)",
              borderRadius: "24px",
              border: "1px solid rgba(197, 168, 128, 0.12)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              boxShadow: "0 25px 60px rgba(0, 0, 0, 0.45)",
              overflow: "hidden",
            }}
          >
            {/* Fine Grain Parchment Noise Overlay */}
            <div className="parchment-noise-layer" />

            {/* Glowing gold border lining on hover */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "24px",
                border: "1px solid var(--color-gold)",
                opacity: isLeftHovered ? 0.3 : 0,
                pointerEvents: "none",
                transition: "opacity 0.6s cubic-bezier(0.25, 1, 0.5, 1)",
                zIndex: 3,
              }}
            />

            {/* Corner Knots */}
            <CornerOrnament position="tl" />
            <CornerOrnament position="tr" />
            <CornerOrnament position="bl" />
            <CornerOrnament position="br" />

            {/* Absolute SVG Border Tracing Line */}
            <svg
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                pointerEvents: "none",
                zIndex: 4,
                borderRadius: "24px",
              }}
            >
              <defs>
                <linearGradient id="tracingGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="transparent" />
                  <stop offset="35%" stopColor="var(--color-gold-bright)" />
                  <stop offset="50%" stopColor="#ffffff" />
                  <stop offset="65%" stopColor="var(--color-gold)" />
                  <stop offset="100%" stopColor="transparent" />
                </linearGradient>
              </defs>
              <motion.rect
                x="2"
                y="2"
                width="calc(100% - 4px)"
                height="calc(100% - 4px)"
                rx="24"
                stroke="url(#tracingGlow)"
                strokeWidth="2"
                fill="none"
                strokeDasharray="280 900"
                animate={{
                  strokeDashoffset: isLeftHovered ? [0, -1180] : 0,
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  opacity: isLeftHovered ? 1 : 0,
                  transition: "opacity 0.5s ease",
                }}
              />
            </svg>

            {/* Left Card Cursor Glow */}
            <AnimatePresence>
              {isLeftHovered && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{
                    position: "absolute",
                    inset: 0,
                    pointerEvents: "none",
                    zIndex: 2,
                    background: `radial-gradient(circle 280px at ${leftMousePos.x}px ${leftMousePos.y}px, rgba(197, 168, 128, 0.05), transparent 70%)`,
                  }}
                />
              )}
            </AnimatePresence>

            {/* Story Panel Title */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                marginBottom: "28px",
                position: "relative",
                zIndex: 5,
              }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-cinzel)",
                  fontSize: "1.35rem",
                  letterSpacing: "0.15em",
                  color: "var(--color-gold-bright)",
                  margin: 0,
                  fontWeight: 600,
                  textShadow: "0 2px 8px rgba(0, 0, 0, 0.6)",
                }}
              >
                THE SAGA OF ICE AND FIRE
              </h3>
            </div>

            {/* Scriptorium Description Text with medieval Drop Cap */}
            <div style={{ position: "relative", zIndex: 5 }}>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', var(--font-inter), serif",
                  fontSize: "1.25rem",
                  color: "rgba(245, 246, 248, 0.95)",
                  lineHeight: "2.0",
                  marginBottom: "26px",
                  textAlign: "justify",
                }}
              >
                <span className="drop-cap">G</span>
                ame of Thrones stands as a monumental landmark in television history,
                translating George R. R. Martin&apos;s critically acclaimed epic fantasy
                masterpiece <em>A Song of Ice and Fire</em> into a sweeping cinematic saga.
                Woven from strands of ruthless political intrigue, tragic dynastic betrayals,
                and forbidden alliances, the narrative builds a breathtaking tapestry of power
                where every ambition carries the ultimate price.
              </p>

              <p
                style={{
                  fontFamily: "'Cormorant Garamond', var(--font-inter), serif",
                  fontSize: "1.25rem",
                  color: "rgba(245, 246, 248, 0.8)",
                  lineHeight: "2.0",
                  textAlign: "justify",
                  margin: 0,
                }}
              >
                Spanning the frostbound battlements of the northern Wall to the scorched
                sands of Essos, ancient noble dynasties clash in a bloody struggle for custody
                of the legendary Iron Throne. Yet, while emperors and rebels wage their mortal
                wars, a silent supernatural chill gathers in the shadows of winter—an ancient,
                undead dread poised to consume everything in its path.
              </p>
            </div>
          </motion.div>

          {/* CENTER: Vertical Glowing Divider with Rotating Sigil */}
          <div className="runic-glowing-divider-column">
            <div className="vertical-glow-line top-line" />
            
            {/* Glowing Rotating Celtic Sigil */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
              style={{
                position: "relative",
                width: "90px",
                height: "90px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "24px 0",
                zIndex: 6,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: -8,
                  borderRadius: "50%",
                  background: "radial-gradient(circle, rgba(197, 168, 128, 0.18) 0%, transparent 70%)",
                  filter: "blur(2px)",
                  animation: "pulseRune 4s infinite alternate",
                }}
              />
              <svg viewBox="0 0 100 100" style={{ width: "100%", height: "100%", filter: "drop-shadow(0 0 8px rgba(197,168,128,0.45))" }}>
                <circle cx="50" cy="50" r="45" stroke="var(--color-bronze)" strokeWidth="1" fill="none" strokeDasharray="3 3" />
                <circle cx="50" cy="50" r="39" stroke="var(--color-gold-bright)" strokeWidth="1.2" fill="none" opacity="0.9" />
                <circle cx="50" cy="50" r="30" stroke="var(--color-gold)" strokeWidth="0.8" fill="none" strokeDasharray="8 4" />
                <circle cx="50" cy="50" r="10" stroke="var(--color-gold-bright)" strokeWidth="1" fill="none" />
                
                <line x1="50" y1="5" x2="50" y2="95" stroke="var(--color-bronze)" strokeWidth="0.6" opacity="0.6" />
                <line x1="5" y1="50" x2="95" y2="50" stroke="var(--color-bronze)" strokeWidth="0.6" opacity="0.6" />
                
                <path d="M50,14 L54,23 L46,23 Z" fill="var(--color-gold)" opacity="0.8" />
                <path d="M50,86 L54,77 L46,77 Z" fill="var(--color-gold)" opacity="0.8" />
                <path d="M14,50 L23,54 L23,46 Z" fill="var(--color-gold)" opacity="0.8" />
                <path d="M86,50 L77,54 L77,46 Z" fill="var(--color-gold)" opacity="0.8" />
                
                <path d="M50,26 L67,50 L50,74 L33,50 Z" stroke="var(--color-gold-bright)" strokeWidth="1.5" fill="none" />
                <path d="M50,33 L62,50 L50,67 L38,50 Z" stroke="var(--color-gold)" strokeWidth="0.8" fill="none" opacity="0.5" />
              </svg>
            </motion.div>

            <div className="vertical-glow-line bottom-line" />
          </div>

          {/* RIGHT SIDE: Staggered Floating Cards */}
          <div className="staggered-info-cards-grid">
            {infoCards.map((card, idx) => (
              <StaggeredInfoCard
                key={idx}
                icon={card.icon}
                label={card.label}
                value={card.value}
                offsetY={card.offsetY}
              />
            ))}
          </div>
        </div>

        {/* BOTTOM: Luxury Stone-Carved Statistics Section */}
        <div
          style={{
            borderTop: "1px solid rgba(197, 168, 128, 0.12)",
            paddingTop: "90px",
            marginTop: "90px",
            position: "relative",
          }}
        >
          {/* Subtle dust particles overlay specifically on stats */}
          <div className="stats-dust-overlay" />

          <div className="stats-box-grid">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.08, duration: 0.7 }}
                className="luxury-stat-box"
                style={{
                  textAlign: "center",
                  padding: "36px 20px",
                  borderRadius: "16px",
                  backgroundColor: "rgba(8, 8, 8, 0.5)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(197, 168, 128, 0.06)",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
                  transition: "all 0.5s cubic-bezier(0.25, 1, 0.5, 1)",
                  cursor: "pointer",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Embedded dynamic sheen in stats card */}
                <div className="stat-sheen-slide" />

                <div
                  style={{
                    fontFamily: "'Cormorant Garamond', var(--font-cinzel-deco), serif",
                    fontSize: "3.3rem",
                    fontWeight: 700,
                    lineHeight: "1.0",
                    marginBottom: "8px",
                    background: "linear-gradient(180deg, #ffffff 0%, #f5e8c8 45%, #d4af37 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.5))",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {stat.number}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-cinzel)",
                    fontSize: "0.8rem",
                    letterSpacing: "0.22em",
                    color: "var(--color-gold-bright)",
                    marginBottom: "6px",
                    fontWeight: 600,
                  }}
                >
                  {stat.label}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: "0.78rem",
                    color: "var(--text-muted)",
                    opacity: 0.85,
                  }}
                >
                  {stat.detail}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style jsx global>{`
        /* About Title shine sweep keyframes */
        @keyframes titleShineSweep {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }

        .about-section-title {
          background: linear-gradient(
            90deg,
            #d4af37 0%,
            #f5e8c8 25%,
            #ffffff 50%,
            #f5e8c8 75%,
            #d4af37 100%
          );
          background-size: 200% auto !important;
          -webkit-background-clip: text !important;
          -webkit-text-fill-color: transparent !important;
          animation: titleShineSweep 9s linear infinite;
        }

        /* Three column Narrative Layout */
        .about-narrative-composition {
          display: grid;
          grid-template-columns: 1.25fr 0.15fr 1.6fr;
          gap: 32px;
          alignItems: stretch;
          margin-bottom: 60px;
        }

        @media (max-width: 1200px) {
          .about-narrative-composition {
            grid-template-columns: 1fr;
            gap: 48px;
          }
          .runic-glowing-divider-column {
            display: none !important;
          }
        }

        /* Manuscript panel fine grain details */
        .manuscript-story-panel {
          transition: border-color 0.6s ease, box-shadow 0.6s ease, transform 0.6s cubic-bezier(0.25, 1, 0.5, 1) !important;
        }
        .manuscript-story-panel:hover {
          border-color: rgba(212, 175, 55, 0.28) !important;
          box-shadow: 0 35px 80px rgba(0,0,0,0.65), 0 0 45px rgba(212,175,55,0.06) !important;
          transform: translateY(-4px);
        }

        .parchment-noise-layer {
          position: absolute;
          inset: 0;
          opacity: 0.015;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 1;
        }

        .drop-cap {
          float: left;
          font-family: var(--font-cinzel-deco);
          font-size: 3.8rem;
          line-height: 0.75;
          padding-top: 4px;
          padding-right: 12px;
          padding-left: 2px;
          color: var(--color-gold-bright);
          text-shadow: 0 0 15px rgba(197, 168, 128, 0.4), 0 3px 6px rgba(0,0,0,0.85);
          font-weight: 900;
        }

        /* Center runic column details */
        .runic-glowing-divider-column {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        .vertical-glow-line {
          width: 1px;
          flex-grow: 1;
        }
        .vertical-glow-line.top-line {
          background: linear-gradient(180deg, transparent, rgba(197, 168, 128, 0.35));
        }
        .vertical-glow-line.bottom-line {
          background: linear-gradient(180deg, rgba(197, 168, 128, 0.35), transparent);
        }

        @keyframes pulseRune {
          0% { transform: scale(1.0); opacity: 0.85; }
          100% { transform: scale(1.08); opacity: 1; filter: blur(3px) drop-shadow(0 0 12px rgba(197,168,128,0.6)); }
        }

        /* Staggered Floating Cards column setup */
        .staggered-info-cards-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
          align-items: start;
        }

        @media (max-width: 768px) {
          .staggered-info-cards-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Stat Counter blocks details */
        .stats-box-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
          gap: 28px;
        }

        .luxury-stat-box:hover {
          border-color: rgba(212, 175, 55, 0.3) !important;
          background-color: rgba(212, 175, 55, 0.02) !important;
          transform: translateY(-8px) scale(1.03);
          box-shadow: 0 20px 45px rgba(0,0,0,0.4), 0 0 25px rgba(212,175,55,0.08) !important;
        }

        .stat-sheen-slide {
          position: absolute;
          top: 0;
          left: -100%;
          width: 50%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.03),
            rgba(212, 175, 55, 0.03),
            transparent
          );
          transform: skewX(-25deg);
          pointer-events: none;
          z-index: 1;
          transition: all 0.75s ease;
        }

        .luxury-stat-box:hover .stat-sheen-slide {
          left: 150%;
          transition: left 1.2s cubic-bezier(0.25, 1, 0.5, 1);
        }
      `}</style>
    </section>
  );
}
