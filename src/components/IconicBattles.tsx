"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sword, Users, AlertOctagon, ShieldAlert, Award, TrendingDown } from "lucide-react";

interface BattleInfo {
  id: string;
  name: string;
  significance: string;
  attackers: string;
  defenders: string;
  attackerLeaders: string;
  defenderLeaders: string;
  outcome: string;
  casualties: string;
  historicalImpact: string;
  themeColor: string;
}

export default function IconicBattles() {
  const battles: BattleInfo[] = [
    {
      id: "blackwater",
      name: "Battle of the Blackwater",
      significance:
        "The largest, most spectacular clash of the War of the Five Kings. King Stannis Baratheon launches a direct amphibious assault on King's Landing. Acting Hand Tyrion Lannister orchestrates a deadly defense using wildfire, decimating Stannis' fleet before Lord Tywin Lannister and House Tyrell execute a crushing flank ambush.",
      attackers: "House Baratheon of Dragonstone",
      defenders: "House Lannister & House Baratheon of King's Landing",
      attackerLeaders: "King Stannis Baratheon, Ser Davos Seaworth",
      defenderLeaders: "Tyrion Lannister, King Joffrey, Lord Tywin Lannister, Loras Tyrell",
      outcome: "Decisive Lannister-Tyrell Victory",
      casualties: "Stannis loses over 80% of his fleet and land forces (approx 20,000 dead/captured)",
      historicalImpact:
        "Secured Joffrey's claim to the Iron Throne, ruined Stannis' primary host, and established the crucial Lannister-Tyrell alliance that would govern the capital.",
      themeColor: "var(--color-crimson)",
    },
    {
      id: "castle-black",
      name: "Battle of Castle Black",
      significance:
        "The Wildling army, led by Mance Rayder, mounts a massive assault on the Wall. They attack Castle Black from both the North (using giants and mammoths) and the South (via a covert raiding party). The under-manned Night's Watch, led by Jon Snow after the commander falls, mounts a desperate, heroic defensive struggle.",
      attackers: "The Free Folk (Wildlings)",
      defenders: "The Night's Watch",
      attackerLeaders: "Mance Rayder, Tormund Giantsbane, Styr (Magnar of Thenn)",
      defenderLeaders: "Jon Snow, Ser Alliser Thorne, Grenn, Pyp",
      outcome: "Defenders Hold; Night's Watch Victory",
      casualties: "Heavy Wildling casualties; severe depletion of the Night's Watch garrison",
      historicalImpact:
        "Preserved the integrity of the Wall, established Jon Snow as a legendary leader, and set the stage for Stannis Baratheon's timely northern intervention.",
      themeColor: "var(--color-stark-grey)",
    },
    {
      id: "hardhome",
      name: "Massacre at Hardhome",
      significance:
        "Jon Snow and Tormund Giantsbane travel to the Wildling settlement of Hardhome to evacuate the Free Folk before the dead arrive. As they are boarding the ships, the Night King launches an overwhelming assault with tens of thousands of wights, resulting in a horrifying massacre that demonstrates the true strength of the dead.",
      attackers: "The Army of the Dead",
      defenders: "Night's Watch & Free Folk Coalition",
      attackerLeaders: "The Night King, White Walker Generals",
      defenderLeaders: "Jon Snow, Tormund Giantsbane, Karsi (Chieftainess)",
      outcome: "Wight Victory; Massacre of the Living",
      casualties: "Over 5,000 Wildlings slaughtered and instantly resurrected into the Night King's army",
      historicalImpact:
        "Forced the living to witness the catastrophic scale of the supernatural threat, proved that Valyrian steel can shatter White Walkers, and swelled the Night King's ranks.",
      themeColor: "var(--color-ice)",
    },
    {
      id: "bastards",
      name: "Battle of the Bastards",
      significance:
        "A brutal, blood-drenched clash for the dominance of the North. Jon Snow gathers a ragtag army of Wildlings and minor houses to reclaim Winterfell from Ramsay Bolton. Ramsay outmaneuvers Jon, surrounding the loyalists in a lethal crushing shield wall. At the brink of total slaughter, Sansa Stark arrives with the Knights of the Vale.",
      attackers: "House Stark loyalists & Free Folk",
      defenders: "House Bolton & Northern Allies",
      attackerLeaders: "Jon Snow, Tormund Giantsbane, Wun Wun the Giant",
      defenderLeaders: "Ramsay Bolton, Harald Karstark, Smalljon Umber",
      outcome: "Decisive Stark Victory; House Bolton Extinct",
      casualties: "Stark forces suffer heavy losses (~3,000); Bolton army completely annihilated",
      historicalImpact:
        "Ended Bolton rule over the North, restored House Stark to Winterfell, and culminated in Jon Snow being crowned King in the North by the unified lords.",
      themeColor: "var(--color-stark-grey)",
    },
    {
      id: "long-night",
      name: "The Battle of Winterfell (Long Night)",
      significance:
        "The ultimate clash between the living and the dead. The combined armies of Daenerys Targaryen and House Stark construct a defensive ring around Winterfell. The Night King unleashes a blinding supernatural blizzard and an endless tide of wights, culminating in a desperate, last-ditch stand at the Heart Tree.",
      attackers: "The Army of the Dead",
      defenders: "The Living Coalition (Starks, Targaryens, Valyrian Allies)",
      attackerLeaders: "The Night King, White Walker Generals, Undead Viserion",
      defenderLeaders: "Jon Snow, Daenerys Targaryen, Jorah Mormont, Theon Greyjoy, Arya Stark",
      outcome: "Decisive Victory for the Living; Army of the Dead Destroyed",
      casualties: "Catastrophic; Dothraki, Unsullied, and northern armies suffer over 60% casualties",
      historicalImpact:
        "Saved humanity from absolute extinction, destroyed the entire White Walker threat, and claimed the lives of numerous legendary heroes (Jorah, Theon, Melisandre).",
      themeColor: "var(--color-ice)",
    },
    {
      id: "fall-kings-landing",
      name: "The Fall of King's Landing",
      significance:
        "The final siege of the war. Daenerys Targaryen bypasses Cersei Lannister's defensive structures, destroying the Iron Fleet and Scorpions on Drogon. Although the Lannister garrison rings the bells of surrender, Daenerys descends into absolute grief and madness, unleashing a devastating storm of flame that incinerates the capital.",
      attackers: "House Targaryen & Northern Allies",
      defenders: "House Lannister, Golden Company & Iron Fleet",
      attackerLeaders: "Daenerys Targaryen, Jon Snow, Grey Worm",
      defenderLeaders: "Queen Cersei Lannister, Euron Greyjoy, Harry Strickland",
      outcome: "Pyrrhic Targaryen Victory; Destruction of the Capital",
      casualties: "Thousands of innocent civilians incinerated; total destruction of Lannister garrison",
      historicalImpact:
        "Decimated the capital, resulted in the tragic deaths of Cersei and Jaime Lannister, and marked Daenerys' tragic transition into the Mad Queen.",
      themeColor: "var(--color-crimson)",
    },
  ];

  const [activeBt, setActiveBt] = useState<BattleInfo>(battles[0]);

  return (
    <section
      id="iconic-battles"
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
            Military Chronicles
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
            ICONIC BATTLES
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

        {/* Dynamic Split Layout */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "0.7fr 1.3fr",
            gap: "48px",
          }}
          className="battles-layout"
        >
          {/* Left Column: Battle List */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {battles.map((bt) => {
              const isActive = activeBt.id === bt.id;
              return (
                <button
                  key={bt.id}
                  onClick={() => setActiveBt(bt)}
                  className="clickable battle-select-btn"
                  style={{
                    fontFamily: "var(--font-cinzel)",
                    fontSize: "0.85rem",
                    letterSpacing: "0.1em",
                    color: isActive ? "var(--color-gold-bright)" : "var(--text-muted)",
                    backgroundColor: isActive ? "rgba(197, 168, 128, 0.05)" : "rgba(10, 10, 9, 0.6)",
                    border: isActive
                      ? `1.5px solid ${bt.themeColor}`
                      : "1px solid rgba(197, 168, 128, 0.15)",
                    padding: "20px 24px",
                    borderRadius: "2px",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "all 0.3s cubic-bezier(0.25, 1, 0.5, 1)",
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    boxShadow: isActive ? `0 0 15px ${bt.themeColor}15` : "none",
                  }}
                >
                  <Sword size={16} style={{ color: isActive ? bt.themeColor : "var(--color-bronze)" }} />
                  {bt.name}
                </button>
              );
            })}
          </div>

          {/* Right Column: Detailed Battle Logs */}
          <div style={{ position: "relative" }}>
            <div
              className="cinematic-card"
              style={{
                padding: "48px",
                border: `1.5px solid ${activeBt.themeColor}33`,
                boxShadow: `0 0 20px ${activeBt.themeColor}15`,
                backgroundColor: "rgba(10, 10, 9, 0.75)",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                position: "relative",
              }}
            >
              {/* Gold corners */}
              <div className="gold-embossed-border" />
              <div className="metal-corner corner-tl" />
              <div className="metal-corner corner-tr" />
              <div className="metal-corner corner-bl" />
              <div className="metal-corner corner-br" />

              {/* Top Section: Overview */}
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "8px",
                  }}
                >
                  <Sword size={16} style={{ color: activeBt.themeColor }} />
                  <span
                    style={{
                      fontFamily: "var(--font-cinzel)",
                      fontSize: "0.7rem",
                      letterSpacing: "0.2em",
                      color: activeBt.themeColor,
                      fontWeight: 600,
                    }}
                  >
                    HISTORICAL STRATEGIC LOG
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: "var(--font-cinzel-deco)",
                    fontSize: "2.2rem",
                    color: "var(--text-light)",
                    marginBottom: "20px",
                  }}
                >
                  {activeBt.name}
                </h3>

                <p
                  style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: "0.95rem",
                    lineHeight: "1.75",
                    color: "rgba(245, 246, 248, 0.8)",
                    marginBottom: "32px",
                  }}
                >
                  {activeBt.significance}
                </p>

                {/* Faction & Leaders Grid */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "24px",
                    backgroundColor: "rgba(5, 5, 5, 0.45)",
                    padding: "24px",
                    borderRadius: "2px",
                    border: "1px solid rgba(197, 168, 128, 0.1)",
                    marginBottom: "32px",
                  }}
                >
                  {/* Attackers */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <span
                      style={{
                        fontFamily: "var(--font-cinzel)",
                        fontSize: "0.6rem",
                        letterSpacing: "0.15em",
                        color: "var(--text-muted)",
                      }}
                    >
                      ATTACKING FORCES
                    </span>
                    <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-light)" }}>
                      {activeBt.attackers}
                    </span>
                    <span style={{ fontSize: "0.75rem", fontStyle: "italic", color: "var(--color-gold-bright)" }}>
                      Leaders: {activeBt.attackerLeaders}
                    </span>
                  </div>

                  {/* Defenders */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <span
                      style={{
                        fontFamily: "var(--font-cinzel)",
                        fontSize: "0.6rem",
                        letterSpacing: "0.15em",
                        color: "var(--text-muted)",
                      }}
                    >
                      DEFENDING FORCES
                    </span>
                    <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-light)" }}>
                      {activeBt.defenders}
                    </span>
                    <span style={{ fontSize: "0.75rem", fontStyle: "italic", color: "var(--color-gold-bright)" }}>
                      Leaders: {activeBt.defenderLeaders}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Section: Outcome & Impact */}
              <div style={{ borderTop: "1px solid rgba(197, 168, 128, 0.12)", paddingTop: "28px" }}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "32px",
                  }}
                >
                  {/* Outcome */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                      <Award size={14} style={{ color: "var(--color-gold)" }} />
                      <span style={{ fontFamily: "var(--font-cinzel)", fontSize: "0.65rem", letterSpacing: "0.1em", color: "var(--color-gold)" }}>
                        BATTLE OUTCOME
                      </span>
                    </div>
                    <span style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-light)" }}>
                      {activeBt.outcome}
                    </span>
                    <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "4px" }}>
                      {activeBt.casualties}
                    </span>
                  </div>

                  {/* Historical Significance */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                      <ShieldAlert size={14} style={{ color: "var(--color-gold)" }} />
                      <span style={{ fontFamily: "var(--font-cinzel)", fontSize: "0.65rem", letterSpacing: "0.1em", color: "var(--color-gold)" }}>
                        HISTORICAL SIGNIFICANCE
                      </span>
                    </div>
                    <span style={{ fontSize: "0.85rem", lineHeight: "1.5", color: "rgba(245, 246, 248, 0.75)" }}>
                      {activeBt.historicalImpact}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .battle-select-btn:hover {
          color: var(--color-gold-bright) !important;
          border-color: var(--color-gold) !important;
          transform: translateX(4px);
        }

        @media (max-width: 900px) {
          .battles-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
