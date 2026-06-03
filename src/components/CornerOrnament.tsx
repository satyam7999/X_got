import React from "react";

interface CornerOrnamentProps {
  position: "tl" | "tr" | "bl" | "br";
}

// Celtic Corner Ornament for Manuscript and Cinematic Panels
export const CornerOrnament = ({ position }: CornerOrnamentProps) => {
  const rotation = {
    tl: "rotate(0deg)",
    tr: "rotate(90deg)",
    bl: "rotate(-90deg)",
    br: "rotate(180deg)",
  }[position];

  return (
    <div
      style={{
        position: "absolute",
        top: position.includes("t") ? "14px" : "auto",
        bottom: position.includes("b") ? "14px" : "auto",
        left: position.includes("l") ? "14px" : "auto",
        right: position.includes("r") ? "14px" : "auto",
        width: "36px",
        height: "36px",
        transform: rotation,
        pointerEvents: "none",
        zIndex: 5,
        opacity: 0.75,
        color: "var(--color-gold)",
        transition: "all 0.5s ease",
      }}
      className="corner-ornament"
    >
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M 0,0 L 40,0" strokeWidth="2.5" />
        <path d="M 0,0 L 0,40" strokeWidth="2.5" />
        <path d="M 5,5 L 25,5" strokeWidth="1.2" strokeDasharray="2 1" />
        <path d="M 5,5 L 5,25" strokeWidth="1.2" strokeDasharray="2 1" />
        <path d="M 10,10 C 14,10 14,14 10,14 C 6,14 6,10 10,10" />
        <path d="M 14,14 C 18,14 18,18 14,18 C 10,18 10,14 14,14" />
        <circle cx="26" cy="26" r="2" fill="currentColor" />
      </svg>
    </div>
  );
};
