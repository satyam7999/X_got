"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, ShieldAlert, Sparkles, User, Sword, Compass } from "lucide-react";

interface DragonData {
  id: string;
  name: string;
  namesake: string;
  scales: string;
  rider: string;
  description: string;
  sizeFt: number;
  wingspanFt: number;
  speed: string;
  armor: string;
  tempCelsius: number;
  battles: string[];
  undead?: boolean;
  themeColor: string;
  accentGlow: string;
}

export default function DragonShowcase() {
  const dragons: DragonData[] = [
    {
      id: "drogon",
      name: "DROGON",
      namesake: "Named after Daenerys' husband, Khal Drogo",
      scales: "Black and charcoal with striking red markings",
      rider: "Daenerys Targaryen",
      description:
        "The largest, most aggressive, and powerful of the three dragons. He acts as the personal mount of Daenerys Targaryen. Drogon is widely regarded as the reincarnation of Balerion the Black Dread, capable of melting massive stone fortresses and turning armies to ash in seconds.",
      sizeFt: 150,
      wingspanFt: 170,
      speed: "Mach 0.85 (Extreme speed)",
      armor: "Impervious to standard arrows & weaponry",
      tempCelsius: 1600,
      battles: [
        "Battle of the Loot Train (Field of Fire)",
        "Second Siege of Meereen",
        "Wight Hunt Beyond the Wall",
        "Battle of Winterfell (Great War)",
        "Destruction of the Iron Fleet & Fall of King's Landing",
      ],
      themeColor: "var(--color-crimson)",
      accentGlow: "var(--crimson-glow)",
    },
    {
      id: "rhaegal",
      name: "RHAEGAL",
      namesake: "Named after Daenerys' brother, Prince Rhaegar Targaryen",
      scales: "Striking green scales with bronze-tinted undertones",
      rider: "Jon Snow (Aegon Targaryen)",
      description:
        "A highly agile and dangerous dragon. Rhaegal features magnificent green and gold scales. He forged a deep connection with Jon Snow, accepting him as his rider due to Jon's secret royal Targaryen lineage. Rhaegal is exceptionally swift and played a pivotal role in the aerial battle against the undead.",
      sizeFt: 120,
      wingspanFt: 135,
      speed: "Mach 0.78 (Highly agile)",
      armor: "Strong, resilient skin and muscle fibers",
      tempCelsius: 1350,
      battles: [
        "Second Siege of Meereen",
        "Wight Hunt Beyond the Wall",
        "Battle of Winterfell (Great War)",
        "Ambuscade at Dragonstone (Felled by Euron Greyjoy)",
      ],
      themeColor: "#2b8c56",
      accentGlow: "0 0 15px rgba(43, 140, 86, 0.25)",
    },
    {
      id: "viserion",
      name: "VISERION",
      namesake: "Named after Daenerys' brother, Viserys Targaryen",
      scales: "Cream scales with gold markings (Later: Undead Ice-Blue)",
      rider: "The Night King (Undead mount)",
      description:
        "Viserion is originally a loyal, golden-scaled dragon. Tragically, he is felled by a magical ice spear thrown by the Night King beyond the Wall. He is subsequently resurrected as an undead wight dragon, breathing terrifying blue magical fire that collapses Eastwatch and breaches the ancient Wall.",
      sizeFt: 110,
      wingspanFt: 125,
      speed: "Mach 0.72 (Ominous undead flight)",
      armor: "Numbed undead tissues, immune to standard pain",
      tempCelsius: 2200, // Magical cold blue fire has extreme heat/destructiveness
      battles: [
        "Second Siege of Meereen",
        "Wight Hunt Beyond the Wall (Died & Resurrected)",
        "Breaching of the Wall at Eastwatch-by-the-Sea",
        "Battle of Winterfell (Great War)",
      ],
      undead: true,
      themeColor: "var(--color-ice)",
      accentGlow: "var(--ice-glow)",
    },
  ];

  const [activeDrg, setActiveDrg] = useState<DragonData>(dragons[0]);

  return (
    <section
      id="dragon-showcase"
      style={{
        padding: "100px 4%",
        backgroundColor: "var(--bg-obsidian)",
        borderBottom: "1px solid rgba(197, 168, 128, 0.15)",
        position: "relative",
        zIndex: 5,
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <span
            style={{
              fontFamily: "var(--font-cinzel)",
              fontSize: "0.8rem",
              letterSpacing: "0.3em",
              color: "var(--color-bronze)",
              textTransform: "uppercase",
              display: "block",
              marginBottom: "8px",
            }}
          >
            Draconic Bestiary
          </span>
          <h2
            style={{
              fontFamily: "var(--font-cinzel)",
              fontSize: "2.4rem",
              letterSpacing: "0.15em",
              color: "var(--color-gold-bright)",
              margin: 0,
            }}
          >
            DRACONS OF TARGARYEN
          </h2>
          <div
            style={{
              width: "80px",
              height: "1px",
              background: "linear-gradient(90deg, transparent, var(--color-gold), transparent)",
              margin: "16px auto 0 auto",
            }}
          />
        </div>

        {/* Dragon Tabs */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "16px",
            marginBottom: "56px",
            flexWrap: "wrap",
          }}
        >
          {dragons.map((drg) => {
            const isActive = activeDrg.id === drg.id;
            return (
              <button
                key={drg.id}
                onClick={() => setActiveDrg(drg)}
                className="clickable drg-tab-btn"
                style={{
                  fontFamily: "var(--font-cinzel)",
                  fontSize: "0.8rem",
                  letterSpacing: "0.15em",
                  color: isActive ? "var(--color-gold-bright)" : "var(--text-muted)",
                  backgroundColor: "rgba(10, 10, 9, 0.6)",
                  border: isActive
                    ? `1px solid ${drg.themeColor}`
                    : "1px solid rgba(197, 168, 128, 0.15)",
                  padding: "12px 28px",
                  borderRadius: "2px",
                  cursor: "pointer",
                  transition: "all 0.3s cubic-bezier(0.25, 1, 0.5, 1)",
                  boxShadow: isActive ? drg.accentGlow : "none",
                }}
              >
                {drg.name}
              </button>
            );
          })}
        </div>

        {/* Main Showcase Panel */}
        <div
          className="cinematic-card"
          style={{
            padding: "48px",
            display: "grid",
            gridTemplateColumns: "1.1fr 0.9fr",
            gap: "48px",
            alignItems: "center",
            boxShadow: activeDrg.accentGlow,
            border: `1.5px solid ${activeDrg.themeColor}33`,
            backgroundColor: "rgba(10, 10, 9, 0.75)",
            position: "relative",
          }}
        >
          {/* Gold borders */}
          <div className="gold-embossed-border" />
          <div className="metal-corner corner-tl" />
          <div className="metal-corner corner-tr" />
          <div className="metal-corner corner-bl" />
          <div className="metal-corner corner-br" />

          {/* Left Column: Dossier details */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "6px",
              }}
            >
              <Flame size={18} style={{ color: activeDrg.themeColor }} />
              <span
                style={{
                  fontFamily: "var(--font-cinzel)",
                  fontSize: "0.75rem",
                  letterSpacing: "0.2em",
                  color: activeDrg.themeColor,
                  fontWeight: 600,
                }}
              >
                {activeDrg.undead ? "UNDEAD WIGHT MOUNT" : "TARGARYEN WAR BEAST"}
              </span>
            </div>

            <h3
              style={{
                fontFamily: "var(--font-cinzel-deco)",
                fontSize: "3rem",
                letterSpacing: "0.05em",
                color: "var(--text-light)",
                marginBottom: "12px",
              }}
            >
              {activeDrg.name}
            </h3>

            <p
              style={{
                fontFamily: "var(--font-cinzel)",
                fontSize: "0.8rem",
                color: "var(--color-gold)",
                letterSpacing: "0.1em",
                marginBottom: "20px",
              }}
            >
              {activeDrg.namesake}
            </p>

            <p
              style={{
                fontFamily: "var(--font-inter)",
                fontSize: "0.95rem",
                lineHeight: "1.75",
                color: "rgba(245, 246, 248, 0.8)",
                marginBottom: "32px",
              }}
            >
              {activeDrg.description}
            </p>

            {/* Quick Metrics Badges */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "20px",
                backgroundColor: "rgba(5, 5, 5, 0.45)",
                padding: "24px",
                borderRadius: "2px",
                border: "1px solid rgba(197, 168, 128, 0.1)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <User size={16} style={{ color: "var(--color-gold)" }} />
                <div>
                  <div style={{ fontSize: "0.55rem", letterSpacing: "0.1em", color: "var(--text-muted)" }}>CURRENT RIDER</div>
                  <div style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-light)" }}>{activeDrg.rider}</div>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Compass size={16} style={{ color: "var(--color-gold)" }} />
                <div>
                  <div style={{ fontSize: "0.55rem", letterSpacing: "0.1em", color: "var(--text-muted)" }}>SCALE COLORATION</div>
                  <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-light)", lineHeight: "1.3" }}>
                    {activeDrg.scales}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Comparative Metrics */}
          <div
            style={{
              backgroundColor: "rgba(5, 5, 5, 0.6)",
              border: "1px solid rgba(197, 168, 128, 0.12)",
              padding: "36px",
              borderRadius: "4px",
            }}
          >
            {/* 1. Size comparison bars visual */}
            <div style={{ marginBottom: "32px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "16px",
                }}
              >
                <ShieldAlert size={14} style={{ color: "var(--color-gold)" }} />
                <span
                  style={{
                    fontFamily: "var(--font-cinzel)",
                    fontSize: "0.7rem",
                    letterSpacing: "0.15em",
                    color: "var(--color-gold)",
                  }}
                >
                  RELATIVE LENGTH COMPARISON
                </span>
              </div>

              {/* Dragon Size Bar */}
              <div style={{ marginBottom: "16px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "0.75rem",
                    marginBottom: "4px",
                    fontFamily: "var(--font-cinzel)",
                  }}
                >
                  <span style={{ color: "var(--text-light)", fontWeight: 600 }}>{activeDrg.name}</span>
                  <span style={{ color: activeDrg.themeColor }}>{activeDrg.sizeFt} FEET</span>
                </div>
                <div style={{ width: "100%", height: "8px", backgroundColor: "rgba(255,255,255,0.05)", borderRadius: "4px" }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1 }}
                    style={{
                      height: "100%",
                      backgroundColor: activeDrg.themeColor,
                      borderRadius: "4px",
                      boxShadow: `0 0 10px ${activeDrg.themeColor}`,
                    }}
                  />
                </div>
              </div>

              {/* Human comparison bar (Always tiny!) */}
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "0.75rem",
                    marginBottom: "4px",
                    fontFamily: "var(--font-cinzel)",
                  }}
                >
                  <span style={{ color: "var(--text-muted)" }}>HUMAN SCALE Reference</span>
                  <span style={{ color: "var(--color-gold)" }}>6 FEET</span>
                </div>
                <div style={{ width: "100%", height: "8px", backgroundColor: "rgba(255,255,255,0.05)", borderRadius: "4px" }}>
                  <div style={{ width: "4%", height: "100%", backgroundColor: "var(--color-gold)", borderRadius: "4px" }} />
                </div>
              </div>
            </div>

            {/* 2. Numerical stats lists */}
            <div style={{ borderTop: "1px solid rgba(197, 168, 128, 0.12)", paddingTop: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem" }}>
                <span style={{ color: "var(--text-muted)" }}>WINGSPAN:</span>
                <span style={{ color: "var(--text-light)", fontWeight: 600 }}>{activeDrg.wingspanFt} feet</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem" }}>
                <span style={{ color: "var(--text-muted)" }}>SPEED:</span>
                <span style={{ color: "var(--text-light)", fontWeight: 600 }}>{activeDrg.speed}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem" }}>
                <span style={{ color: "var(--text-muted)" }}>ARMOR RESISTANCE:</span>
                <span style={{ color: "var(--text-light)", fontWeight: 600 }}>{activeDrg.armor}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem" }}>
                <span style={{ color: "var(--text-muted)" }}>FLAME TEMPERATURE:</span>
                <span style={{ color: activeDrg.themeColor, fontWeight: 700 }}>~ {activeDrg.tempCelsius}°C</span>
              </div>
            </div>

            {/* 3. Major Battle Logs */}
            <div style={{ borderTop: "1px solid rgba(197, 168, 128, 0.12)", paddingTop: "24px", marginTop: "24px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "12px",
                }}
              >
                <Sword size={14} style={{ color: "var(--color-gold)" }} />
                <span
                  style={{
                    fontFamily: "var(--font-cinzel)",
                    fontSize: "0.7rem",
                    letterSpacing: "0.15em",
                    color: "var(--color-gold)",
                  }}
                >
                  MILITARY SERVICE RECORD
                </span>
              </div>

              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
                {activeDrg.battles.map((b, idx) => (
                  <li
                    key={idx}
                    style={{
                      fontFamily: "var(--font-inter)",
                      fontSize: "0.8rem",
                      color: "rgba(245, 246, 248, 0.65)",
                      lineHeight: "1.4",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "8px",
                    }}
                  >
                    <span style={{ color: activeDrg.themeColor, marginTop: "2px" }}>⚔️</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .drg-tab-btn:hover {
          color: var(--color-gold-bright) !important;
          border-color: var(--color-gold) !important;
          transform: translateY(-2px);
          background-color: rgba(197, 168, 128, 0.05) !important;
        }

        @media (max-width: 900px) {
          #dragon-showcase .cinematic-card {
            grid-template-columns: 1fr !important;
            padding: 32px 24px !important;
          }
        }
      `}</style>
    </section>
  );
}
