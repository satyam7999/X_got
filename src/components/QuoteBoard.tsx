"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, Play, Square, MessageSquare, Volume2, Sparkles } from "lucide-react";

interface QuoteInfo {
  text: string;
  character: string;
  context: string;
  house: string;
  symbol: string;
}

export default function QuoteBoard() {
  const quotes: QuoteInfo[] = [
    {
      text: "Winter is coming.",
      character: "Eddard Stark / House Stark",
      context:
        "The warning motto of House Stark, representing vigilance, resilience, and the cold reality of life in the North, reminding all that dark times always return.",
      house: "Stark",
      symbol: "🐺",
    },
    {
      text: "When you play the game of thrones, you win or you die. There is no middle ground.",
      character: "Cersei Lannister",
      context:
        "Spoken coldly to Eddard Stark in the Red Keep godswood, warning him that his excessive honor and trust will lead to his absolute destruction.",
      house: "Lannister",
      symbol: "🦁",
    },
    {
      text: "A Lannister always pays his debts.",
      character: "Tyrion Lannister / House Lannister",
      context:
        "The famous Lannister cautionary promise, used to bribe captors, secure alliances, or warn enemies of a certain, crushing retribution.",
      house: "Lannister",
      symbol: "🦁",
    },
    {
      text: "Dracarys.",
      character: "Daenerys Targaryen",
      context:
        "High Valyrian command for 'Dragonfire'. Spoken to Drogon, famously ordering him to incinerate Kraznys, the cruel slave master of Astapor.",
      house: "Targaryen",
      symbol: "🐉",
    },
    {
      text: "Chaos isn't a pit. Chaos is a ladder.",
      character: "Petyr Baelish (Littlefinger)",
      context:
        "Delivered to Lord Varys in the Iron Throne room, explaining his philosophy of capitalizing on warfare and instability to climb the social ladder of power.",
      house: "None",
      symbol: "🦅",
    },
    {
      text: "What do we say to the Lord of Death? Not today.",
      character: "Arya Stark / Syrio Forel",
      context:
        "The sword lesson taught by water dancer Syrio Forel to Arya Stark in King's Landing, which later inspires her to vanquish the Night King at Winterfell.",
      house: "Stark",
      symbol: "🗡️",
    },
  ];

  const [playingIdx, setPlayingIdx] = useState<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timeoutRef = useRef<any>(null);

  // Play synthesized Web Audio sweep effect representing the "voice playback"
  const playVoiceSynthesis = (idx: number) => {
    try {
      if (playingIdx !== null) {
        stopVoiceSynthesis();
      }

      setPlayingIdx(idx);

      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;

      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      // Master output gain node
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0, ctx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.1);
      masterGain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 1.2);
      masterGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 3.0);
      masterGain.connect(ctx.destination);

      // Ominous resonant low drone (vocal hum)
      const drone = ctx.createOscillator();
      drone.type = "sawtooth";
      drone.frequency.setValueAtTime(98.0, ctx.currentTime); // G2 note

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = "bandpass";
      bandpass.frequency.setValueAtTime(150, ctx.currentTime);
      bandpass.Q.setValueAtTime(1.5, ctx.currentTime);

      drone.connect(bandpass);
      bandpass.connect(masterGain);
      drone.start();

      // Whispering wind sweep effect
      const bufferSize = ctx.sampleRate * 3; // 3 seconds
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1; // White noise
      }

      const noiseNode = ctx.createBufferSource();
      noiseNode.buffer = buffer;

      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = "bandpass";
      noiseFilter.frequency.setValueAtTime(400, ctx.currentTime);
      noiseFilter.frequency.exponentialRampToValueAtTime(1800, ctx.currentTime + 1.5);
      noiseFilter.Q.setValueAtTime(1.2, ctx.currentTime);

      noiseNode.connect(noiseFilter);
      noiseFilter.connect(masterGain);
      noiseNode.start();

      // Autostop playing states
      timeoutRef.current = setTimeout(() => {
        setPlayingIdx((current) => (current === idx ? null : current));
        try {
          drone.stop();
        } catch (e) {}
        try {
          if (ctx && ctx.state !== "closed") {
            ctx.close();
          }
        } catch (e) {}
        timeoutRef.current = null;
      }, 3100);
    } catch (e) {
      console.error("Audio synth voice play failed:", e);
    }
  };

  const stopVoiceSynthesis = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setPlayingIdx(null);
    if (audioCtxRef.current) {
      try {
        if (audioCtxRef.current.state !== "closed") {
          audioCtxRef.current.close();
        }
      } catch (e) {}
      audioCtxRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (audioCtxRef.current) {
        try {
          if (audioCtxRef.current.state !== "closed") {
            audioCtxRef.current.close();
          }
        } catch (e) {}
      }
    };
  }, []);

  return (
    <section
      id="quote-board"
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
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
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
            Sacred Calligraphy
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
            FAMOUS LORE QUOTES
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

        {/* Quotes Callout Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "36px",
          }}
        >
          {quotes.map((q, idx) => {
            const isPlaying = playingIdx === idx;
            return (
              <motion.div
                key={idx}
                className="cinematic-card clickable"
                style={{
                  padding: "36px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  backgroundColor: "rgba(10, 10, 9, 0.8)",
                  border: isPlaying
                    ? "1px solid var(--color-gold)"
                    : "1px solid rgba(197, 168, 128, 0.15)",
                  boxShadow: isPlaying ? "var(--gold-glow)" : "none",
                  minHeight: "340px",
                  position: "relative",
                }}
              >
                {/* Gold emboss details */}
                <div className="gold-embossed-border" />
                <div className="metal-corner corner-tl" />
                <div className="metal-corner corner-tr" />
                <div className="metal-corner corner-bl" />
                <div className="metal-corner corner-br" />

                {/* Card Top: Text calligraphy */}
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: "20px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span style={{ fontSize: "1.5rem" }}>{q.symbol}</span>
                      <span
                        style={{
                          fontFamily: "var(--font-cinzel)",
                          fontSize: "0.75rem",
                          letterSpacing: "0.15em",
                          color: "var(--color-gold)",
                          fontWeight: 600,
                        }}
                      >
                        {q.character.split(" / ")[0]}
                      </span>
                    </div>
                    <Quote size={20} style={{ color: "var(--color-bronze)", opacity: 0.5 }} />
                  </div>

                  <p
                    style={{
                      fontFamily: "var(--font-cinzel)",
                      fontSize: "1.25rem",
                      lineHeight: "1.5",
                      color: "var(--text-light)",
                      letterSpacing: "0.02em",
                      marginBottom: "16px",
                      textShadow: isPlaying ? "0 0 10px rgba(197,168,128,0.3)" : "none",
                    }}
                  >
                    &ldquo;{q.text}&rdquo;
                  </p>
                </div>

                {/* Card Bottom: Context & Voice trigger */}
                <div>
                  {/* Playback soundwave visualizer */}
                  {isPlaying && (
                    <div className="visual-playback-waves active-voice-playing" style={{ marginBottom: "16px" }}>
                      <span className="wave-line" />
                      <span className="wave-line" />
                      <span className="wave-line" />
                      <span className="wave-line" />
                      <span className="wave-line" />
                      <span className="wave-line" />
                      <span className="wave-line" />
                    </div>
                  )}

                  {/* Context explanation details */}
                  <div
                    style={{
                      display: "flex",
                      gap: "8px",
                      marginBottom: "20px",
                      backgroundColor: "rgba(5, 5, 5, 0.45)",
                      padding: "12px",
                      borderRadius: "2px",
                      border: "1px solid rgba(197, 168, 128, 0.05)",
                    }}
                  >
                    <MessageSquare size={12} style={{ color: "var(--color-bronze)", flexShrink: 0, marginTop: "2px" }} />
                    <span
                      style={{
                        fontFamily: "var(--font-inter)",
                        fontSize: "0.75rem",
                        color: "var(--text-muted)",
                        lineHeight: "1.5",
                      }}
                    >
                      {q.context}
                    </span>
                  </div>

                  {/* Interactive Button */}
                  <button
                    onClick={() => (isPlaying ? stopVoiceSynthesis() : playVoiceSynthesis(idx))}
                    className="clickable"
                    style={{
                      width: "100%",
                      padding: "12px",
                      backgroundColor: isPlaying ? "var(--color-gold)" : "transparent",
                      border: "1px solid var(--color-gold)",
                      borderRadius: "2px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
                      fontFamily: "var(--font-cinzel)",
                      fontSize: "0.7rem",
                      letterSpacing: "0.15em",
                      color: isPlaying ? "var(--bg-obsidian)" : "var(--color-gold-bright)",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      transition: "all 0.3s ease",
                    }}
                  >
                    {isPlaying ? (
                      <>
                        <Square size={12} fill="var(--bg-obsidian)" />
                        STOP ECHO
                      </>
                    ) : (
                      <>
                        <Volume2 size={12} />
                        PLAYBACK ECHO
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
