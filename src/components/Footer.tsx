"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        backgroundColor: "#080807",
        borderTop: "1px solid rgba(197, 168, 128, 0.15)",
        position: "relative",
        padding: "64px 4% 32px 4%",
        color: "var(--text-muted)",
        zIndex: 5,
        overflow: "hidden",
      }}
    >
      {/* Decorative Gold Embossed Line */}
      <div
        style={{
          position: "absolute",
          top: "8px",
          left: "8px",
          right: "8px",
          height: "1px",
          borderTop: "1px dashed rgba(197, 168, 128, 0.2)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "48px",
          marginBottom: "48px",
        }}
      >
        {/* Brand Block */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div>
            <h3
              style={{
                fontFamily: "var(--font-cinzel-deco)",
                fontSize: "1.2rem",
                letterSpacing: "0.15em",
                color: "var(--color-gold-bright)",
                margin: 0,
              }}
            >
              GAME OF THRONES
            </h3>
            <span
              style={{
                fontFamily: "var(--font-cinzel)",
                fontSize: "0.6rem",
                letterSpacing: "0.3em",
                color: "var(--color-bronze)",
              }}
            >
              DIGITAL ARCHIVE
            </span>
          </div>

          <p
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: "0.85rem",
              lineHeight: "1.7",
              color: "rgba(245, 246, 248, 0.6)",
            }}
          >
            Explore the vast lore, houses, histories, timelines, and conflicts
            of George R. R. Martin&apos;s fantastical world. An unofficial tribute
            designed with honor and flame.
          </p>

          <div
            style={{
              fontFamily: "var(--font-cinzel)",
              fontSize: "0.75rem",
              letterSpacing: "0.2em",
              color: "var(--color-gold)",
              marginTop: "8px",
              paddingLeft: "12px",
              borderLeft: "2px solid var(--color-bronze)",
            }}
          >
            VALAR MORGHULIS.<br />
            <span style={{ color: "rgba(245, 246, 248, 0.4)" }}>VALAR DOHAERIS.</span>
          </div>
        </div>

        {/* Column 1 - Explore */}
        <div>
          <h4
            style={{
              fontFamily: "var(--font-cinzel)",
              fontSize: "0.85rem",
              letterSpacing: "0.15em",
              color: "var(--color-gold)",
              marginBottom: "20px",
              textTransform: "uppercase",
            }}
          >
            Encyclopedia
          </h4>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              fontSize: "0.85rem",
            }}
          >
            <li>
              <a href="#westeros-map" className="footer-link">
                Westeros Blueprint
              </a>
            </li>
            <li>
              <a href="#great-houses" className="footer-link">
                Noble Houses
              </a>
            </li>
            <li>
              <a href="#character-database" className="footer-link">
                Character Profiles
              </a>
            </li>
            <li>
              <a href="#relationship-network" className="footer-link">
                Intrigue & Relationships
              </a>
            </li>
          </ul>
        </div>

        {/* Column 2 - Lore */}
        <div>
          <h4
            style={{
              fontFamily: "var(--font-cinzel)",
              fontSize: "0.85rem",
              letterSpacing: "0.15em",
              color: "var(--color-gold)",
              marginBottom: "20px",
              textTransform: "uppercase",
            }}
          >
            Chronicles
          </h4>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              fontSize: "0.85rem",
            }}
          >
            <li>
              <a href="#dragon-showcase" className="footer-link">
                Draconic Archives
              </a>
            </li>
            <li>
              <a href="#iconic-battles" className="footer-link">
                Military Conflicts
              </a>
            </li>
            <li>
              <a href="#timeline" className="footer-link">
                Chronological Timeline
              </a>
            </li>
            <li>
              <a href="#quote-board" className="footer-link">
                Memorable Quotes
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3 - Centerpiece */}
        <div>
          <h4
            style={{
              fontFamily: "var(--font-cinzel)",
              fontSize: "0.85rem",
              letterSpacing: "0.15em",
              color: "var(--color-gold)",
              marginBottom: "20px",
              textTransform: "uppercase",
            }}
          >
            Power Seat
          </h4>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              fontSize: "0.85rem",
            }}
          >
            <li>
              <a href="#iron-throne" className="footer-link">
                The Iron Throne 3D
              </a>
            </li>
            <li>
              <span style={{ color: "rgba(245, 246, 248, 0.4)" }}>
                HBO-inspired Aesthetics
              </span>
            </li>
            <li>
              <span style={{ color: "rgba(245, 246, 248, 0.4)" }}>
                Awwwards-quality Crafting
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Dividers & Copyright */}
      <div
        style={{
          borderTop: "1px solid rgba(197, 168, 128, 0.1)",
          paddingTop: "24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "16px",
          fontSize: "0.75rem",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <p>
          &copy; {currentYear} GOT Encyclopedia. Built using Next.js 15 &
          Vanilla CSS.
        </p>

        <p
          style={{
            fontFamily: "var(--font-cinzel)",
            letterSpacing: "0.1em",
            color: "var(--color-gold)",
          }}
        >
          WINTER IS COMING.
        </p>
      </div>

      <style jsx global>{`
        .footer-link {
          color: rgba(245, 246, 248, 0.6) !important;
          transition: all 0.3s ease;
        }
        .footer-link:hover {
          color: var(--color-gold-bright) !important;
          padding-left: 4px;
          text-shadow: var(--gold-glow);
        }
      `}</style>
    </footer>
  );
}
