"use client";

import { motion } from "framer-motion";
import { Scroll, Compass, ShieldAlert, Key, Sparkles, MapPin } from "lucide-react";

interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  icon: string;
}

export default function ChronologicalTimeline() {
  const events: TimelineEvent[] = [
    {
      date: "2 BC - 1 AC",
      title: "Targaryen Conquest",
      description:
        "Aegon Targaryen and his sister-wives (Rhaenys and Visenya) land on Westeros with three fully-grown dragons: Balerion, Meraxes, and Vhagar. They conquer and unify six of the Seven Kingdoms, melt their enemies' swords into the Iron Throne, and found the Targaryen dynasty.",
      icon: "🐉",
    },
    {
      date: "281 AC - 283 AC",
      title: "Robert's Rebellion",
      description:
        "Triggered by the Mad King's execution of Lord Rickard and Brandon Stark, and the alleged abduction of Lyanna Stark by Prince Rhaegar. Lord Robert Baratheon, Ned Stark, and Jon Arryn lead a massive rebellion. Jaime Lannister slays the Mad King, and Robert claims the Iron Throne.",
      icon: "⚔️",
    },
    {
      date: "298 AC",
      title: "Beginning of the Chronicles",
      description:
        "Lord Eddard Stark is visited by King Robert Baratheon at Winterfell and asked to serve as Hand of the King in King's Landing. Meanwhile, across the Narrow Sea, the exiled Daenerys Targaryen is wed to Khal Drogo, and receives three petrified dragon eggs.",
      icon: "👑",
    },
    {
      date: "299 AC",
      title: "Lord Eddard Stark's Execution",
      description:
        "After discovering the truth about Joffrey's lineage, Eddard Stark is betrayed by Petyr Baelish and publicly executed on Joffrey's orders at the Great Sept of Baelor. This tragic shockwave instantly shatters the realm's peace.",
      icon: "💀",
    },
    {
      date: "299 AC - 302 AC",
      title: "War of the Five Kings",
      description:
        "Westeros descends into chaotic warfare with five separate leaders claiming kingship: Joffrey Baratheon (Iron Throne), Robb Stark (King in the North), Stannis Baratheon, Renly Baratheon, and Balon Greyjoy (Iron Islands).",
      icon: "🛡️",
    },
    {
      date: "300 AC",
      title: "The Red Wedding",
      description:
        "During a wedding feast at the Twins, Lord Walder Frey and Roose Bolton betray House Stark, assassinating King Robb Stark, Queen Talisa, Catelyn Stark, and their loyal army under guest right, bringing a tragic, bloody end to the northern rebellion.",
      icon: "🩸",
    },
    {
      date: "303 AC",
      title: "Battle of the Bastards",
      description:
        "Jon Snow and Sansa Stark unite wildlings and minor northern houses to confront Ramsay Bolton at Winterfell. A savage, tactical bloodbath ensues, ending in a Bolton rout after the Knights of the Vale charge, restoring House Stark to their seat.",
      icon: "🐺",
    },
    {
      date: "304 AC",
      title: "The Long Night & Battle of Winterfell",
      description:
        "The Night King breaches the Wall with undead Viserion. The living construct a desperate defense at Winterfell. An endless wight army pushes them to the brink, until Arya Stark slays the Night King, shattering the Army of the Dead into dust.",
      icon: "❄️",
    },
    {
      date: "305 AC",
      title: "The Fall of King's Landing",
      description:
        "Daenerys Targaryen besieges the capital. Although the bells of surrender ring, Daenerys surrenders to madness, using Drogon to systematically burn King's Landing to ashes, slaying thousands of innocents, Cersei, and Jaime Lannister.",
      icon: "🔥",
    },
    {
      date: "305 AC",
      title: "End of the Series",
      description:
        "To save the realm from eternal tyranny, Jon Snow assassinates Daenerys Targaryen. Drogon melts the Iron Throne. A grand council elects Bran Stark as Lord of the Six Kingdoms, Sansa is crowned Queen of the independent North, and Jon returns to the Far North.",
      icon: "🦅",
    },
  ];

  return (
    <section
      id="timeline"
      style={{
        padding: "100px 4%",
        backgroundColor: "var(--bg-obsidian)",
        borderBottom: "1px solid rgba(197, 168, 128, 0.15)",
        position: "relative",
        zIndex: 5,
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "72px" }}>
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
            Chronicle of Ages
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
            HISTORICAL TIMELINE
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

        {/* Vertical Timeline Track */}
        <div
          style={{
            position: "relative",
            width: "100%",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Central spine line */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "24px",
              bottom: "24px",
              width: "1.5px",
              borderLeft: "1.5px dashed rgba(197, 168, 128, 0.25)",
              transform: "translateX(-50%)",
              zIndex: 1,
            }}
            className="timeline-spine-track"
          />

          {/* Timeline Events List */}
          {events.map((evt, idx) => {
            const isLeft = idx % 2 === 0;

            return (
              <div
                key={idx}
                style={{
                  display: "flex",
                  width: "100%",
                  justifyContent: isLeft ? "flex-start" : "flex-end",
                  position: "relative",
                  marginBottom: "64px",
                  zIndex: 2,
                }}
                className={`timeline-row-item ${isLeft ? "timeline-row-left" : "timeline-row-right"}`}
              >
                {/* Central Spine Node */}
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "32px",
                    transform: "translate(-50%, -50%)",
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    backgroundColor: "var(--bg-obsidian)",
                    border: "2px solid var(--color-gold)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    zIndex: 10,
                    boxShadow: "0 0 10px rgba(197, 168, 128, 0.35)",
                  }}
                  className="timeline-node-pin"
                >
                  <span style={{ fontSize: "0.85rem" }}>{evt.icon}</span>
                </div>

                {/* Event Card Container */}
                <motion.div
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="cinematic-card timeline-event-card"
                  style={{
                    width: "44%",
                    padding: "36px",
                    backgroundColor: "rgba(10, 10, 9, 0.85)",
                    border: "1px solid rgba(197, 168, 128, 0.15)",
                  }}
                >
                  {/* Gold embossed border overlays */}
                  <div className="gold-embossed-border" />
                  <div className="metal-corner corner-tl" />
                  <div className="metal-corner corner-tr" />
                  <div className="metal-corner corner-bl" />
                  <div className="metal-corner corner-br" />

                  {/* Date Tag */}
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      backgroundColor: "rgba(5, 5, 5, 0.65)",
                      border: "1px solid rgba(197, 168, 128, 0.2)",
                      padding: "4px 12px",
                      borderRadius: "2px",
                      marginBottom: "16px",
                    }}
                  >
                    <Scroll size={12} style={{ color: "var(--color-gold)" }} />
                    <span
                      style={{
                        fontFamily: "var(--font-cinzel)",
                        fontSize: "0.75rem",
                        color: "var(--color-gold-bright)",
                        letterSpacing: "0.15em",
                        fontWeight: 600,
                      }}
                    >
                      {evt.date}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontFamily: "var(--font-cinzel)",
                      fontSize: "1.3rem",
                      letterSpacing: "0.05em",
                      color: "var(--text-light)",
                      marginBottom: "12px",
                    }}
                  >
                    {evt.title}
                  </h3>

                  <p
                    style={{
                      fontFamily: "var(--font-inter)",
                      fontSize: "0.9rem",
                      color: "var(--text-muted)",
                      lineHeight: "1.65",
                    }}
                  >
                    {evt.description}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      <style jsx global>{`
        /* Responsive adjustments for vertical timeline to make it single column on mobile */
        @media (max-width: 800px) {
          .timeline-spine-track {
            left: 20px !important;
            transform: none !important;
          }
          .timeline-row-item {
            justify-content: flex-start !important;
            padding-left: 50px !important;
          }
          .timeline-node-pin {
            left: 20px !important;
            transform: translate(-50%, -50%) !important;
            top: 32px !important;
          }
          .timeline-event-card {
            width: 100% !important;
          }
        }
      `}</style>
    </section>
  );
}
