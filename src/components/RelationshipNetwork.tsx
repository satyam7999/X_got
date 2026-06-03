"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, HelpCircle, Heart, HeartCrack, GitCommit, Scroll } from "lucide-react";

interface Node {
  id: string;
  name: string;
  symbol: string;
  color: string;
  x: number; // relative pos %
  y: number; // relative pos %
}

interface Edge {
  from: string;
  to: string;
  type: string;
  description: string;
  icon: string;
  color: string;
  dashArray?: string;
}

export default function RelationshipNetwork() {
  const nodes: Node[] = [
    { id: "jon", name: "Jon Snow", symbol: "🐺", color: "var(--color-stark-grey)", x: 50, y: 50 }, // Center
    { id: "daenerys", name: "Daenerys", symbol: "🐉", color: "var(--color-crimson)", x: 50, y: 15 }, // Top
    { id: "arya", name: "Arya Stark", symbol: "🗡️", color: "var(--color-stark-grey)", x: 82, y: 35 }, // Top-Right
    { id: "cersei", name: "Cersei Lannister", symbol: "🦁", color: "var(--color-gold)", x: 80, y: 75 }, // Bottom-Right
    { id: "jaime", name: "Jaime Lannister", symbol: "🛡️", color: "var(--color-gold)", x: 20, y: 75 }, // Bottom-Left
    { id: "tyrion", name: "Tyrion Lannister", symbol: "🍷", color: "var(--color-gold)", x: 18, y: 35 }, // Top-Left
  ];

  const edges: Edge[] = [
    {
      from: "jon",
      to: "daenerys",
      type: "Lovers & Allies",
      description:
        "Drawn together by mutual respect and matching missions, Jon and Daenerys forge a powerful political alliance that rapidly deepens into passionate love. However, the discovery of Jon's true identity as Aegon Targaryen (Daenerys' nephew) and her descent into absolute tyranny results in a tragic, fatal betrayal.",
      icon: "❤️🔥",
      color: "var(--color-crimson)",
    },
    {
      from: "jon",
      to: "arya",
      type: "Devoted Siblings",
      description:
        "Growing up in Winterfell, Jon and Arya shared a unique, unbreakable bond as the family misfits. Jon gifted Arya her beloved sword, 'Needle', and their emotional reunion years later remains one of the most heartfelt moments of honor and family loyalty in Westeros history.",
      icon: "🐺🗡️",
      color: "var(--color-stark-grey)",
      dashArray: "4,4",
    },
    {
      from: "jaime",
      to: "cersei",
      type: "Twins & Secret Lovers",
      description:
        "Born together and deeply codependent, Jaime and Cersei Lannister carried out a highly dangerous, lifelong incestuous affair that fathered three royal children (Joffrey, Myrcella, and Tommen). This forbidden secret triggers Robert's Rebellion fallout and holds a grip on Jaime's redemption until their shared death.",
      icon: "🦁🍷",
      color: "var(--color-gold)",
    },
    {
      from: "cersei",
      to: "tyrion",
      type: "Siblings & Rivals",
      description:
        "Cersei Lannister holds Tyrion in absolute contempt, blaming him for their mother's death during childbirth and fearing a prophecy that her 'little brother' will strangle her. Tyrion matches her hatred with sharp political wit, engaging in a lifelong game of political survival and mutual ruin.",
      icon: "💀🦁",
      color: "var(--color-bronze)",
      dashArray: "3,6",
    },
    {
      from: "jaime",
      to: "tyrion",
      type: "Brotherly Allies",
      description:
        "Unlike the rest of their family, Jaime Lannister genuinely loved and protected Tyrion since childhood. Jaime defended Tyrion's honor, and famously risked Tywin's wrath to break Tyrion out of the black cells, a bond of affection that survived despite their opposite wartime alliances.",
      icon: "🛡️🍷",
      color: "var(--color-gold-bright)",
      dashArray: "5,5",
    },
  ];

  const [activeEdge, setActiveEdge] = useState<Edge | null>(edges[0]);
  const [activeNode, setActiveNode] = useState<Node | null>(null);

  // Helper to get coordinates for line drawing
  const getCoords = (nodeId: string) => {
    const node = nodes.find((n) => n.id === nodeId);
    return node ? { x: node.x, y: node.y } : { x: 0, y: 0 };
  };

  return (
    <section
      id="relationship-network"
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
            Intrigue & Allegiance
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
            CHARACTER RELATIONSHIPS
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

        {/* Dynamic Interactive Space */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.2fr 0.8fr",
            gap: "48px",
            alignItems: "center",
          }}
          className="relationship-split-layout"
        >
          {/* Left Column: Interactive Constellation Map */}
          <div
            className="map-blueprint"
            style={{
              position: "relative",
              width: "100%",
              height: "550px",
              borderRadius: "4px",
              boxShadow: "0 20px 40px rgba(0,0,0,0.6)",
              overflow: "hidden",
            }}
          >
            {/* Legend guide */}
            <div
              style={{
                position: "absolute",
                top: "16px",
                left: "16px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                opacity: 0.5,
                color: "var(--color-gold)",
                fontFamily: "var(--font-cinzel)",
                fontSize: "0.65rem",
                letterSpacing: "0.1em",
              }}
            >
              <GitCommit size={14} />
              HOVER PATHS OR NODES TO MAP INTRIGUE
            </div>

            {/* SVG Relationship Lines */}
            <svg
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                zIndex: 1,
              }}
            >
              {edges.map((edge, idx) => {
                const start = getCoords(edge.from);
                const end = getCoords(edge.to);
                const isSelected = activeEdge?.from === edge.from && activeEdge?.to === edge.to;

                return (
                  <g key={idx} style={{ cursor: "pointer" }} onClick={() => { setActiveEdge(edge); setActiveNode(null); }}>
                    {/* Wider invisible hover path for easy clicking */}
                    <line
                      x1={`${start.x}%`}
                      y1={`${start.y}%`}
                      x2={`${end.x}%`}
                      y2={`${end.y}%`}
                      stroke="transparent"
                      strokeWidth="18"
                    />

                    {/* Shimmering visible relationship vector path */}
                    <line
                      x1={`${start.x}%`}
                      y1={`${start.y}%`}
                      x2={`${end.x}%`}
                      y2={`${end.y}%`}
                      stroke={isSelected ? "var(--color-gold-bright)" : edge.color}
                      strokeWidth={isSelected ? "2.5" : "1.5"}
                      strokeDasharray={edge.dashArray || "none"}
                      style={{
                        opacity: isSelected ? 1 : 0.45,
                        transition: "all 0.3s ease",
                      }}
                      className="edge-line-vector"
                    />
                  </g>
                );
              })}
            </svg>

            {/* Character Constellation Nodes */}
            {nodes.map((node) => {
              const isSelected = activeNode?.id === node.id;
              const isPart = activeEdge?.from === node.id || activeEdge?.to === node.id;

              return (
                <div
                  key={node.id}
                  className="clickable node-orb"
                  style={{
                    position: "absolute",
                    left: `${node.x}%`,
                    top: `${node.y}%`,
                    transform: "translate(-50%, -50%)",
                    zIndex: 10,
                  }}
                  onClick={() => {
                    setActiveNode(node);
                    setActiveEdge(null);
                  }}
                >
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    style={{
                      width: "64px",
                      height: "64px",
                      borderRadius: "50%",
                      backgroundColor: "var(--bg-obsidian)",
                      border: isSelected || isPart
                        ? `2px solid var(--color-gold-bright)`
                        : `1.5px solid ${node.color}`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      boxShadow: isSelected || isPart
                        ? `0 0 15px var(--color-gold)`
                        : "0 6px 15px rgba(0,0,0,0.5)",
                      transition: "all 0.3s ease",
                    }}
                  >
                    <span style={{ fontSize: "1.5rem" }}>{node.symbol}</span>
                    <span
                      style={{
                        fontFamily: "var(--font-cinzel)",
                        fontSize: "0.5rem",
                        letterSpacing: "0.05em",
                        color: "var(--text-light)",
                        marginTop: "2px",
                        fontWeight: 600,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {node.name.split(" ")[0]}
                    </span>
                  </motion.div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Intrigues / Secrets Card */}
          <div style={{ height: "100%" }}>
            <AnimatePresence mode="wait">
              {activeEdge && (
                <motion.div
                  key={`edge-${activeEdge.type}`}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="cinematic-card"
                  style={{
                    padding: "40px",
                    backgroundColor: "rgba(10, 10, 9, 0.8)",
                    border: "1px solid rgba(197, 168, 128, 0.25)",
                    height: "100%",
                    minHeight: "380px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                  }}
                >
                  <div className="gold-embossed-border" />
                  <div className="metal-corner corner-tl" />
                  <div className="metal-corner corner-tr" />
                  <div className="metal-corner corner-bl" />
                  <div className="metal-corner corner-br" />

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      marginBottom: "16px",
                    }}
                  >
                    <span style={{ fontSize: "1.8rem" }}>{activeEdge.icon}</span>
                    <div>
                      <span
                        style={{
                          fontFamily: "var(--font-cinzel)",
                          fontSize: "0.6rem",
                          letterSpacing: "0.15em",
                          color: "var(--color-bronze)",
                          fontWeight: 600,
                        }}
                      >
                        ALLIANCE & RELATIONSHIP
                      </span>
                      <h3
                        style={{
                          fontFamily: "var(--font-cinzel)",
                          fontSize: "1.3rem",
                          letterSpacing: "0.05em",
                          color: "var(--color-gold-bright)",
                          margin: 0,
                        }}
                      >
                        {activeEdge.type}
                      </h3>
                    </div>
                  </div>

                  <div
                    style={{
                      width: "100%",
                      height: "1px",
                      backgroundColor: "rgba(197, 168, 128, 0.15)",
                      marginBottom: "20px",
                    }}
                  />

                  <p
                    style={{
                      fontFamily: "var(--font-inter)",
                      fontSize: "0.95rem",
                      color: "rgba(245, 246, 248, 0.8)",
                      lineHeight: "1.8",
                    }}
                  >
                    {activeEdge.description}
                  </p>
                </motion.div>
              )}

              {activeNode && (
                <motion.div
                  key={`node-${activeNode.id}`}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="cinematic-card"
                  style={{
                    padding: "40px",
                    backgroundColor: "rgba(10, 10, 9, 0.8)",
                    border: `1px solid ${activeNode.color}`,
                    boxShadow: `0 0 15px ${activeNode.color}25`,
                    height: "100%",
                    minHeight: "380px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                  }}
                >
                  <div className="gold-embossed-border" />
                  <div className="metal-corner corner-tl" />
                  <div className="metal-corner corner-tr" />
                  <div className="metal-corner corner-bl" />
                  <div className="metal-corner corner-br" />

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <span style={{ fontSize: "2.4rem" }}>{activeNode.symbol}</span>
                    <div>
                      <span
                        style={{
                          fontFamily: "var(--font-cinzel)",
                          fontSize: "0.6rem",
                          letterSpacing: "0.15em",
                          color: "var(--text-muted)",
                          fontWeight: 600,
                        }}
                      >
                        CHARACTER NODE SELECTED
                      </span>
                      <h3
                        style={{
                          fontFamily: "var(--font-cinzel)",
                          fontSize: "1.4rem",
                          letterSpacing: "0.05em",
                          color: "var(--color-gold-bright)",
                          margin: 0,
                        }}
                      >
                        {activeNode.name}
                      </h3>
                    </div>
                  </div>

                  <div
                    style={{
                      width: "100%",
                      height: "1px",
                      backgroundColor: "rgba(197, 168, 128, 0.15)",
                      marginBottom: "20px",
                    }}
                  />

                  <p
                    style={{
                      fontFamily: "var(--font-inter)",
                      fontSize: "0.95rem",
                      color: "rgba(245, 246, 248, 0.8)",
                      lineHeight: "1.75",
                      marginBottom: "16px",
                    }}
                  >
                    This is an active node on the Westeros intrigue matrix. Hover or click the
                    connecting vector paths in the map blueprint to load specific relationships,
                    alliances, sibling bonds, or fatal betrayals involving this figure.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <style jsx global>{`
        /* Animated Gold Dot Pulses Travelling on SVG Vectors */
        .edge-line-vector {
          stroke-dasharray: 8, 12;
          animation: travelDash 4s linear infinite;
        }

        @keyframes travelDash {
          0% { stroke-dashoffset: 100; }
          100% { stroke-dashoffset: 0; }
        }

        @media (max-width: 900px) {
          .relationship-split-layout {
            grid-template-columns: 1fr !important;
          }
          .node-orb span {
            font-size: 0.45rem !important;
          }
        }
      `}</style>
    </section>
  );
}
