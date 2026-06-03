"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SoundManager from "./SoundManager";
import { useAudio } from "@/context/AudioContext";

export default function Header() {
  const { isPlaying } = useAudio();
  const isPlayingRef = useRef(isPlaying);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // Monitor scroll for resizing floating capsule
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track active section via IntersectionObserver
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -50% 0px",
      threshold: [0, 0.1, 0.2],
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    const targets = navItems
      .map((item) => document.querySelector(item.target))
      .filter((el): el is Element => el !== null);

    targets.forEach((target) => observer.observe(target));

    const handleScrollTop = () => {
      if (window.scrollY < 200) {
        setActiveSection("");
      }
    };
    window.addEventListener("scroll", handleScrollTop);

    return () => {
      targets.forEach((target) => observer.unobserve(target));
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollTop);
    };
  }, []);

  // Gold dust canvas background animation (requestAnimationFrame)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 90);

    const particles: Array<{
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      isEmber?: boolean;
    }> = [];

    // Subtle drifting gold sparks
    const particleCount = typeof window !== "undefined" && window.innerWidth < 768 ? 10 : 25;
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.3 + 0.4,
        speedX: Math.random() * 0.1 - 0.05,
        speedY: Math.random() * -0.12 - 0.04,
        opacity: Math.random() * 0.45 + 0.15,
      });
    }

    let animationFrameId: number;
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Spawn tiny floating embers near the button on the right side
      if (isPlayingRef.current && Math.random() < 0.15 && particles.filter(p => p.isEmber).length < 12) {
        particles.push({
          x: width - 260 + Math.random() * 220, // close to the SoundManager widget
          y: height + 2,
          size: Math.random() * 1.4 + 0.6,
          speedX: Math.random() * 0.16 - 0.08,
          speedY: Math.random() * -0.18 - 0.06,
          opacity: Math.random() * 0.65 + 0.35,
          isEmber: true
        });
      }

      particles.forEach((p, index) => {
        p.y += p.speedY;
        p.x += p.speedX;

        // Reset or remove particles when off-screen
        if (p.y < -5) {
          if (p.isEmber) {
            particles.splice(index, 1);
            return;
          } else {
            p.y = height + 5;
            p.x = Math.random() * width;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        if (p.isEmber) {
          // Warm embers: Crimson Red or Ember Orange
          const colorString = Math.random() < 0.5 ? `rgba(229, 62, 62, ${p.opacity})` : `rgba(243, 156, 18, ${p.opacity})`;
          ctx.fillStyle = colorString;
          ctx.shadowBlur = 5;
          ctx.shadowColor = "#e53e3e";
        } else {
          ctx.fillStyle = `rgba(212, 175, 55, ${p.opacity})`;
          ctx.shadowBlur = 4;
          ctx.shadowColor = "#D4AF37";
        }

        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (canvas && canvas.parentElement) {
        width = canvas.width = canvas.parentElement.clientWidth;
        height = canvas.height = canvas.parentElement.clientHeight;
      }
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [isScrolled]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleDropdownEnter = (type: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(type);
  };

  const handleDropdownLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 220); // Smooth handoff delay
  };

  const navItems = [
    { label: "Westeros Map", target: "#westeros-map", hasDropdown: false, type: "" },
    { label: "Great Houses", target: "#great-houses", hasDropdown: true, type: "houses" },
    { label: "Characters", target: "#character-database", hasDropdown: true, type: "characters" },
    { label: "Relationships", target: "#relationship-network", hasDropdown: false, type: "" },
    { label: "Dragons", target: "#dragon-showcase", hasDropdown: true, type: "dragons" },
    { label: "Battles", target: "#iconic-battles", hasDropdown: true, type: "battles" },
    { label: "Timeline", target: "#timeline", hasDropdown: false, type: "" },
    { label: "Quotes", target: "#quote-board", hasDropdown: false, type: "" },
    { label: "Iron Throne", target: "#iron-throne", hasDropdown: false, type: "" },
  ];

  // Helper component for mobile toggle
  const Path = (props: any) => (
    <motion.path
      fill="transparent"
      strokeWidth="2"
      stroke="#D4AF37"
      strokeLinecap="round"
      {...props}
    />
  );

  return (
    <>
      <header
        onMouseMove={handleMouseMove}
        onMouseLeave={handleDropdownLeave}
        style={{
          position: "fixed",
          top: "20px",
          left: "2.5%",
          width: "95%",
          zIndex: 500,
          borderRadius: "24px",
          // Luxury floating watch-brand transition
          transition: "all 0.5s cubic-bezier(0.16, 1, 0.3, 1), border 0.4s ease, box-shadow 0.4s ease",
          height: isScrolled ? "80px" : "96px",
          // Frosted fantasy glass
          backgroundColor: isScrolled
            ? "rgba(10, 10, 10, 0.65)"
            : "rgba(10, 10, 10, 0.45)",
          backdropFilter: isScrolled ? "blur(28px)" : "blur(24px)",
          WebkitBackdropFilter: isScrolled ? "blur(28px)" : "blur(24px)",
          border: isPlaying
            ? "1.5px solid rgba(212, 175, 55, 0.45)"
            : "1px solid rgba(212, 175, 55, 0.16)",
          boxShadow: isPlaying
            ? "0 20px 80px rgba(0, 0, 0, 0.45), 0 0 30px rgba(212, 175, 55, 0.22), inset 0 0 10px rgba(255, 255, 255, 0.02)"
            : "0 20px 80px rgba(0, 0, 0, 0.45), inset 0 0 10px rgba(255, 255, 255, 0.02)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 40px",
          overflow: "visible", // dropdown absolute extends outside
        }}
      >
        {/* Advanced Spotlight Mouse Glow behind glass */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "24px",
            background: `radial-gradient(150px circle at ${mousePos.x}px ${mousePos.y}px, rgba(212, 175, 55, 0.12) 0%, transparent 100%)`,
            pointerEvents: "none",
            zIndex: 0,
            transition: "background 0.05s ease",
          }}
        />

        {/* gold dust canvas particles */}
        <canvas
          ref={canvasRef}
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "24px",
            pointerEvents: "none",
            mixBlendMode: "screen",
            zIndex: 0,
            opacity: 0.75,
          }}
        />

        {/* Subtle interior drifting fog */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "24px",
            overflow: "hidden",
            pointerEvents: "none",
            zIndex: 0,
            opacity: 0.08,
          }}
        >
          <div className="nav-fog" />
        </div>

        {/* Brand Area with shine sweep */}
        <div style={{ display: "flex", alignItems: "center", zIndex: 10 }}>
          <motion.div
            whileHover="hover"
            style={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              cursor: "pointer",
              paddingRight: "24px",
              overflow: "hidden",
            }}
          >
            {/* Logo shine sweeper element */}
            <motion.div
              variants={{
                hover: { x: ["-100%", "200%"] },
              }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "40%",
                height: "100%",
                background: "linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.42), transparent)",
                transform: "skewX(-28deg)",
                x: "-100%",
                pointerEvents: "none",
              }}
            />

            <a
              href="#"
              style={{
                fontFamily: "var(--font-cinzel-deco)",
                fontSize: "1.35rem",
                letterSpacing: "0.22em",
                fontWeight: 700,
                background: "linear-gradient(135deg, var(--color-gold-bright) 30%, #D4AF37 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                textShadow: "0 2px 10px rgba(0, 0, 0, 0.5)",
                display: "flex",
                alignItems: "center",
              }}
            >
              GAME OF THRONES
              {/* Pulsing golden dot */}
              <span className="logo-gold-dot" />
            </a>
            <span
              style={{
                fontFamily: "var(--font-cinzel)",
                fontSize: "0.58rem",
                letterSpacing: "0.48em",
                color: "rgba(255, 255, 255, 0.45)",
                marginTop: "2px",
              }}
            >
              ENCYCLOPEDIA UNIVERSE
            </span>
          </motion.div>

          {/* Luxury thin gold vertical divider */}
          <div
            style={{
              width: "1px",
              height: "36px",
              background: "linear-gradient(180deg, transparent, rgba(212,175,55,0.25) 50%, transparent)",
            }}
          />
        </div>

        {/* Large Desktop Nav List */}
        <ul
          style={{
            listStyle: "none",
            display: "flex",
            alignItems: "center",
            gap: "36px", // Highly spaced
            margin: 0,
            padding: 0,
            zIndex: 10,
          }}
          className="nav-list-container"
        >
          {navItems.map((item, idx) => {
            const isActive = activeSection === item.target.substring(1);
            return (
              <motion.li
                key={idx}
                style={{ position: "relative" }}
                onMouseEnter={() => item.hasDropdown && handleDropdownEnter(item.type)}
                whileHover="hover"
              >
                <motion.a
                  href={item.target}
                  style={{
                    fontFamily: "var(--font-cinzel)",
                    fontSize: "0.72rem",
                    letterSpacing: "0.14em",
                    color: isActive ? "#D4AF37" : "rgba(255, 255, 255, 0.72)",
                    textTransform: "uppercase",
                    padding: "10px 0",
                    display: "inline-block",
                    position: "relative",
                    transition: "color 0.3s cubic-bezier(0.25, 1, 0.5, 1)",
                  }}
                  whileHover={{ y: -3, scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 350, damping: 18 }}
                  className={`clickable header-nav-link-redesigned ${isActive ? "active-nav" : ""}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveDropdown(null);
                    const targetElement = document.querySelector(item.target);
                    if (targetElement) {
                      targetElement.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                >
                  {item.label}

                  {/* Underline grow center-outwards hover animation */}
                  {!isActive && (
                    <motion.span
                      style={{
                        position: "absolute",
                        bottom: "2px",
                        left: "50%",
                        height: "1px",
                        background: "linear-gradient(90deg, transparent, #D4AF37, transparent)",
                        boxShadow: "0 0 8px #D4AF37",
                      }}
                      variants={{
                        hover: { width: "100%", left: "0%" },
                      }}
                      initial={{ width: "0%", left: "50%" }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                    />
                  )}

                  {/* Active Indicator Underline Pill */}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicatorRedesigned"
                      style={{
                        position: "absolute",
                        bottom: "-2px",
                        left: 0,
                        right: 0,
                        height: "2px",
                        background: "linear-gradient(90deg, transparent, #D4AF37 20%, var(--color-gold-bright) 50%, #D4AF37 80%, transparent)",
                        boxShadow: "0 0 10px rgba(212, 175, 55, 0.6), 0 0 3px rgba(212, 175, 55, 0.3)",
                        borderRadius: "2px",
                        zIndex: 1,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 26,
                      }}
                    />
                  )}
                </motion.a>
              </motion.li>
            );
          })}
        </ul>

        {/* Right utility buttons: Sound Synth pill and burger menu */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px", zIndex: 10 }}>
          <SoundManager />

          {/* Premium clip-path mobile menu toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="clickable mobile-hamburger-btn"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "none", // responsive override in styles below
              alignItems: "center",
              justifyContent: "center",
              padding: "10px",
            }}
          >
            <svg width="23" height="23" viewBox="0 0 23 23">
              <Path
                variants={{
                  closed: { d: "M 2 4.5 L 20 4.5" },
                  open: { d: "M 3 18.5 L 18 3.5" },
                }}
                initial="closed"
                animate={isMobileMenuOpen ? "open" : "closed"}
                transition={{ duration: 0.35 }}
              />
              <Path
                d="M 2 11.5 L 20 11.5"
                variants={{
                  closed: { opacity: 1 },
                  open: { opacity: 0 },
                }}
                initial="closed"
                animate={isMobileMenuOpen ? "open" : "closed"}
                transition={{ duration: 0.25 }}
              />
              <Path
                variants={{
                  closed: { d: "M 2 18.5 L 20 18.5" },
                  open: { d: "M 3 3.5 L 18 18.5" },
                }}
                initial="closed"
                animate={isMobileMenuOpen ? "open" : "closed"}
                transition={{ duration: 0.35 }}
              />
            </svg>
          </button>
        </div>

        {/* Netflix-style Mega Menu Dropdowns */}
        <AnimatePresence>
          {activeDropdown && (
            <motion.div
              initial={{ opacity: 0, y: 15, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: 15, filter: "blur(8px)" }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => {
                if (timeoutRef.current) clearTimeout(timeoutRef.current);
              }}
              onMouseLeave={handleDropdownLeave}
              style={{
                position: "absolute",
                top: "100%",
                left: "0px",
                width: "100%",
                marginTop: "16px",
                backgroundColor: "rgba(10, 10, 10, 0.8)",
                backdropFilter: "blur(28px)",
                WebkitBackdropFilter: "blur(28px)",
                border: "1px solid rgba(212, 175, 55, 0.2)",
                borderRadius: "20px",
                boxShadow: "0 30px 80px rgba(0,0,0,0.65), inset 0 0 20px rgba(0, 0, 0, 0.5)",
                padding: "32px",
                zIndex: 499,
                display: "grid",
                gridTemplateColumns: "1.4fr 2.5fr",
                gap: "36px",
                textAlign: "left",
                pointerEvents: "auto",
              }}
            >
              {/* Visual Spotlight behind dropdown */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "20px",
                  background: "radial-gradient(circle at 30% 20%, rgba(212, 175, 55, 0.05) 0%, transparent 60%)",
                  pointerEvents: "none",
                  zIndex: 0,
                }}
              />

              {/* Mega Menu left-column: Netflix Visual Card */}
              {activeDropdown === "houses" && (
                <div style={{ position: "relative", zIndex: 10 }}>
                  <div style={{ borderRadius: "10px", overflow: "hidden", border: "1px solid rgba(212,175,55,0.15)", marginBottom: "16px", aspectRatio: "16/9", position: "relative" }}>
                    <img src="/stark_banner.png" alt="Great Houses" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(10,10,10,0.9), transparent)" }} />
                  </div>
                  <h4 style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37", fontSize: "1.1rem", marginBottom: "8px" }}>Great Houses of Westeros</h4>
                  <p style={{ fontFamily: "var(--font-inter)", color: "rgba(255,255,255,0.55)", fontSize: "0.85rem", lineHeight: "1.6" }}>
                    The ancient lineages fight for total dominion. Analyze historical lineages, house sigils, and ancestral seats.
                  </p>
                </div>
              )}

              {activeDropdown === "characters" && (
                <div style={{ position: "relative", zIndex: 10 }}>
                  <div style={{ borderRadius: "10px", overflow: "hidden", border: "1px solid rgba(212,175,55,0.15)", marginBottom: "16px", aspectRatio: "16/9", position: "relative" }}>
                    <img src="/jon_snow.png" alt="Characters Database" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(10,10,10,0.9), transparent)" }} />
                  </div>
                  <h4 style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37", fontSize: "1.1rem", marginBottom: "8px" }}>Westeros Character Database</h4>
                  <p style={{ fontFamily: "var(--font-inter)", color: "rgba(255,255,255,0.55)", fontSize: "0.85rem", lineHeight: "1.6" }}>
                    Meet the kings, lords, knights, and spymasters orchestrating the Great Game inside our interactive grid.
                  </p>
                </div>
              )}

              {activeDropdown === "dragons" && (
                <div style={{ position: "relative", zIndex: 10 }}>
                  <div style={{ borderRadius: "10px", overflow: "hidden", border: "1px solid rgba(212,175,55,0.15)", marginBottom: "16px", aspectRatio: "16/9", position: "relative" }}>
                    <img src="/dragon_fire.png" alt="Targaryen Dragons" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(10,10,10,0.9), transparent)" }} />
                  </div>
                  <h4 style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37", fontSize: "1.1rem", marginBottom: "8px" }}>Targaryen Dragons Showcase</h4>
                  <p style={{ fontFamily: "var(--font-inter)", color: "rgba(255,255,255,0.55)", fontSize: "0.85rem", lineHeight: "1.6" }}>
                    Unleash the supreme weapons of fire and blood. Explore Drogon, Rhaegal, and Viserion's lore and 3D details.
                  </p>
                </div>
              )}

              {activeDropdown === "battles" && (
                <div style={{ position: "relative", zIndex: 10 }}>
                  <div style={{ borderRadius: "10px", overflow: "hidden", border: "1px solid rgba(212,175,55,0.15)", marginBottom: "16px", aspectRatio: "16/9", position: "relative" }}>
                    <img src="/battle_bastards.png" alt="Iconic Battles" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(10,10,10,0.9), transparent)" }} />
                  </div>
                  <h4 style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37", fontSize: "1.1rem", marginBottom: "8px" }}>Westeros Military Crusades</h4>
                  <p style={{ fontFamily: "var(--font-inter)", color: "rgba(255,255,255,0.55)", fontSize: "0.85rem", lineHeight: "1.6" }}>
                    Relive the tactical strategies and high-stakes clashing forces of Westeros' bloodiest sieges and military crusades.
                  </p>
                </div>
              )}

              {/* Mega Menu right-column: Netflix Quick Navigation grids */}
              <div style={{ zIndex: 10, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <span style={{ fontFamily: "var(--font-cinzel)", fontSize: "0.72rem", letterSpacing: "0.2em", color: "rgba(255,255,255,0.4)", display: "block", marginBottom: "16px", textTransform: "uppercase" }}>Quick Navigation Modules</span>
                  
                  {activeDropdown === "houses" && (
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                      {[
                        { name: "House Stark", id: "great-houses" },
                        { name: "House Lannister", id: "great-houses" },
                        { name: "House Targaryen", id: "great-houses" },
                        { name: "House Baratheon", id: "great-houses" },
                        { name: "House Greyjoy", id: "great-houses" },
                        { name: "House Tyrell", id: "great-houses" }
                      ].map((house, linkIdx) => (
                        <a
                          key={linkIdx}
                          href={`#${house.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            setActiveDropdown(null);
                            const el = document.getElementById(house.id);
                            if (el) el.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="mega-menu-link"
                          style={{
                            fontFamily: "var(--font-cinzel)",
                            fontSize: "0.82rem",
                            color: "rgba(255,255,255,0.8)",
                            padding: "10px 14px",
                            borderRadius: "6px",
                            border: "1px solid rgba(255, 255, 255, 0.04)",
                            backgroundColor: "rgba(255, 255, 255, 0.02)",
                            display: "block",
                            transition: "all 0.3s ease"
                          }}
                        >
                          {house.name}
                        </a>
                      ))}
                    </div>
                  )}

                  {activeDropdown === "characters" && (
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                      {[
                        { name: "Jon Snow Profile", id: "character-database" },
                        { name: "Daenerys Targaryen", id: "character-database" },
                        { name: "Tyrion Lannister", id: "character-database" },
                        { name: "Arya Stark Profile", id: "character-database" },
                        { name: "Cersei Lannister", id: "character-database" },
                        { name: "Sansa Stark Profile", id: "character-database" }
                      ].map((char, linkIdx) => (
                        <a
                          key={linkIdx}
                          href={`#${char.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            setActiveDropdown(null);
                            const el = document.getElementById(char.id);
                            if (el) el.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="mega-menu-link"
                          style={{
                            fontFamily: "var(--font-cinzel)",
                            fontSize: "0.82rem",
                            color: "rgba(255,255,255,0.8)",
                            padding: "10px 14px",
                            borderRadius: "6px",
                            border: "1px solid rgba(255, 255, 255, 0.04)",
                            backgroundColor: "rgba(255, 255, 255, 0.02)",
                            display: "block",
                            transition: "all 0.3s ease"
                          }}
                        >
                          {char.name}
                        </a>
                      ))}
                    </div>
                  )}

                  {activeDropdown === "dragons" && (
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                      {[
                        { name: "Drogon 3D Detail", id: "dragon-showcase" },
                        { name: "Rhaegal 3D Detail", id: "dragon-showcase" },
                        { name: "Viserion 3D Detail", id: "dragon-showcase" },
                        { name: "Dragon Scale Science", id: "dragon-showcase" },
                        { name: "Targaryen Legacy Book", id: "dragon-showcase" },
                        { name: "Ancient Valyrian Lore", id: "dragon-showcase" }
                      ].map((drg, linkIdx) => (
                        <a
                          key={linkIdx}
                          href={`#${drg.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            setActiveDropdown(null);
                            const el = document.getElementById(drg.id);
                            if (el) el.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="mega-menu-link"
                          style={{
                            fontFamily: "var(--font-cinzel)",
                            fontSize: "0.82rem",
                            color: "rgba(255,255,255,0.8)",
                            padding: "10px 14px",
                            borderRadius: "6px",
                            border: "1px solid rgba(255, 255, 255, 0.04)",
                            backgroundColor: "rgba(255, 255, 255, 0.02)",
                            display: "block",
                            transition: "all 0.3s ease"
                          }}
                        >
                          {drg.name}
                        </a>
                      ))}
                    </div>
                  )}

                  {activeDropdown === "battles" && (
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                      {[
                        { name: "Battle of Bastards", id: "iconic-battles" },
                        { name: "Battle of Blackwater", id: "iconic-battles" },
                        { name: "Siege of Hardhome", id: "iconic-battles" },
                        { name: "Loot Train Attack", id: "iconic-battles" },
                        { name: "Battle of Whispering Wood", id: "iconic-battles" },
                        { name: "Fall of King's Landing", id: "iconic-battles" }
                      ].map((btl, linkIdx) => (
                        <a
                          key={linkIdx}
                          href={`#${btl.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            setActiveDropdown(null);
                            const el = document.getElementById(btl.id);
                            if (el) el.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="mega-menu-link"
                          style={{
                            fontFamily: "var(--font-cinzel)",
                            fontSize: "0.82rem",
                            color: "rgba(255,255,255,0.8)",
                            padding: "10px 14px",
                            borderRadius: "6px",
                            border: "1px solid rgba(255, 255, 255, 0.04)",
                            backgroundColor: "rgba(255, 255, 255, 0.02)",
                            display: "block",
                            transition: "all 0.3s ease"
                          }}
                        >
                          {btl.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                <div style={{ marginTop: "16px", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.38)", fontFamily: "var(--font-inter)" }}>Interactive AAA Westerosi Archive</span>
                  <span style={{ fontSize: "0.75rem", color: "#D4AF37", fontFamily: "var(--font-cinzel)", cursor: "pointer", textDecoration: "underline" }} onClick={() => setActiveDropdown(null)}>Close Panel</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Dynamic clip-path Mobile Menu fullscreen reveal overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ clipPath: "circle(0px at calc(100% - 60px) 50px)", opacity: 0 }}
            animate={{ clipPath: "circle(150% at calc(100% - 60px) 50px)", opacity: 1 }}
            exit={{ clipPath: "circle(0px at calc(100% - 60px) 50px)", opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            style={{
              position: "fixed",
              inset: 0,
              backgroundColor: "rgba(8, 8, 8, 0.96)",
              backdropFilter: "blur(30px)",
              WebkitBackdropFilter: "blur(30px)",
              zIndex: 498,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "40px",
            }}
          >
            {/* Drifting Gold Dust Canvas inside Mobile Fullscreen Menu */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "radial-gradient(circle at center, rgba(212, 175, 55, 0.08) 0%, transparent 70%)",
                pointerEvents: "none",
                zIndex: 0,
              }}
            />

            {/* Staggered mobile nav list items */}
            <motion.ul
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.08, delayChildren: 0.2 },
                },
              }}
              initial="hidden"
              animate="visible"
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: "24px",
                textAlign: "center",
                zIndex: 10,
              }}
            >
              {navItems.map((item, idx) => (
                <motion.li
                  key={idx}
                  variants={{
                    hidden: { opacity: 0, y: 30, filter: "blur(4px)" },
                    visible: { opacity: 1, y: 0, filter: "blur(0px)" },
                  }}
                  transition={{ type: "spring", stiffness: 100, damping: 15 }}
                >
                  <a
                    href={item.target}
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      const targetEl = document.querySelector(item.target);
                      if (targetEl) {
                        targetEl.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    style={{
                      fontFamily: "var(--font-cinzel)",
                      fontSize: "1.45rem",
                      letterSpacing: "0.15em",
                      color: activeSection === item.target.substring(1) ? "#D4AF37" : "rgba(255,255,255,0.85)",
                      textTransform: "uppercase",
                      textShadow: activeSection === item.target.substring(1) ? "0 0 10px rgba(212,175,55,0.35)" : "none",
                    }}
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        /* Logo golden dot pulsing effect */
        .logo-gold-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background-color: #D4AF37;
          display: inline-block;
          margin-left: 5px;
          margin-bottom: 3px;
          box-shadow: 0 0 8px #D4AF37;
          animation: logoDotPulse 1.8s infinite alternate ease-in-out;
        }
        @keyframes logoDotPulse {
          0% { transform: scale(0.8); opacity: 0.5; box-shadow: 0 0 4px #D4AF37; }
          100% { transform: scale(1.3); opacity: 1; box-shadow: 0 0 12px #D4AF37; }
        }

        /* Ambient background fog */
        .nav-fog {
          width: 200%;
          height: 100%;
          background: url("data:image/svg+xml,%3Csvg viewBox='0 0 1000 300' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='fog'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.012' numOctaves='3'/%3E%3CfeColorMatrix type='matrix' values='1 0 0 0 1 0 1 0 0 1 0 0 1 0 1 0 0 0 0.25 0'/%3E%3C/filter%3E%3Crect width='1000' height='300' filter='url(%23fog)'/%3E%3C/svg%3E");
          background-repeat: repeat-x;
          background-size: 50% 100%;
          animation: navFogPan 60s linear infinite;
        }
        @keyframes navFogPan {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }

        /* Mega menu links hover styles */
        .mega-menu-link:hover {
          color: #D4AF37 !important;
          border-color: rgba(212, 175, 55, 0.3) !important;
          background-color: rgba(212, 175, 55, 0.05) !important;
          box-shadow: 0 0 12px rgba(212, 175, 55, 0.15) !important;
          transform: translateY(-2px);
        }

        /* Responsive Layouts Override */
        @media (max-width: 1200px) {
          header {
            padding: 0 24px !important;
          }
          .nav-list-container {
            gap: 20px !important;
          }
          .header-nav-link-redesigned {
            font-size: 0.65rem !important;
            letter-spacing: 0.1em !important;
          }
        }

        @media (max-width: 1100px) {
          .nav-list-container {
            display: none !important;
          }
          .mobile-hamburger-btn {
            display: flex !important;
          }
        }
      `}</style>
    </>
  );
}
