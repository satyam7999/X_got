"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Compass, Shield, Map, Landmark, Plus, Minus, RotateCcw, Volume2, ShieldAlert, Award, Users, Swords } from "lucide-react";
import { useAudio } from "@/context/AudioContext";
import { CornerOrnament } from "./CornerOrnament";

// Types for Premium Map Location Info
interface LocationInfo {
  name: string;
  allegiance: string;
  ruler: string;
  region: string;
  description: string;
  landmarks: string[];
  x: number; // percentage coordinate X (0-100)
  y: number; // percentage coordinate Y (0-100)
  population: string;
  strategicImportance: string;
  sigilText: string;
  artwork: string;
  historicalEvents: string[];
  keyCharacters: string[];
}

export default function InteractiveMap() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isPlaying } = useAudio();

  // Selected Location & Camera Navigation States
  const [selectedLoc, setSelectedLoc] = useState<LocationInfo | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [hoveredLoc, setHoveredLoc] = useState<LocationInfo | null>(null);
  const [hoveredRoute, setHoveredRoute] = useState<string | null>(null);

  // Mouse Coordinate tracking for smooth Parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 45, damping: 15 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 45, damping: 15 });

  // Parallax Shifts for Layers
  const parallaxSeaX = useTransform(smoothMouseX, (val) => val * -0.01 + "px");
  const parallaxSeaY = useTransform(smoothMouseY, (val) => val * -0.01 + "px");

  const parallaxTerrainX = useTransform(smoothMouseX, (val) => val * 0.015 + "px");
  const parallaxTerrainY = useTransform(smoothMouseY, (val) => val * 0.015 + "px");

  const parallaxMarkersX = useTransform(smoothMouseX, (val) => val * 0.025 + "px");
  const parallaxMarkersY = useTransform(smoothMouseY, (val) => val * 0.025 + "px");

  const parallaxFogX = useTransform(smoothMouseX, (val) => val * 0.04 + "px");
  const parallaxFogY = useTransform(smoothMouseY, (val) => val * 0.04 + "px");

  // Drag and hover state trackers
  const [isHovered, setIsHovered] = useState(false);
  const [dragonActive, setDragonActive] = useState(false);
  const [dragonPos, setDragonPos] = useState({ x: -200, y: 300 });

  const locations: LocationInfo[] = [
    {
      name: "The Wall",
      allegiance: "Night's Watch",
      ruler: "Lord Commander",
      region: "The Far North",
      description:
        "A colossal barrier of solid ice, gravel, and ancient magical runes, stretching 300 miles across the northern border of the Seven Kingdoms. Built over 8,000 years ago by Brandon the Builder to defend the realms of men from the terrors of the Long Night.",
      landmarks: ["Castle Black", "Shadow Tower", "Eastwatch-by-the-Sea"],
      x: 52,
      y: 11,
      population: "800 Crows",
      strategicImportance: "Critical (Realm Shield)",
      sigilText: "The Sword in the Darkness",
      artwork: "/battle_bastards.png",
      historicalEvents: [
        "The Long Night (First Battle)",
        "Assault on Castle Black by Wildlings",
        "Breaching of the Wall by the Night King",
      ],
      keyCharacters: ["Jon Snow", "Benjen Stark", "Samwell Tarly"],
    },
    {
      name: "Winterfell",
      allegiance: "House Stark",
      ruler: "Sansa Stark / Jon Snow",
      region: "The North",
      description:
        "The ancient ancestral seat of House Stark, the Lords of Winterfell and Kings in the North. It is a massive, sprawling stone fortress built over hot thermal springs that keep the castle warm during the lethal winters.",
      landmarks: ["The Great Keep", "The Godswood (Heart Tree)", "The Crypts of Winterfell"],
      x: 47.5,
      y: 28,
      population: "15,000 Northerners",
      strategicImportance: "High (Northern Capital)",
      sigilText: "Winter is Coming",
      artwork: "/stark_banner.png",
      historicalEvents: [
        "Sack of Winterfell by Theon Greyjoy",
        "Bolton Usurpation and Cruelty",
        "Battle of the Bastards (Stark Restoration)",
      ],
      keyCharacters: ["Ned Stark", "Sansa Stark", "Robb Stark", "Arya Stark", "Bran Stark"],
    },
    {
      name: "Iron Islands",
      allegiance: "House Greyjoy",
      ruler: "Yara Greyjoy",
      region: "Iron Islands",
      description:
        "A cluster of harsh, windswept rocky islands located in the Sunset Sea. Inhabited by the fierce Ironborn, a maritime raiding culture devoted to the ancient Drowned God and naval supremacy.",
      landmarks: ["Castle of Pyke", "The Seastone Chair", "Old Wyk Rocks"],
      x: 31,
      y: 49.5,
      population: "25,000 Ironborn",
      strategicImportance: "Moderate (Naval Threat)",
      sigilText: "We Do Not Sow",
      artwork: "/stark_banner.png", // Shared artwork fallback
      historicalEvents: [
        "Greyjoy's Rebellion against the Iron Throne",
        "Kingsmoot at Old Wyk",
        "Ironborn Naval Clashes under Euron Greyjoy",
      ],
      keyCharacters: ["Balon Greyjoy", "Theon Greyjoy", "Yara Greyjoy", "Euron Greyjoy"],
    },
    {
      name: "The Eyrie",
      allegiance: "House Arryn",
      ruler: "Robin Arryn",
      region: "The Vale of Arryn",
      description:
        "An impregnable mountain fortress perched high atop the Giant's Lance Peak. Famous for its altitude, the chilling Moon Door, and the Sky Cells, it is considered completely untouchable by military siege.",
      landmarks: ["Giant's Lance Peak", "The Moon Door", "The Sky Cells"],
      x: 62.5,
      y: 48,
      population: "2,000 Garrison",
      strategicImportance: "High (Mountain Bastion)",
      sigilText: "As High as Honor",
      artwork: "/stark_banner.png",
      historicalEvents: [
        "Imprisonment of Tyrion Lannister",
        "Seduction and Murder of Lysa Arryn",
        "Vale Armies Marching to Save Winterfell",
      ],
      keyCharacters: ["Lysa Arryn", "Robin Arryn", "Catelyn Stark", "Petyr Baelish"],
    },
    {
      name: "King's Landing",
      allegiance: "House Lannister",
      ruler: "Cersei Lannister",
      region: "The Crownlands",
      description:
        "The bustling royal capital of the Seven Kingdoms, located on the east coast of Westeros. It is the seat of royal authority, housing the massive Red Keep, the Great Sept of Baelor, and the Iron Throne itself.",
      landmarks: ["The Red Keep", "The Iron Throne Room", "The Sept of Baelor"],
      x: 55,
      y: 67,
      population: "500,000 Citizens",
      strategicImportance: "Critical (Capital / Throne)",
      sigilText: "Hear Me Roar / A Lannister Always Pays His Debts",
      artwork: "/jon_snow.png",
      historicalEvents: [
        "Sack of King's Landing during Robert's Rebellion",
        "Battle of the Blackwater (Wildfire Assault)",
        "Destruction of the Sept of Baelor by Wildfire",
      ],
      keyCharacters: ["Tywin Lannister", "Cersei Lannister", "Tyrion Lannister", "Jaime Lannister"],
    },
    {
      name: "Dragonstone",
      allegiance: "House Targaryen",
      ruler: "Daenerys Targaryen",
      region: "Blackwater Bay",
      description:
        "A volcanic island fortress located at the mouth of Blackwater Bay. Originally built by the Valyrian Freehold, it features unique architecture carved in the likeness of ancient stone dragons.",
      landmarks: ["The Painted Table", "Dragonstone Mines", "Stone Dragon Pillars"],
      x: 69.5,
      y: 61.5,
      population: "5,000 Soldiers",
      strategicImportance: "Critical (Bridgehead)",
      sigilText: "Fire and Blood",
      artwork: "/dragon_fire.png",
      historicalEvents: [
        "Daenerys Targaryen's Birth during a Great Storm",
        "Stannis Baratheon's Melisandre Shadow Magic",
        "Daenerys' Landing and Dragon Strategy Chamber",
      ],
      keyCharacters: ["Aegon the Conqueror", "Stannis Baratheon", "Daenerys Targaryen", "Melisandre"],
    },
    {
      name: "Highgarden",
      allegiance: "House Tyrell",
      ruler: "Olenna Tyrell",
      region: "The Reach",
      description:
        "The breathtaking ancestral seat of House Tyrell. Situated along the Mander River, it is surrounded by golden fields, rose mazes, and orchards, making it the most beautiful seat in the realm.",
      landmarks: ["The Briar Labyrinth", "Singer's Court", "Golden Rose Pavilion"],
      x: 37,
      y: 76.5,
      population: "30,000 Reachmen",
      strategicImportance: "High (Breadbasket of Westeros)",
      sigilText: "Growing Strong",
      artwork: "/stark_banner.png",
      historicalEvents: [
        "Sack of Highgarden by Lannister Armies",
        "Assassination of Joffrey Baratheon (Planned here)",
        "Extinction of House Tyrell Lineage",
      ],
      keyCharacters: ["Margaery Tyrell", "Loras Tyrell", "Olenna Tyrell", "Mace Tyrell"],
    },
    {
      name: "Dorne",
      allegiance: "House Martell",
      ruler: "Prince of Dorne",
      region: "Dorne",
      description:
        "A vast desert peninsula making up the southernmost region of Westeros. Known for its independent culture, spicy cuisine, and unique martial heritage, Dorne successfully resisted Targaryen conquest.",
      landmarks: ["Sunspear Castle", "The Water Gardens", "The Red Mountains Pass"],
      x: 52.5,
      y: 89.5,
      population: "40,000 Dornishmen",
      strategicImportance: "Moderate (Southern Defenses)",
      sigilText: "Unbowed, Unbent, Unbroken",
      artwork: "/stark_banner.png",
      historicalEvents: [
        "Aegon's Conquest Failure in Dornish Deserts",
        "Marriage Pact unifying Dorne with Seven Kingdoms",
        "Assassination of Prince Doran by Sand Snakes",
      ],
      keyCharacters: ["Oberyn Martell", "Doran Martell", "Ellaria Sand", "Sand Snakes"],
    },
  ];

  // Mouse move handler for Parallax Coordinates
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const { clientX, clientY } = e;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (clientX - rect.left) - rect.width / 2;
    const y = (clientY - rect.top) - rect.height / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Zoom Actions
  const zoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.3, 3));
  const zoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.3, 1));
  const resetCamera = () => {
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
    setSelectedLoc(null);
  };

  const handleLocationClick = (loc: LocationInfo) => {
    setSelectedLoc(loc);
    // Smooth zoom in centered on the marker coordinate
    setZoomLevel(1.85);
    // Convert 0-100 coordinates to px translation (center-oriented offset)
    const targetX = (50 - loc.x) * 6; // multiplier based on map layout dimensions
    const targetY = (50 - loc.y) * 8;
    setPanOffset({ x: targetX, y: targetY });
  };

  // Canvas weather simulation loop based on active/hovered region
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let w = (canvas.width = canvas.parentElement?.offsetWidth || 1200);
    let h = (canvas.height = canvas.parentElement?.offsetHeight || 1000);

    let particles: Array<{
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      opacity: number;
      color: string;
    }> = [];

    const handleResize = () => {
      if (!canvas) return;
      w = canvas.width = canvas.parentElement?.offsetWidth || 1200;
      h = canvas.height = canvas.parentElement?.offsetHeight || 1000;
    };
    window.addEventListener("resize", handleResize);

    const getActiveWeather = () => {
      const active = selectedLoc || hoveredLoc;
      if (!active) return "ambient";
      if (active.name === "The Wall" || active.name === "Winterfell") return "snow";
      if (active.name === "King's Landing" || active.name === "Highgarden" || active.name === "The Eyrie") return "sun";
      if (active.name === "Dragonstone") return "fire";
      if (active.name === "Dorne") return "sand";
      return "ambient";
    };

    const run = () => {
      ctx.clearRect(0, 0, w, h);
      const weather = getActiveWeather();

      // Ambient system: micro gold dust drifting slowly
      if (weather === "ambient") {
        if (particles.length > 30) particles.pop();
        if (particles.length < 25 && Math.random() < 0.05) {
          particles.push({
            x: Math.random() * w,
            y: h + 10,
            size: Math.random() * 1.5 + 0.6,
            speedY: -(Math.random() * 0.4 + 0.15),
            speedX: Math.random() * 0.2 - 0.1,
            opacity: Math.random() * 0.35 + 0.1,
            color: "#c5a880",
          });
        }
      }

      // Northern snow weather system
      if (weather === "snow") {
        if (particles.length < 80 && Math.random() < 0.35) {
          particles.push({
            x: Math.random() * w,
            y: -10,
            size: Math.random() * 2.8 + 1.2,
            speedY: Math.random() * 1.2 + 0.8,
            speedX: Math.random() * 0.5 - 0.2,
            opacity: Math.random() * 0.6 + 0.2,
            color: "#ffffff",
          });
        }
      }

      // Volcano firefly weather system
      if (weather === "fire") {
        if (particles.length < 50 && Math.random() < 0.2) {
          particles.push({
            x: Math.random() * w,
            y: h + 10,
            size: Math.random() * 2.4 + 0.8,
            speedY: -(Math.random() * 1.5 + 0.6),
            speedX: Math.random() * 0.8 - 0.4,
            opacity: Math.random() * 0.7 + 0.2,
            color: Math.random() < 0.65 ? "#e53e3e" : "#D4AF37",
          });
        }
      }

      // Desert sand storm weather system
      if (weather === "sand") {
        if (particles.length < 60 && Math.random() < 0.3) {
          particles.push({
            x: -10,
            y: Math.random() * h,
            size: Math.random() * 1.8 + 0.5,
            speedY: Math.random() * 0.4 - 0.2,
            speedX: Math.random() * 2.2 + 1.2,
            opacity: Math.random() * 0.5 + 0.15,
            color: "#c5a880",
          });
        }
      }

      // Warm sun rays overlays
      if (weather === "sun") {
        ctx.save();
        ctx.beginPath();
        const gradient = ctx.createRadialGradient(w / 2, 0, 50, w / 2, 0, w * 0.65);
        gradient.addColorStop(0, "rgba(212, 175, 55, 0.04)");
        gradient.addColorStop(0.5, "rgba(212, 175, 55, 0.01)");
        gradient.addColorStop(1, "transparent");
        ctx.fillStyle = gradient;
        ctx.arc(w / 2, 0, w * 0.7, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (particles.length < 25 && Math.random() < 0.05) {
          particles.push({
            x: Math.random() * w,
            y: h + 10,
            size: Math.random() * 1.5 + 0.6,
            speedY: -(Math.random() * 0.5 + 0.2),
            speedX: Math.random() * 0.3 - 0.15,
            opacity: Math.random() * 0.3 + 0.1,
            color: "#FFF",
          });
        }
      }

      // Render and update existing particles
      particles.forEach((p, idx) => {
        p.x += p.speedX;
        p.y += p.speedY;

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
        ctx.restore();

        // Recycle if off-screen
        const isOff =
          p.y < -20 ||
          p.y > h + 20 ||
          p.x < -20 ||
          p.x > w + 20;

        if (isOff) {
          particles.splice(idx, 1);
        }
      });

      animId = requestAnimationFrame(run);
    };

    run();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animId);
    };
  }, [selectedLoc, hoveredLoc]);

  // Rare Ambient Dragon Silhouette fly across trigger
  useEffect(() => {
    const triggerFlight = () => {
      setDragonActive(true);
      setDragonPos({ x: -200, y: Math.random() * 400 + 200 });

      // Clean up after sweep is done
      setTimeout(() => {
        setDragonActive(false);
      }, 15000);
    };

    // Trigger flight every 45-60s
    const interval = setInterval(() => {
      if (Math.random() < 0.45) triggerFlight();
    }, 45000);

    return () => clearInterval(interval);
  }, []);

  // Update dragon position on requestAnimationFrame
  useEffect(() => {
    if (!dragonActive) return;

    let frameId: number;
    const animateDragon = () => {
      setDragonPos((prev) => ({
        x: prev.x + 4.8,
        y: prev.y - 0.5,
      }));
      frameId = requestAnimationFrame(animateDragon);
    };

    animateDragon();

    return () => cancelAnimationFrame(frameId);
  }, [dragonActive]);

  return (
    <section
      id="westeros-map"
      style={{
        padding: "160px 4% 120px 4%",
        backgroundColor: "var(--bg-obsidian)",
        borderBottom: "1px solid rgba(197, 168, 128, 0.15)",
        position: "relative",
        zIndex: 5,
        overflow: "hidden",
      }}
    >
      {/* Dynamic volumetric landscape behind map */}
      <div className="map-landscape-backdrop" />

      <div style={{ maxWidth: "1600px", margin: "0 auto", position: "relative", zIndex: 2 }}>
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "80px" }}>
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{
              fontFamily: "var(--font-cinzel)",
              fontSize: "0.85rem",
              letterSpacing: "0.4em",
              color: "var(--color-bronze)",
              textTransform: "uppercase",
              display: "block",
              marginBottom: "12px",
            }}
          >
            Tactical Cartography
          </motion.span>

          {/* Luxury gold title */}
          <div style={{ position: "relative", display: "inline-block" }}>
            <motion.h2
              initial={{ opacity: 0, filter: "blur(14px)", y: 15 }}
              whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="map-main-title"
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
                filter: "drop-shadow(0 5px 12px rgba(0,0,0,0.95))",
              }}
            >
              INTERACTIVE WESTEROS MAP
            </motion.h2>
          </div>

          {/* Tagline Separators */}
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
              ✦ EXPLORE THE SEVEN KINGDOMS ✦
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

        {/* Master Cartography Chamber Container (Royal Engraved Frame) */}
        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={handleMouseLeave}
          className="royal-map-chamber"
          style={{
            position: "relative",
            width: "100%",
            height: "1100px",
            borderRadius: "24px",
            border: "1px solid rgba(212, 175, 55, 0.15)",
            boxShadow: "0 40px 90px rgba(0,0,0,0.85), inset 0 0 40px rgba(0,0,0,0.9)",
            overflow: "hidden",
            backgroundColor: "#0d0c0b",
          }}
        >
          {/* Neon Border Tracing SVG around royal map container */}
          <svg
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              pointerEvents: "none",
              zIndex: 10,
              borderRadius: "24px",
            }}
          >
            <defs>
              <linearGradient id="mapTracing" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="transparent" />
                <stop offset="25%" stopColor="var(--color-gold-bright)" />
                <stop offset="50%" stopColor="white" />
                <stop offset="75%" stopColor="var(--color-gold)" />
                <stop offset="100%" stopColor="transparent" />
              </linearGradient>
            </defs>
            <motion.rect
              x="2"
              y="2"
              width="calc(100% - 4px)"
              height="calc(100% - 4px)"
              rx="24"
              stroke="url(#mapTracing)"
              strokeWidth="2.5"
              fill="none"
              strokeDasharray="350 1200"
              animate={{
                strokeDashoffset: isHovered ? [0, -1550] : 0,
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                opacity: isHovered ? 0.75 : 0,
                transition: "opacity 0.6s ease",
              }}
            />
          </svg>

          {/* Intricate Engraved Wooden Corners */}
          <div className="royal-corner royal-tl" />
          <div className="royal-corner royal-tr" />
          <div className="royal-corner royal-bl" />
          <div className="royal-corner royal-br" />

          {/* Runic markings on vertical margins */}
          <div className="rune-side-bar left-runes">ᚠ ᚢ ᚦ ᚨ ᚲ ᚷ ᚹ ᚺ ᚾ ᛁ ᛃ ᛇ ᛈ ᛉ ᛊ ᛏ ᛒ ᛖ ᛗ ᛚ</div>
          <div className="rune-side-bar right-runes">ᛚ ᛗ ᛖ ᛒ ᛏ ᛊ ᛉ ᛈ ᛇ ᛃ ᛁ ᚾ ᚺ ᚹ ᚷ ᚲ ᚨ ᚦ ᚢ ᚠ</div>

          {/* Dynamic Weather Particles Canvas Layer */}
          <canvas
            ref={canvasRef}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              pointerEvents: "none",
              zIndex: 8,
            }}
          />

          {/* CAMERA VIEWPORT CONTAINER (Scroll + Zoom spring transitions) */}
          <motion.div
            animate={{
              scale: zoomLevel,
              x: panOffset.x,
              y: panOffset.y,
            }}
            transition={{ type: "spring", stiffness: 45, damping: 14 }}
            style={{
              width: "100%",
              height: "100%",
              position: "relative",
              cursor: "grab",
              zIndex: 3,
            }}
          >
            {/* LAYER 1: Deep Sea Grid (Mouse Parallax) */}
            <motion.div
              style={{
                position: "absolute",
                inset: "-40px",
                x: parallaxSeaX,
                y: parallaxSeaY,
                backgroundImage: `
                  radial-gradient(circle, rgba(197, 168, 128, 0.02) 2px, transparent 2px),
                  linear-gradient(rgba(197,168,128,0.015) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(197,168,128,0.015) 1px, transparent 1px)
                `,
                backgroundSize: "60px 60px, 120px 120px, 120px 120px",
                zIndex: 1,
              }}
            >
              {/* Massive ancient coordinate rings in sea */}
              <svg viewBox="0 0 1200 1000" style={{ position: "absolute", width: "100%", height: "100%", opacity: 0.15 }}>
                <circle cx="600" cy="500" r="300" stroke="var(--color-bronze)" strokeWidth="0.8" fill="none" strokeDasharray="5 3" />
                <circle cx="600" cy="500" r="180" stroke="var(--color-bronze)" strokeWidth="0.5" fill="none" />
                <line x1="600" y1="150" x2="600" y2="850" stroke="var(--color-bronze)" strokeWidth="0.5" strokeDasharray="3 3" />
                <line x1="250" y1="500" x2="950" y2="500" stroke="var(--color-bronze)" strokeWidth="0.5" strokeDasharray="3 3" />
              </svg>
            </motion.div>

            {/* LAYER 2: Terrain Landmass & Contours (Parallax) */}
            <motion.div
              style={{
                position: "absolute",
                width: "100%",
                height: "100%",
                x: parallaxTerrainX,
                y: parallaxTerrainY,
                zIndex: 2,
                pointerEvents: "none",
              }}
            >
              <svg viewBox="0 0 100 100" style={{ width: "100%", height: "100%", overflow: "visible" }}>
                {/* Coastal highlights */}
                <path
                  d="M 50,4 C 55,2 62,0 59,15 C 57,20 50,23 46,28 C 42,33 37,36 40,42 C 42,45 50,43 54,51 C 56,55 58,63 51,67 C 44,71 37,75 35,81 C 33,87 42,90 40,98 C 38,105 30,109 33,116 C 35,120 42,118 44,124 C 46,130 38,134 47,137 M 63,133 L 65,139 C 61,145 49,146 45,145 M 30,128 L 26,124 M 22,118 L 21,109 M 20,99 L 22,90 M 20,81 L 16,75 M 18,69 L 29,66 M 33,62 L 37,58 M 35,49 L 39,43 M 43,37 L 41,28 L 40,15 Z"
                  fill="none"
                  stroke="rgba(212, 175, 55, 0.08)"
                  strokeWidth="2.5"
                  opacity="0.85"
                />
                <path
                  d="M 50,4 C 55,2 62,0 59,15 C 57,20 50,23 46,28 C 42,33 37,36 40,42 C 42,45 50,43 54,51 C 56,55 58,63 51,67 C 44,71 37,75 35,81 C 33,87 42,90 40,98 C 38,105 30,109 33,116 C 35,120 42,118 44,124 C 46,130 38,134 47,137 M 63,133 L 65,139 C 61,145 49,146 45,145 M 30,128 L 26,124 M 22,118 L 21,109 M 20,99 L 22,90 M 20,81 L 16,75 M 18,69 L 29,66 M 33,62 L 37,58 M 35,49 L 39,43 M 43,37 L 41,28 L 40,15 Z"
                  fill="rgba(197, 168, 128, 0.038)"
                  stroke="var(--color-bronze)"
                  strokeWidth="0.8"
                  strokeDasharray="4 2"
                  opacity="0.75"
                />

                {/* Handdrawn Mountain Ranges & Kingdom Borders */}
                {/* The Red Mountains of Dorne */}
                <g stroke="var(--color-bronze)" strokeWidth="0.6" fill="none" opacity="0.45">
                  <path d="M 40,84 L 42,80 L 44,84" />
                  <path d="M 43,84 L 45,79 L 47,84" />
                  <path d="M 46,84 L 48,81 L 50,84" />
                  <path d="M 49,84 L 51,78 L 53,84" />
                  
                  {/* Giant's Lance Peak (The Vale) */}
                  <path d="M 60,45 L 62,39 L 64,45" strokeWidth="0.8" />
                  <path d="M 61,45 L 63,41 L 65,45" />

                  {/* Frostfangs (Far North) */}
                  <path d="M 48,9 L 50,4 L 52,9" strokeWidth="0.9" />
                  <path d="M 49,9 L 51,6 L 53,9" />
                </g>

                {/* Dotted border limits for Seven Kingdoms */}
                <g stroke="var(--color-gold)" strokeWidth="0.5" strokeDasharray="3 4" fill="none" opacity="0.25">
                  {/* North / Riverlands border */}
                  <path d="M 32,38 C 42,39 49,42 58,40" />
                  {/* Riverlands / Crownlands border */}
                  <path d="M 43,56 C 49,58 52,62 58,60" />
                  {/* Reach / Dorne border */}
                  <path d="M 38,82 C 44,81 48,84 54,82" />
                </g>
              </svg>

              {/* Geographical Kingdom Serif Titles */}
              <div className="map-region-label" style={{ top: "12%", left: "37%" }}>THE FROZEN SHORE</div>
              <div className="map-region-label" style={{ top: "22%", left: "44%" }}>THE NORTH</div>
              <div className="map-region-label" style={{ top: "44%", left: "40%" }}>RIVERLANDS</div>
              <div className="map-region-label" style={{ top: "45%", left: "64%" }}>THE VALE</div>
              <div className="map-region-label" style={{ top: "64%", left: "45%" }}>WESTERLANDS</div>
              <div className="map-region-label" style={{ top: "72%", left: "32%" }}>THE REACH</div>
              <div className="map-region-label" style={{ top: "86%", left: "54%" }}>DORNE</div>
            </motion.div>

            {/* LAYER 3: Animated Tactical Battle Routes (Kingsroad & Messengers) */}
            <motion.div
              style={{
                position: "absolute",
                width: "100%",
                height: "100%",
                x: parallaxTerrainX,
                y: parallaxTerrainY,
                zIndex: 3,
                pointerEvents: "none",
              }}
            >
              <svg viewBox="0 0 100 100" style={{ width: "100%", height: "100%", overflow: "visible" }}>
                <defs>
                  <linearGradient id="kingsroadGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="var(--color-gold-bright)" />
                    <stop offset="50%" stopColor="#fff" />
                    <stop offset="100%" stopColor="var(--color-gold)" />
                  </linearGradient>
                </defs>

                {/* Kingsroad Path: King's Landing to Winterfell */}
                <path
                  d="M 55,67 C 59,58 62.5,48 47.5,28"
                  stroke="rgba(212, 175, 55, 0.12)"
                  strokeWidth="2"
                  fill="none"
                />
                <motion.path
                  d="M 55,67 C 59,58 62.5,48 47.5,28"
                  stroke="url(#kingsroadGrad)"
                  strokeWidth="1.8"
                  strokeDasharray="6 15"
                  animate={{
                    strokeDashoffset: [0, -120],
                  }}
                  transition={{
                    duration: 9,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  fill="none"
                  opacity={hoveredRoute === "kingsroad" ? 1 : 0.6}
                  style={{ transition: "opacity 0.3s ease" }}
                />

                {/* Targaryen Flight: Dragonstone to King's Landing */}
                <path
                  d="M 69.5,61.5 C 62,63 58,65 55,67"
                  stroke="rgba(229, 62, 62, 0.12)"
                  strokeWidth="2"
                  fill="none"
                />
                <motion.path
                  d="M 69.5,61.5 C 62,63 58,65 55,67"
                  stroke="var(--color-crimson-bright)"
                  strokeWidth="1.8"
                  strokeDasharray="5 10"
                  animate={{
                    strokeDashoffset: [0, -90],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  fill="none"
                  opacity={hoveredRoute === "flight" ? 1 : 0.6}
                  style={{ transition: "opacity 0.3s ease" }}
                />

                {/* Stark Scout: Wall to Winterfell */}
                <path
                  d="M 52,11 C 50,18 49,22 47.5,28"
                  stroke="rgba(156, 194, 230, 0.12)"
                  strokeWidth="2"
                  fill="none"
                />
                <motion.path
                  d="M 52,11 C 50,18 49,22 47.5,28"
                  stroke="var(--color-ice-bright)"
                  strokeWidth="1.8"
                  strokeDasharray="4 8"
                  animate={{
                    strokeDashoffset: [0, 80],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  fill="none"
                  opacity={hoveredRoute === "scout" ? 1 : 0.6}
                  style={{ transition: "opacity 0.3s ease" }}
                />
              </svg>
            </motion.div>

            {/* LAYER 4: Interactive Glowing Location Markers (Parallax Shifted) */}
            <motion.div
              style={{
                position: "absolute",
                width: "100%",
                height: "100%",
                x: parallaxMarkersX,
                y: parallaxMarkersY,
                zIndex: 5,
              }}
            >
              {locations.map((loc, idx) => {
                const isActive = selectedLoc?.name === loc.name;
                const isHovering = hoveredLoc?.name === loc.name;

                return (
                  <div
                    key={idx}
                    className="map-hotspot-capsule"
                    style={{
                      left: loc.x + "%",
                      top: loc.y + "%",
                    }}
                    onClick={() => handleLocationClick(loc)}
                    onMouseEnter={() => setHoveredLoc(loc)}
                    onMouseLeave={() => setHoveredLoc(null)}
                  >
                    {/* Concentric pulsing circles */}
                    <div className={`capsule-pulse pulse-ring-1 ${isActive ? "active" : ""}`} />
                    <div className={`capsule-pulse pulse-ring-2 ${isActive ? "active" : ""}`} />
                    
                    {/* Glowing outer aura on hover */}
                    <div className={`capsule-glow ${isActive ? "active" : ""}`} />
                    
                    {/* Inner shield icon node */}
                    <motion.div
                      whileHover={{ scale: 1.25 }}
                      transition={{ type: "spring", stiffness: 150, damping: 10 }}
                      className={`capsule-inner-node ${isActive ? "active" : ""}`}
                    >
                      <Shield size={10} strokeWidth={2.5} />
                    </motion.div>

                    {/* Royal Label tag */}
                    <div className={`capsule-marker-label ${isActive || isHovering ? "active" : ""}`}>
                      <span className="label-crown-sigil">✦</span>
                      {loc.name}
                    </div>
                  </div>
                );
              })}
            </motion.div>

            {/* LAYER 5: Flying Dragon silhouette sweeps across map */}
            <AnimatePresence>
              {dragonActive && (
                <motion.div
                  style={{
                    position: "absolute",
                    left: dragonPos.x + "px",
                    top: dragonPos.y + "px",
                    zIndex: 9,
                    pointerEvents: "none",
                  }}
                >
                  {/* Shadow projected on terrain below */}
                  <div
                    style={{
                      position: "absolute",
                      top: "60px",
                      left: "-20px",
                      width: "160px",
                      height: "110px",
                      opacity: 0.12,
                      filter: "blur(6px)",
                      backgroundColor: "#000",
                      clipPath: "polygon(50% 0%, 75% 25%, 100% 50%, 75% 75%, 50% 100%, 25% 75%, 0% 50%, 25% 25%)",
                    }}
                  />

                  {/* High fidelity SVG Dragon */}
                  <svg viewBox="0 0 100 80" style={{ width: "150px", height: "120px", fill: "rgba(10, 10, 10, 0.75)" }}>
                    {/* Animated flap wing silhouette */}
                    <motion.path
                      d="M50,40 C55,25 68,10 85,4 C78,16 72,28 55,36 C68,44 80,50 92,54 C76,51 64,44 50,42 C44,48 32,60 20,66 C26,54 32,42 43,36 C32,32 20,28 8,24 C24,28 36,32 50,40 Z"
                      animate={{
                        d: [
                          "M50,40 C55,25 68,10 85,4 C78,16 72,28 55,36 C68,44 80,50 92,54 C76,51 64,44 50,42 C44,48 32,60 20,66 C26,54 32,42 43,36 C32,32 20,28 8,24 C24,28 36,32 50,40 Z",
                          "M50,40 C55,10 68,-5 85,-10 C78,10 72,22 55,36 C68,38 80,42 92,44 C76,43 64,40 50,42 C44,45 32,52 20,56 C26,48 32,38 43,36 C32,30 20,24 8,18 C24,24 36,28 50,40 Z",
                          "M50,40 C55,25 68,10 85,4 C78,16 72,28 55,36 C68,44 80,50 92,54 C76,51 64,44 50,42 C44,48 32,60 20,66 C26,54 32,42 43,36 C32,32 20,28 8,24 C24,28 36,32 50,40 Z"
                        ]
                      }}
                      transition={{
                        duration: 1.6,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  </svg>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* ADVANCED WORLD MAP INTERACTION CONTROLS DECK */}
          <div className="map-control-deck">
            {/* Spinning interactive Compass widget */}
            <div className="control-compass-card">
              <Compass size={22} className="card-spinning-compass" />
              <div className="compass-rose-text">TRUE NORTH</div>
            </div>

            {/* Micro horizontal dividers */}
            <div className="control-divider" />

            {/* Action camera zooms */}
            <button onClick={zoomIn} className="deck-btn clickable" title="Zoom In">
              <Plus size={18} />
            </button>
            <button onClick={zoomOut} className="deck-btn clickable" title="Zoom Out">
              <Minus size={18} />
            </button>
            <button onClick={resetCamera} className="deck-btn clickable" title="Reset Camera">
              <RotateCcw size={17} />
            </button>
          </div>

          {/* INTERACTIVE LEGEND TABLE / MILITARY DECKS */}
          <div className="map-legend-deck">
            <h4 className="legend-main-header">
              <Map size={13} style={{ color: "var(--color-gold)" }} />
              TACTICAL INTEL LEGEND
            </h4>
            <div className="legend-divider" />
            
            {/* Routes selector */}
            <div className="legend-route-selectors">
              <div
                className={`route-select-row kingsroad ${hoveredRoute === "kingsroad" ? "active" : ""}`}
                onMouseEnter={() => setHoveredRoute("kingsroad")}
                onMouseLeave={() => setHoveredRoute(null)}
              >
                <div className="route-indicator-dot kingsroad" />
                <span className="route-label-span">The Kingsroad Trail</span>
              </div>
              <div
                className={`route-select-row flight ${hoveredRoute === "flight" ? "active" : ""}`}
                onMouseEnter={() => setHoveredRoute("flight")}
                onMouseLeave={() => setHoveredRoute(null)}
              >
                <div className="route-indicator-dot flight" />
                <span className="route-label-span">Targaryen Flight Track</span>
              </div>
              <div
                className={`route-select-row scout ${hoveredRoute === "scout" ? "active" : ""}`}
                onMouseEnter={() => setHoveredRoute("scout")}
                onMouseLeave={() => setHoveredRoute(null)}
              >
                <div className="route-indicator-dot scout" />
                <span className="route-label-span">Stark Scout Route</span>
              </div>
            </div>
          </div>

          {/* NETFLIX-STYLE FLOATING CINEMATIC INFORMATION DRAWER */}
          <AnimatePresence>
            {selectedLoc && (
              <motion.div
                initial={{ opacity: 0, x: 80, filter: "blur(8px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: 80, filter: "blur(8px)" }}
                transition={{ type: "spring", damping: 20, stiffness: 100 }}
                className="cinematic-location-drawer"
                style={{
                  position: "absolute",
                  top: "30px",
                  right: "30px",
                  bottom: "30px",
                  width: "440px",
                  backgroundColor: "rgba(10, 10, 9, 0.72)",
                  backdropFilter: "blur(30px)",
                  borderRadius: "20px",
                  border: "1px solid rgba(212, 175, 55, 0.22)",
                  boxShadow: "-15px 0 45px rgba(0,0,0,0.85), inset 0 0 20px rgba(0,0,0,0.9)",
                  zIndex: 100,
                  display: "flex",
                  flexDirection: "column",
                  overflowY: "auto",
                }}
              >
                {/* Royal ornaments */}
                <div className="gold-embossed-border" />
                <CornerOrnament position="tl" />
                <CornerOrnament position="tr" />
                <CornerOrnament position="bl" />
                <CornerOrnament position="br" />

                {/* Dynamic location artwork panel header */}
                <div className="drawer-artwork-header" style={{ backgroundImage: `url(${selectedLoc.artwork})` }}>
                  <div className="artwork-dark-overlay" />
                  
                  {/* Close floating button */}
                  <button onClick={() => setSelectedLoc(null)} className="drawer-close-btn clickable">
                    ✕
                  </button>

                  <div className="artwork-title-block">
                    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <Shield size={14} style={{ color: "var(--color-gold-bright)" }} />
                      <span className="ruling-house-crown">{selectedLoc.allegiance}</span>
                    </div>
                    <h3 className="location-drawn-title">{selectedLoc.name}</h3>
                  </div>
                </div>

                {/* Drawer stats details */}
                <div style={{ padding: "30px", display: "flex", flexDirection: "column", gap: "24px" }}>
                  {/* Regional Meta block */}
                  <div className="meta-card-details">
                    <div className="meta-info-col">
                      <Users size={14} />
                      <div className="info-col-texts">
                        <span className="col-label-span">EST. POPULATION</span>
                        <span className="col-value-span">{selectedLoc.population}</span>
                      </div>
                    </div>
                    <div className="meta-info-col">
                      <ShieldAlert size={14} />
                      <div className="info-col-texts">
                        <span className="col-label-span">STRATEGIC STATUS</span>
                        <span className="col-value-span">{selectedLoc.strategicImportance}</span>
                      </div>
                    </div>
                  </div>

                  {/* Descriptive text */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span className="card-intel-header">GEOGRAPHICAL PROFILE</span>
                    <p className="card-description-intel">{selectedLoc.description}</p>
                  </div>

                  <div className="drawer-divider-rule" />

                  {/* Landmark listings */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <span className="card-intel-header">NOTABLE LANDMARKS</span>
                    <ul className="landmark-intel-list">
                      {selectedLoc.landmarks.map((mark, i) => (
                        <li key={i} className="landmark-intel-item">
                          <span className="landmark-star">✦</span>
                          {mark}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="drawer-divider-rule" />

                  {/* Key Characters listings */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <span className="card-intel-header">KEY CHARACTERS</span>
                    <div className="characters-intel-pill-grid">
                      {selectedLoc.keyCharacters.map((char, i) => (
                        <span key={i} className="char-intel-pill">
                          {char}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="drawer-divider-rule" />

                  {/* Historical events */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <span className="card-intel-header">HISTORICAL RECORDS</span>
                    <ul className="events-intel-list">
                      {selectedLoc.historicalEvents.map((evt, i) => (
                        <li key={i} className="event-intel-item">
                          <Swords size={12} className="event-sword-icon" />
                          {evt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <style jsx global>{`
        /* Dynamic landscape background */
        .map-landscape-backdrop {
          position: absolute;
          top: 0;
          left: 0;
          width: "100%";
          height: "100%";
          background-image: radial-gradient(circle at 50% 50%, rgba(13, 12, 11, 0.3) 0%, var(--bg-obsidian) 85%);
          pointer-events: none;
          z-index: 1;
        }

        /* Title sweeps */
        @keyframes mapTitleShine {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }

        .map-main-title {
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
          animation: mapTitleShine 9s linear infinite;
        }

        /* Royal engraved margins corners */
        .royal-corner {
          position: absolute;
          width: 50px;
          height: 50px;
          border: 2px solid var(--color-gold);
          pointer-events: none;
          z-index: 11;
          opacity: 0.65;
        }
        .royal-tl { top: 12px; left: 12px; border-right: none; border-bottom: none; }
        .royal-tr { top: 12px; right: 12px; border-left: none; border-bottom: none; }
        .royal-bl { bottom: 12px; left: 12px; border-right: none; border-top: none; }
        .royal-br { bottom: 12px; right: 12px; border-left: none; border-top: none; }

        /* Runes sidebar decorations */
        .rune-side-bar {
          position: absolute;
          top: 70px;
          bottom: 70px;
          width: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          font-family: var(--font-cinzel);
          font-size: 0.75rem;
          color: var(--color-bronze);
          opacity: 0.28;
          pointer-events: none;
          z-index: 11;
        }
        .left-runes { left: 14px; }
        .right-runes { right: 14px; }

        /* Geographical region serif text styling */
        .map-region-label {
          position: absolute;
          font-family: var(--font-cinzel);
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.28em;
          color: var(--color-bronze);
          opacity: 0.48;
          pointer-events: none;
          white-space: nowrap;
          transform: translate(-50%, -50%);
          text-shadow: 0 1px 4px rgba(0,0,0,0.9);
        }

        /* Location Interactive Markers Styling */
        .map-hotspot-capsule {
          position: absolute;
          width: 20px;
          height: 20px;
          transform: translate(-50%, -50%);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10;
        }

        .capsule-pulse {
          position: absolute;
          border-radius: 50%;
          background: rgba(212, 175, 55, 0.25);
          box-shadow: 0 0 12px var(--color-gold);
          transform: translate(-50%, -50%);
          left: 50%;
          top: 50%;
          pointer-events: none;
        }
        
        .pulse-ring-1 {
          width: 32px;
          height: 32px;
          animation: mapPulse-1 2.5s infinite linear;
        }
        .pulse-ring-2 {
          width: 44px;
          height: 44px;
          animation: mapPulse-2 2.5s infinite linear;
          animation-delay: 0.8s;
        }

        .pulse-ring-1.active { background: rgba(229, 62, 62, 0.25); box-shadow: 0 0 12px var(--color-crimson); }
        .pulse-ring-2.active { background: rgba(229, 62, 62, 0.15); box-shadow: 0 0 12px var(--color-crimson); }

        @keyframes mapPulse-1 {
          0% { transform: translate(-50%, -50%) scale(0.4); opacity: 0.95; }
          100% { transform: translate(-50%, -50%) scale(2.0); opacity: 0; }
        }
        @keyframes mapPulse-2 {
          0% { transform: translate(-50%, -50%) scale(0.4); opacity: 0.8; }
          100% { transform: translate(-50%, -50%) scale(2.4); opacity: 0; }
        }

        .capsule-glow {
          position: absolute;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: var(--color-gold);
          opacity: 0.12;
          filter: blur(4px);
          transition: all 0.4s ease;
        }
        .capsule-glow.active { background: var(--color-crimson); opacity: 0.35; filter: blur(6px); }

        .capsule-inner-node {
          position: absolute;
          width: 13px;
          height: 13px;
          border-radius: 50%;
          background: var(--color-gold-bright);
          border: 2px solid #0d0c0b;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #0d0c0b;
          box-shadow: 0 2px 8px rgba(0,0,0,0.8);
          transition: all 0.4s ease;
          z-index: 2;
        }
        .capsule-inner-node.active {
          background: var(--color-crimson-bright);
          color: var(--text-light);
        }

        .capsule-marker-label {
          position: absolute;
          top: 15px;
          left: 50%;
          transform: translateX(-50%) translateY(4px);
          background-color: rgba(12, 12, 11, 0.72);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(197, 168, 128, 0.22);
          padding: 4px 10px;
          border-radius: 4px;
          font-family: var(--font-cinzel);
          font-size: 0.65rem;
          letter-spacing: 0.12em;
          white-space: nowrap;
          color: var(--text-light);
          opacity: 0.72;
          pointer-events: none;
          box-shadow: 0 4px 12px rgba(0,0,0,0.5);
          transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .capsule-marker-label.active {
          opacity: 1;
          color: var(--color-gold-bright);
          border-color: rgba(212, 175, 55, 0.4);
          transform: translateX(-50%) translateY(-2px);
          box-shadow: 0 6px 18px rgba(212,175,55,0.12);
        }
        .label-crown-sigil {
          font-size: 0.5rem;
          color: var(--color-gold);
        }

        /* Compass Control Decks */
        .map-control-deck {
          position: absolute;
          bottom: 30px;
          left: 30px;
          display: flex;
          align-items: center;
          gap: 12px;
          background-color: rgba(12, 12, 11, 0.72);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(197, 168, 128, 0.18);
          padding: 12px 18px;
          border-radius: 14px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
          z-index: 10;
        }
        .control-compass-card {
          display: flex;
          align-items: center;
          gap: 10px;
          opacity: 0.75;
        }
        @keyframes spinCompassDeck {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .card-spinning-compass {
          animation: spinCompassDeck 45s linear infinite;
          color: var(--color-gold);
        }
        .compass-rose-text {
          font-family: var(--font-cinzel);
          font-size: 0.65rem;
          letter-spacing: 0.18em;
          color: var(--color-gold-bright);
        }
        .control-divider {
          width: 1px;
          height: 18px;
          backgroundColor: rgba(197, 168, 128, 0.22);
        }
        .deck-btn {
          background: transparent;
          border: none;
          color: var(--color-gold);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4px;
          opacity: 0.8;
          transition: all 0.3s ease;
        }
        .deck-btn:hover {
          opacity: 1;
          color: var(--color-gold-bright);
          transform: scale(1.15);
        }

        /* Map Legend Deck */
        .map-legend-deck {
          position: absolute;
          top: 30px;
          left: 30px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          background-color: rgba(12, 12, 11, 0.72);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(197, 168, 128, 0.18);
          padding: 14px 18px;
          border-radius: 14px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
          z-index: 10;
          width: 210px;
        }
        .legend-main-header {
          font-family: var(--font-cinzel);
          font-size: 0.68rem;
          letter-spacing: 0.15em;
          color: var(--text-light);
          margin: 0;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .legend-divider {
          height: 1px;
          background: rgba(197, 168, 128, 0.15);
          margin: 4px 0;
        }
        .legend-route-selectors {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .route-select-row {
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          padding: 4px 6px;
          border-radius: 4px;
          transition: all 0.3s ease;
        }
        .route-select-row:hover, .route-select-row.active {
          background-color: rgba(197, 168, 128, 0.08);
        }
        .route-indicator-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
        }
        .route-indicator-dot.kingsroad { background-color: var(--color-gold); box-shadow: 0 0 6px var(--color-gold); }
        .route-indicator-dot.flight { background-color: var(--color-crimson); box-shadow: 0 0 6px var(--color-crimson); }
        .route-indicator-dot.scout { background-color: var(--color-ice); box-shadow: 0 0 6px var(--color-ice); }
        
        .route-label-span {
          font-family: var(--font-inter);
          font-size: 0.72rem;
          color: var(--text-muted);
          transition: color 0.3s ease;
        }
        .route-select-row:hover .route-label-span, .route-select-row.active .route-label-span {
          color: var(--text-light);
        }

        /* Netflix style floating drawer */
        .cinematic-location-drawer::-webkit-scrollbar {
          width: 4px;
        }
        .cinematic-location-drawer::-webkit-scrollbar-thumb {
          background-color: rgba(212, 175, 55, 0.28);
          border-radius: 2px;
        }
        .drawer-artwork-header {
          position: relative;
          width: 100%;
          height: 220px;
          background-size: cover;
          background-position: center;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
        }
        .artwork-dark-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(13, 12, 11, 0.95) 100%);
        }
        .drawer-close-btn {
          position: absolute;
          top: 18px;
          right: 18px;
          background-color: rgba(12, 12, 11, 0.65);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(197, 168, 128, 0.2);
          color: var(--color-gold);
          border-radius: 50%;
          width: 30px;
          height: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10;
          font-size: 0.8rem;
          transition: all 0.3s ease;
        }
        .drawer-close-btn:hover {
          color: var(--color-gold-bright);
          border-color: var(--color-gold);
          transform: scale(1.1);
        }
        .artwork-title-block {
          position: relative;
          z-index: 5;
          padding: 24px 30px 10px 30px;
        }
        .ruling-house-crown {
          font-family: var(--font-cinzel);
          font-size: 0.72rem;
          letter-spacing: 0.18em;
          color: var(--color-gold-bright);
          text-transform: uppercase;
          font-weight: 600;
        }
        .location-drawn-title {
          font-family: var(--font-cinzel-deco);
          font-size: 1.85rem;
          letter-spacing: 0.08em;
          color: var(--text-light);
          margin: 4px 0 0 0;
          text-shadow: 0 2px 10px rgba(0,0,0,0.9);
        }
        .meta-card-details {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          background-color: rgba(197, 168, 128, 0.035);
          border: 1px solid rgba(197, 168, 128, 0.12);
          padding: 14px 18px;
          border-radius: 12px;
        }
        .meta-info-col {
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--color-gold);
        }
        .info-col-texts {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .col-label-span {
          font-family: var(--font-cinzel);
          font-size: 0.58rem;
          letter-spacing: 0.12em;
          color: var(--text-muted);
        }
        .col-value-span {
          font-family: var(--font-inter);
          font-size: 0.78rem;
          color: var(--text-light);
          font-weight: 600;
        }
        .card-intel-header {
          font-family: var(--font-cinzel);
          font-size: 0.68rem;
          letter-spacing: 0.15em;
          color: var(--color-gold);
          font-weight: 700;
        }
        .card-description-intel {
          font-family: var(--font-inter);
          font-size: 0.88rem;
          color: rgba(245, 246, 248, 0.75);
          line-height: 1.6;
          margin: 0;
        }
        .drawer-divider-rule {
          height: 1px;
          background: rgba(197, 168, 128, 0.12);
        }
        .landmark-intel-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .landmark-intel-item {
          font-family: var(--font-inter);
          font-size: 0.82rem;
          color: rgba(245, 246, 248, 0.7);
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .landmark-star {
          font-size: 0.5rem;
          color: var(--color-gold);
        }
        .characters-intel-pill-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 4px;
        }
        .char-intel-pill {
          background-color: rgba(197, 168, 128, 0.06);
          border: 1px solid rgba(197, 168, 128, 0.15);
          color: var(--color-gold-bright);
          font-family: var(--font-inter);
          font-size: 0.72rem;
          padding: 4px 10px;
          border-radius: 30px;
        }
        .events-intel-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .event-intel-item {
          font-family: var(--font-inter);
          font-size: 0.82rem;
          color: rgba(245, 246, 248, 0.65);
          display: flex;
          align-items: start;
          gap: 10px;
          line-height: 1.4;
        }
        .event-sword-icon {
          color: var(--color-gold);
          margin-top: 2px;
          flex-shrink: 0;
        }
      `}</style>
    </section>
  );
}
