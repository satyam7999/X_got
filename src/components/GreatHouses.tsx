"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Sparkles, Scroll, MapPin, Landmark, Users } from "lucide-react";

interface HouseData {
  id: string;
  name: string;
  motto: string;
  region: string;
  seat: string;
  description: string;
  members: string[];
  themeColor: string; // CSS custom variable color
  accentGlow: string; // Glow variable
  bgGradient: string; // CSS gradient
  crestSymbol: string; // Text representation or emblem name
}

export default function GreatHouses() {
  const houses: HouseData[] = [
    {
      id: "stark",
      name: "HOUSE STARK",
      motto: "Winter Is Coming",
      region: "The North",
      seat: "Winterfell",
      description:
        "House Stark is one of the oldest and most respected noble families in Westeros, dating back over 8,000 years to the Age of Heroes. Known for their unyielding honor, loyalty, and sheer resilience, they have ruled the vast, unforgiving North for millennia. Their sigil is a grey direwolf, representing survival and family unity in the face of brutal winters.",
      members: [
        "Eddard Stark",
        "Catelyn Stark",
        "Robb Stark",
        "Sansa Stark",
        "Arya Stark",
        "Bran Stark",
        "Jon Snow",
      ],
      themeColor: "var(--color-stark-grey)",
      accentGlow: "var(--ice-glow)",
      bgGradient: "linear-gradient(135deg, rgba(16, 20, 24, 0.95) 0%, rgba(5, 5, 5, 1) 100%)",
      crestSymbol: "🐺",
    },
    {
      id: "lannister",
      name: "HOUSE LANNISTER",
      motto: "Hear Me Roar",
      region: "The Westerlands",
      seat: "Casterly Rock",
      description:
        "House Lannister is the wealthiest, most politically influential family in Westeros, thanks to the vast gold reserves found beneath Casterly Rock. They are famous for their cunning political strategies, immense ambition, and ruthless pride. Though their official motto is 'Hear Me Roar', they are more commonly known by the cautionary promise: 'A Lannister always pays his debts.'",
      members: [
        "Tywin Lannister",
        "Cersei Lannister",
        "Jaime Lannister",
        "Tyrion Lannister",
      ],
      themeColor: "var(--color-gold)",
      accentGlow: "var(--gold-glow)",
      bgGradient: "linear-gradient(135deg, rgba(32, 8, 8, 0.95) 0%, rgba(5, 5, 5, 1) 100%)",
      crestSymbol: "🦁",
    },
    {
      id: "targaryen",
      name: "HOUSE TARGARYEN",
      motto: "Fire and Blood",
      region: "Dragonstone (Formerly Old Valyria)",
      seat: "Dragonstone",
      description:
        "A noble family of Valyrian descent who survived the Doom of Valyria and conquered the Seven Kingdoms using the devastating might of dragons. Led by Aegon the Conqueror, they forged the Iron Throne out of their enemies' melted swords and ruled Westeros for nearly 300 years until Robert's Rebellion.",
      members: [
        "Daenerys Targaryen",
        "Viserys Targaryen",
        "Aerys II (The Mad King)",
        "Rhaegar Targaryen",
      ],
      themeColor: "var(--color-crimson)",
      accentGlow: "var(--crimson-glow)",
      bgGradient: "linear-gradient(135deg, rgba(20, 6, 6, 0.95) 0%, rgba(5, 5, 5, 1) 100%)",
      crestSymbol: "🐉",
    },
    {
      id: "baratheon",
      name: "HOUSE BARATHEON",
      motto: "Ours Is The Fury",
      region: "The Stormlands",
      seat: "Storm's End",
      description:
        "A warrior house founded by Orys Baratheon, Aegon the Conqueror's rumored bastard half-brother. Known for their fierce tempers, martial prowess, and iron determination, they rose to royal power after Robert Baratheon led a rebellion that successfully overthrew the centuries-old Targaryen dynasty.",
      members: ["Robert Baratheon", "Stannis Baratheon", "Renly Baratheon"],
      themeColor: "#cda81c",
      accentGlow: "0 0 15px rgba(205, 168, 28, 0.25)",
      bgGradient: "linear-gradient(135deg, rgba(24, 22, 10, 0.95) 0%, rgba(5, 5, 5, 1) 100%)",
      crestSymbol: "🦌",
    },
    {
      id: "greyjoy",
      name: "HOUSE GREYJOY",
      motto: "We Do Not Sow",
      region: "Iron Islands",
      seat: "Pyke",
      description:
        "Rulers of the Iron Islands who command the formidable Iron Fleet. Known for their naval supremacy, raiding traditions, and the 'Old Way' of taking what is theirs by force. Their culture is deeply bound to the sea, reflecting in their fierce devotion to the Drowned God.",
      members: ["Balon Greyjoy", "Yara Greyjoy", "Theon Greyjoy", "Euron Greyjoy"],
      themeColor: "#2b7d8c",
      accentGlow: "0 0 15px rgba(43, 125, 140, 0.25)",
      bgGradient: "linear-gradient(135deg, rgba(8, 20, 24, 0.95) 0%, rgba(5, 5, 5, 1) 100%)",
      crestSymbol: "🦑",
    },
    {
      id: "tyrell",
      name: "HOUSE TYRELL",
      motto: "Growing Strong",
      region: "The Reach",
      seat: "Highgarden",
      description:
        "Rulers of the Reach, the agricultural heartland of Westeros. The Tyrells are incredibly wealthy, politically astute, and control the largest military host in the Seven Kingdoms. They use chivalry, courtly elegance, and food supplies as strategic assets in their rise to absolute power.",
      members: ["Margaery Tyrell", "Loras Tyrell", "Olenna Tyrell", "Mace Tyrell"],
      themeColor: "#2b8c56",
      accentGlow: "0 0 15px rgba(43, 140, 86, 0.25)",
      bgGradient: "linear-gradient(135deg, rgba(8, 24, 16, 0.95) 0%, rgba(5, 5, 5, 1) 100%)",
      crestSymbol: "🌹",
    },
    {
      id: "martell",
      name: "HOUSE MARTELL",
      motto: "Unbowed, Unbent, Unbroken",
      region: "Dorne",
      seat: "Sunspear",
      description:
        "The fierce rulers of the desert kingdom of Dorne. House Martell features a unique culture, influenced by Rhoynar traditions, including equal primogeniture and the title of Prince/Princess. Their legendary motto reflects their proud history of being the only kingdom Aegon the Conqueror could never subdue with dragons.",
      members: ["Oberyn Martell", "Doran Martell", "Elia Martell"],
      themeColor: "#c0662d",
      accentGlow: "0 0 15px rgba(192, 102, 45, 0.25)",
      bgGradient: "linear-gradient(135deg, rgba(28, 12, 6, 0.95) 0%, rgba(5, 5, 5, 1) 100%)",
      crestSymbol: "☀️",
    },
  ];

  const [activeHouse, setActiveHouse] = useState<HouseData>(houses[0]);

  return (
    <section
      id="great-houses"
      style={{
        padding: "100px 4%",
        backgroundColor: "var(--bg-charcoal)",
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
            Noble Dynasties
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
            THE GREAT HOUSES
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

        {/* Dynamic House Selector Shields */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "16px",
            marginBottom: "56px",
          }}
        >
          {houses.map((house) => {
            const isActive = activeHouse.id === house.id;
            return (
              <button
                key={house.id}
                onClick={() => setActiveHouse(house)}
                className="clickable house-tab-btn"
                style={{
                  fontFamily: "var(--font-cinzel)",
                  fontSize: "0.8rem",
                  letterSpacing: "0.15em",
                  color: isActive ? "var(--color-gold-bright)" : "var(--text-muted)",
                  backgroundColor: "rgba(10, 10, 9, 0.6)",
                  border: isActive
                    ? `1px solid ${house.themeColor}`
                    : "1px solid rgba(197, 168, 128, 0.15)",
                  padding: "12px 24px",
                  borderRadius: "2px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  transition: "all 0.3s cubic-bezier(0.25, 1, 0.5, 1)",
                  boxShadow: isActive ? house.accentGlow : "none",
                }}
              >
                <span style={{ fontSize: "1.1rem" }}>{house.crestSymbol}</span>
                {house.name.replace("HOUSE ", "")}
              </button>
            );
          })}
        </div>

        {/* Main Immersive House Showcase Chamber */}
        <div style={{ position: "relative", minHeight: "500px" }}>
          {/* We will render a beautifully animated single house container */}
          <div
            className="cinematic-card"
            style={{
              background: activeHouse.bgGradient,
              border: `1px solid rgba(197, 168, 128, 0.25)`,
              boxShadow: activeHouse.accentGlow,
              padding: "48px",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "48px",
              alignItems: "center",
              transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Gold Corner Overlays */}
            <div className="gold-embossed-border" />
            <div className="metal-corner corner-tl" />
            <div className="metal-corner corner-tr" />
            <div className="metal-corner corner-bl" />
            <div className="metal-corner corner-br" />

            {/* Giant Crest Silhouette Backdrop */}
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "25%",
                transform: "translate(-50%, -50%)",
                fontSize: "15rem",
                opacity: 0.05,
                pointerEvents: "none",
                userSelect: "none",
              }}
            >
              {activeHouse.crestSymbol}
            </div>

            {/* Left Column: Lore & Motto */}
            <div style={{ position: "relative", zIndex: 2 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "12px",
                }}
              >
                <Shield size={20} style={{ color: activeHouse.themeColor }} />
                <span
                  style={{
                    fontFamily: "var(--font-cinzel)",
                    fontSize: "0.75rem",
                    letterSpacing: "0.2em",
                    color: activeHouse.themeColor,
                    fontWeight: 600,
                  }}
                >
                  WESTEROS GREAT DYNASTY
                </span>
              </div>

              <h3
                style={{
                  fontFamily: "var(--font-cinzel-deco)",
                  fontSize: "2.8rem",
                  letterSpacing: "0.05em",
                  color: "var(--text-light)",
                  marginBottom: "8px",
                }}
              >
                {activeHouse.name}
              </h3>

              {/* Motto Box */}
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  backgroundColor: "rgba(5, 5, 5, 0.45)",
                  border: `1.5px solid ${activeHouse.themeColor}`,
                  padding: "8px 20px",
                  marginBottom: "24px",
                  borderRadius: "2px",
                }}
              >
                <Scroll size={16} style={{ color: "var(--color-gold)" }} />
                <span
                  style={{
                    fontFamily: "var(--font-cinzel)",
                    fontSize: "0.95rem",
                    letterSpacing: "0.2em",
                    fontWeight: 600,
                    color: "var(--color-gold-bright)",
                    textTransform: "uppercase",
                  }}
                >
                  &ldquo;{activeHouse.motto}&rdquo;
                </span>
              </div>

              {/* Seat & Region Badges */}
              <div
                style={{
                  display: "flex",
                  gap: "24px",
                  marginBottom: "24px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <Landmark size={16} style={{ color: "var(--color-bronze)" }} />
                  <div>
                    <div style={{ fontSize: "0.55rem", letterSpacing: "0.15em", color: "var(--text-muted)" }}>SEAT</div>
                    <div style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-light)" }}>{activeHouse.seat}</div>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <MapPin size={16} style={{ color: "var(--color-bronze)" }} />
                  <div>
                    <div style={{ fontSize: "0.55rem", letterSpacing: "0.15em", color: "var(--text-muted)" }}>REGION</div>
                    <div style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-light)" }}>{activeHouse.region}</div>
                  </div>
                </div>
              </div>

              <p
                style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: "1rem",
                  lineHeight: "1.75",
                  color: "rgba(245, 246, 248, 0.8)",
                }}
              >
                {activeHouse.description}
              </p>
            </div>

            {/* Right Column: Lineage / Members */}
            <div
              style={{
                position: "relative",
                zIndex: 2,
                backgroundColor: "rgba(5, 5, 5, 0.55)",
                border: "1px solid rgba(197, 168, 128, 0.12)",
                padding: "36px",
                borderRadius: "4px",
                height: "100%",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "20px",
                }}
              >
                <Users size={18} style={{ color: "var(--color-gold)" }} />
                <h4
                  style={{
                    fontFamily: "var(--font-cinzel)",
                    fontSize: "0.9rem",
                    letterSpacing: "0.15em",
                    color: "var(--color-gold)",
                    margin: 0,
                  }}
                >
                  IMPORTANT HOUSE MEMBERS
                </h4>
              </div>

              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "16px",
                }}
              >
                {activeHouse.members.map((member, idx) => (
                  <li
                    key={idx}
                    className="clickable house-member-item"
                    style={{
                      padding: "12px",
                      border: "1px solid rgba(197, 168, 128, 0.08)",
                      backgroundColor: "rgba(10, 10, 9, 0.6)",
                      borderRadius: "2px",
                      fontSize: "0.9rem",
                      fontWeight: 500,
                      color: "rgba(245, 246, 248, 0.85)",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      transition: "all 0.3s ease",
                    }}
                  >
                    <span
                      style={{
                        width: "6px",
                        height: "6px",
                        backgroundColor: activeHouse.themeColor,
                        borderRadius: "50%",
                        boxShadow: `0 0 6px ${activeHouse.themeColor}`,
                      }}
                    />
                    {member}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        /* Selector button animations */
        .house-tab-btn:hover {
          color: var(--color-gold-bright) !important;
          border-color: var(--color-gold) !important;
          transform: translateY(-2px);
          background-color: rgba(197, 168, 128, 0.05) !important;
        }

        .house-member-item:hover {
          border-color: rgba(197, 168, 128, 0.25) !important;
          color: var(--color-gold-bright) !important;
          background-color: rgba(197, 168, 128, 0.03) !important;
          padding-left: 16px !important;
        }

        @media (max-width: 900px) {
          #great-houses .cinematic-card {
            grid-template-columns: 1fr !important;
            padding: 32px 24px !important;
          }
          .house-member-item {
            font-size: 0.8rem !important;
          }
        }
      `}</style>
    </section>
  );
}
