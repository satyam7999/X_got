"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Shield, Quote, Calendar, Star, Award, X, Sparkles } from "lucide-react";

interface CharacterInfo {
  name: string;
  title: string;
  house: string;
  description: string;
  famousQuote: string;
  keyEvents: string[];
  role: string;
  symbol: string;
}

export default function CharacterDatabase() {
  const characters: CharacterInfo[] = [
    {
      name: "Jon Snow",
      title: "King in the North",
      house: "Stark / Targaryen",
      description:
        "Raised as the illegitimate bastard son of Lord Eddard Stark, Jon Snow joins the Night's Watch to protect the realms of men. Through extreme trials, he is chosen as Lord Commander, successfully unites the Free Folk with the Northern lords, and leads the defense against the White Walkers, eventually discovering that he is the legitimate heir to the Targaryen dynasty.",
      famousQuote: "The Long Night is coming, and the dead come with it.",
      keyEvents: [
        "Joined the Night's Watch & went beyond the Wall",
        "Elected Lord Commander of the Night's Watch",
        "Assassinated by mutineers and resurrected by Melisandre",
        "Fought Ramsay Bolton in the Battle of the Bastards",
        "Crowned King in the North at Winterfell",
        "Discovered true heritage as Aegon Targaryen",
      ],
      role: "Commander & Savior",
      symbol: "🐺❄️",
    },
    {
      name: "Daenerys Targaryen",
      title: "Mother of Dragons",
      house: "Targaryen",
      description:
        "The last surviving heir of the Targaryen dynasty who begins her journey in exile, sold into marriage. Through sheer grit, she hatches three dragons, liberates millions of slaves across Essos, builds an unstoppable coalition, and wages a campaign to reclaim the Iron Throne, ending in absolute flame.",
      famousQuote: "I will take what is mine with fire and blood.",
      keyEvents: [
        "Survived the funeral pyre and hatched three dragons",
        "Conquered Astapor, Yunkai, and Meereen (Slaver Cities)",
        "Acquired the Unsullied and united the Dothraki Khallasar",
        "Sailed to Westeros to establish base at Dragonstone",
        "Fought the Night King in the Great War at Winterfell",
        "Conquered King's Landing, burning the city to ash",
      ],
      role: "Liberator & Conqueror",
      symbol: "🐉🔥",
    },
    {
      name: "Tyrion Lannister",
      title: "The Imp",
      house: "Lannister",
      description:
        "Undervalued by his father and sister due to dwarfism, Tyrion Lannister relies on his extraordinary intellect, quick wit, and deep reading to navigate the deadly politics of King's Landing. He acts as Hand of the King, survives numerous trials, escapes death, and eventually becomes Hand of the Queen to Daenerys Targaryen.",
      famousQuote: "A mind needs books like a sword needs a whetstone, if it is to keep its edge.",
      keyEvents: [
        "Defended King's Landing at the Battle of the Blackwater",
        "Falsely accused of Joffrey's murder and stood trial by combat",
        "Shot his father Tywin Lannister with a crossbow and escaped",
        "Traveled across Essos and met Daenerys Targaryen",
        "Appointed Hand of the Queen to Daenerys Targaryen",
        "Named Hand of the King to Bran Stark",
      ],
      role: "Strategic Diplomat",
      symbol: "🦁🍷",
    },
    {
      name: "Arya Stark",
      title: "No One",
      house: "Stark",
      description:
        "Refusing the traditional path of a lady, Arya Stark trains in swordsmanship. After witnessing her father's execution, she survives years of tragedy, travels to Braavos to join the mysterious Faceless Men, becomes a deadly assassin, and returns to Westeros to cross names off her death list.",
      famousQuote: "Leave one wolf alive and the sheep are never safe.",
      keyEvents: [
        "Trained under Syrio Forel in Water Dancing",
        "Acquired the iron coin and traveled to the House of Black and White",
        "Blinded as punishment, then mastered the arts of the Faceless Men",
        "Returned to Westeros and assassinated Walder Frey",
        "Defeated the Night King in the Battle of Winterfell",
        "Sailed west of Westeros to map the unknown seas",
      ],
      role: "Silent Assassin",
      symbol: "🐺🗡️",
    },
    {
      name: "Sansa Stark",
      title: "Lady of Winterfell",
      house: "Stark",
      description:
        "Beginning her journey as a naive noble girl who dreams of songs and chivalry, Sansa Stark survives years of psychological torment under Cersei Lannister, Joffrey Baratheon, and Ramsay Bolton. She learns the art of political intrigue, eventually outmaneuvering her captors to become a brilliant ruler.",
      famousQuote: "The lone wolf dies, but the pack survives.",
      keyEvents: [
        "Held captive by the Lannisters after Ned Stark's death",
        "Smuggled out of King's Landing by Petyr Baelish",
        "Forced to marry Ramsay Bolton and escaped Winterfell",
        "Secured the Knights of the Vale in the Battle of the Bastards",
        "Executed Petyr Baelish for treason and murder",
        "Crowned Queen in the North, making it an independent kingdom",
      ],
      role: "Resilient Ruler",
      symbol: "🐺👑",
    },
    {
      name: "Cersei Lannister",
      title: "Queen of the Seven Kingdoms",
      house: "Lannister",
      description:
        "One of the most ambitious, protective, and ruthless political figures in Westeros. Cersei Lannister is fiercely devoted to her three children and will commit any atrocity to protect them and secure Lannister dominance, eventually crowning herself the first ruling Queen on the Iron Throne.",
      famousQuote: "When you play the game of thrones, you win or you die. There is no middle ground.",
      keyEvents: [
        "Conspired to assassinate her husband, King Robert Baratheon",
        "Ruled as Queen Regent during Joffrey and Tommen's reigns",
        "Forced to undergo the Walk of Atonement by the High Sparrow",
        "Destroyed the Sept of Baelor using caches of wildfire",
        "Crowned herself Queen of the Seven Kingdoms",
        "Perished beneath the Red Keep during the Fall of King's Landing",
      ],
      role: "Ruthless Monarch",
      symbol: "🦁👑",
    },
    {
      name: "Jaime Lannister",
      title: "The Kingslayer",
      house: "Lannister",
      description:
        "A legendary knight of the Kingsguard who broke his vow by killing the Mad King Aerys II to save the capital. Initially arrogant and controversial, Jaime undergoes a profound transformation after losing his sword-hand, struggling with honor, incestuous love for his twin sister Cersei, and his moral duty.",
      famousQuote: "The things I do for love.",
      keyEvents: [
        "Slew the Mad King to prevent the wildfire destruction of the city",
        "Captured by Robb Stark at the Battle of the Whispering Wood",
        "Had his sword-hand chopped off by Locke's soldiers",
        "Trained to fight with his left hand under Bronn",
        "Fought alongside the living at the Battle of Winterfell",
        "Died alongside Cersei in the collapse of the Red Keep",
      ],
      role: "Tragic Swordsman",
      symbol: "🦁🛡️",
    },
    {
      name: "Bran Stark",
      title: "The Three-Eyed Raven",
      house: "Stark",
      description:
        "Paralyzed after being pushed from a tower by Jaime Lannister, Bran Stark discovers extraordinary magical abilities. Guided by dreams, he travels beyond the Wall to train under the ancient Three-Eyed Raven, eventually inheriting his powers, giving him total vision over all of human history and memory.",
      famousQuote: "He has never been good, and he has never been kind. He is just old.",
      keyEvents: [
        "Crippled from falling off a Winterfell tower",
        "Began experiencing green dreams and warging into Summer and Hodor",
        "Traveled beyond the Wall to find the Three-Eyed Raven",
        "Learned history of the White Walkers' creation",
        "Became the new Three-Eyed Raven and returned to Winterfell",
        "Chosen by the Great Council to be Bran the Broken, Lord of the Six Kingdoms",
      ],
      role: "Historian & Monarch",
      symbol: "🐺👁️",
    },
    {
      name: "The Night King",
      title: "Leader of the White Walkers",
      house: "None (White Walkers)",
      description:
        "An ancient supernatural threat created by the Children of the Forest during the Dawn Age to defend their lands from the First Men. Armed with powerful ice magic, he leads the army of the dead to wipe out all of human history and memory.",
      famousQuote: "...", // Silent but terrifying
      keyEvents: [
        "Created by the Children of the Forest using dragonglass",
        "Led the White Walkers during the first Long Night",
        "Attacked the cave of the Three-Eyed Raven",
        "Slew and resurrected Daenerys' dragon, Viserion",
        "Destroyed Eastwatch-by-the-Sea and breached the Wall",
        "Slain by Arya Stark with Valyrian steel during the Battle of Winterfell",
      ],
      role: "Ancient Threat",
      symbol: "❄️💀",
    },
  ];

  const [selectedChar, setSelectedChar] = useState<CharacterInfo | null>(null);
  const [filterHouse, setFilterHouse] = useState<string>("All");
  const [searchTerm, setSearchTerm] = useState<string>("All"); // filter state or search keyword

  const housesList = ["All", "Stark", "Lannister", "Targaryen"];

  const filteredCharacters = characters.filter((c) => {
    if (filterHouse === "All") return true;
    if (filterHouse === "Stark") return c.house.includes("Stark");
    if (filterHouse === "Lannister") return c.house.includes("Lannister");
    if (filterHouse === "Targaryen") return c.house.includes("Targaryen");
    return true;
  });

  return (
    <section
      id="character-database"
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
            Westeros Dossiers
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
            CHARACTER DATABASE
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

        {/* Filters Toolbar */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "16px",
            marginBottom: "48px",
            flexWrap: "wrap",
          }}
        >
          {housesList.map((h) => (
            <button
              key={h}
              onClick={() => setFilterHouse(h)}
              className="clickable filter-btn"
              style={{
                fontFamily: "var(--font-cinzel)",
                fontSize: "0.75rem",
                letterSpacing: "0.1em",
                color: filterHouse === h ? "var(--color-gold-bright)" : "var(--text-muted)",
                backgroundColor: "rgba(10, 10, 9, 0.6)",
                border:
                  filterHouse === h
                    ? "1px solid var(--color-gold)"
                    : "1px solid rgba(197, 168, 128, 0.1)",
                padding: "10px 20px",
                borderRadius: "20px",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            >
              {h === "All" ? "ALL FACTIONS" : `HOUSE ${h.toUpperCase()}`}
            </button>
          ))}
        </div>

        {/* Character Card Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "32px",
          }}
        >
          {filteredCharacters.map((char, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.6 }}
              onClick={() => setSelectedChar(char)}
              className="cinematic-card clickable character-card"
              style={{
                padding: "32px",
                cursor: "pointer",
                backgroundColor: "rgba(10, 10, 9, 0.75)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: "360px",
              }}
            >
              <div className="gold-embossed-border" />
              
              {/* Card Top */}
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "16px",
                  }}
                >
                  <span style={{ fontSize: "1.8rem" }}>{char.symbol}</span>
                  <span
                    style={{
                      fontFamily: "var(--font-cinzel)",
                      fontSize: "0.6rem",
                      letterSpacing: "0.15em",
                      color: "var(--color-bronze)",
                      border: "1px solid rgba(197, 168, 128, 0.2)",
                      padding: "2px 8px",
                      borderRadius: "2px",
                    }}
                  >
                    {char.role.toUpperCase()}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: "var(--font-cinzel)",
                    fontSize: "1.35rem",
                    letterSpacing: "0.05em",
                    color: "var(--text-light)",
                    marginBottom: "4px",
                  }}
                >
                  {char.name}
                </h3>

                <span
                  style={{
                    fontFamily: "var(--font-cinzel)",
                    fontSize: "0.75rem",
                    color: "var(--color-gold)",
                    letterSpacing: "0.1em",
                    display: "block",
                    marginBottom: "16px",
                  }}
                >
                  {char.title}
                </span>

                <p
                  style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: "0.85rem",
                    color: "var(--text-muted)",
                    lineHeight: "1.6",
                    display: "-webkit-box",
                    WebkitLineClamp: 4,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {char.description}
                </p>
              </div>

              {/* Card Quote Bottom */}
              {char.famousQuote && char.famousQuote !== "..." && (
                <div
                  style={{
                    borderTop: "1px solid rgba(197, 168, 128, 0.1)",
                    paddingTop: "16px",
                    marginTop: "20px",
                    display: "flex",
                    gap: "8px",
                  }}
                >
                  <Quote size={14} style={{ color: "var(--color-bronze)", flexShrink: 0 }} />
                  <span
                    style={{
                      fontFamily: "var(--font-cinzel)",
                      fontStyle: "italic",
                      fontSize: "0.75rem",
                      color: "var(--color-gold-bright)",
                      lineHeight: "1.4",
                    }}
                  >
                    &ldquo;{char.famousQuote}&rdquo;
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Cinematic Dossier Modal Overlay */}
        <AnimatePresence>
          {selectedChar && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                backgroundColor: "rgba(3, 3, 3, 0.92)",
                backdropFilter: "blur(8px)",
                zIndex: 1000,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "24px",
              }}
            >
              {/* Modal Card */}
              <motion.div
                initial={{ scale: 0.95, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 30 }}
                transition={{ type: "spring", damping: 25, stiffness: 150 }}
                className="cinematic-card"
                style={{
                  width: "100%",
                  maxWidth: "750px",
                  maxHeight: "85vh",
                  overflowY: "auto",
                  backgroundColor: "var(--bg-card-dark)",
                  padding: "48px",
                  position: "relative",
                }}
              >
                {/* Borders */}
                <div className="gold-embossed-border" />
                <div className="metal-corner corner-tl" />
                <div className="metal-corner corner-tr" />
                <div className="metal-corner corner-bl" />
                <div className="metal-corner corner-br" />

                {/* Close Button */}
                <button
                  onClick={() => setSelectedChar(null)}
                  style={{
                    position: "absolute",
                    top: "24px",
                    right: "24px",
                    backgroundColor: "transparent",
                    border: "none",
                    cursor: "pointer",
                    color: "var(--color-gold)",
                    padding: "4px",
                    zIndex: 10,
                  }}
                  className="clickable"
                >
                  <X size={24} />
                </button>

                {/* Dossier Content */}
                <div>
                  {/* Header Details */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "16px",
                      marginBottom: "16px",
                    }}
                  >
                    <span style={{ fontSize: "2.8rem" }}>{selectedChar.symbol}</span>
                    <div>
                      <span
                        style={{
                          fontFamily: "var(--font-cinzel)",
                          fontSize: "0.75rem",
                          letterSpacing: "0.2em",
                          color: "var(--color-gold)",
                          fontWeight: 600,
                        }}
                      >
                        {selectedChar.house.toUpperCase()} ALLIANCE
                      </span>
                      <h3
                        style={{
                          fontFamily: "var(--font-cinzel-deco)",
                          fontSize: "2rem",
                          color: "var(--text-light)",
                          margin: 0,
                        }}
                      >
                        {selectedChar.name}
                      </h3>
                      <span
                        style={{
                          fontFamily: "var(--font-cinzel)",
                          fontSize: "0.85rem",
                          color: "var(--color-gold-bright)",
                          letterSpacing: "0.1em",
                        }}
                      >
                        {selectedChar.title}
                      </span>
                    </div>
                  </div>

                  {/* Divider */}
                  <div
                    style={{
                      width: "100%",
                      height: "1px",
                      backgroundColor: "rgba(197, 168, 128, 0.15)",
                      marginBottom: "24px",
                    }}
                  />

                  {/* About Dossier */}
                  <div style={{ marginBottom: "32px" }}>
                    <p
                      style={{
                        fontFamily: "var(--font-inter)",
                        fontSize: "0.95rem",
                        color: "rgba(245, 246, 248, 0.85)",
                        lineHeight: "1.8",
                      }}
                    >
                      {selectedChar.description}
                    </p>
                  </div>

                  {/* Famous Quote Block */}
                  {selectedChar.famousQuote && selectedChar.famousQuote !== "..." && (
                    <div
                      style={{
                        backgroundColor: "rgba(5, 5, 5, 0.55)",
                        borderLeft: "3px solid var(--color-gold)",
                        padding: "20px 24px",
                        marginBottom: "36px",
                        display: "flex",
                        gap: "12px",
                      }}
                    >
                      <Quote size={20} style={{ color: "var(--color-bronze)", flexShrink: 0 }} />
                      <p
                        style={{
                          fontFamily: "var(--font-cinzel)",
                          fontStyle: "italic",
                          fontSize: "0.95rem",
                          color: "var(--color-gold-bright)",
                          lineHeight: "1.5",
                          margin: 0,
                        }}
                      >
                        &ldquo;{selectedChar.famousQuote}&rdquo;
                      </p>
                    </div>
                  )}

                  {/* Interactive Timeline Event Log */}
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        marginBottom: "20px",
                      }}
                    >
                      <Calendar size={16} style={{ color: "var(--color-gold)" }} />
                      <h4
                        style={{
                          fontFamily: "var(--font-cinzel)",
                          fontSize: "0.85rem",
                          letterSpacing: "0.15em",
                          color: "var(--color-gold)",
                          margin: 0,
                        }}
                      >
                        KEY LIFE EVENTS & CHRONICLES
                      </h4>
                    </div>

                    <div
                      style={{
                        position: "relative",
                        paddingLeft: "24px",
                        borderLeft: "1.5px dashed rgba(197, 168, 128, 0.2)",
                        display: "flex",
                        flexDirection: "column",
                        gap: "20px",
                      }}
                    >
                      {selectedChar.keyEvents.map((evt, idx) => (
                        <div key={idx} style={{ position: "relative" }}>
                          {/* Chrono dot */}
                          <div
                            style={{
                              position: "absolute",
                              left: "-31px",
                              top: "6px",
                              width: "12px",
                              height: "12px",
                              borderRadius: "50%",
                              backgroundColor: "var(--color-gold)",
                              border: "2px solid var(--bg-card-dark)",
                              boxShadow: "0 0 5px var(--color-gold)",
                            }}
                          />
                          <span
                            style={{
                              fontFamily: "var(--font-inter)",
                              fontSize: "0.9rem",
                              color: "rgba(245, 246, 248, 0.75)",
                              lineHeight: "1.5",
                            }}
                          >
                            {evt}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style jsx global>{`
        /* Filter Button states */
        .filter-btn:hover {
          border-color: var(--color-gold) !important;
          color: var(--color-gold-bright) !important;
        }

        /* Character card states */
        .character-card:hover {
          border-color: rgba(197, 168, 128, 0.45) !important;
          box-shadow: var(--gold-glow), 0 15px 40px rgba(0, 0, 0, 0.8) !important;
        }

        /* Customize scrollbars inside the modal */
        ::-webkit-scrollbar-thumb {
          background-color: var(--color-bronze);
        }
      `}</style>
    </section>
  );
}
