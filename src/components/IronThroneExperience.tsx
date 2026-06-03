"use client";

import { useEffect, useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { Shield, Sparkles, AlertOctagon, HelpCircle } from "lucide-react";
import * as THREE from "three";

// 3D Particles Throne Scene
function ThroneParticles() {
  const pointsRef = useRef<THREE.Points | null>(null);
  const [coords, setCoords] = useState<Float32Array | null>(null);

  // Generate coordinates that map to a majestic abstract sword throne silhouette in 3D space
  useEffect(() => {
    const particleCount = 2800;
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const idx = i * 3;
      // We will place particles mathematically to create a high-back throne shape
      const u = Math.random();
      
      if (u < 0.3) {
        // 1. The High Back of the Throne (tall vertical columns representing swords pointing up)
        const angle = (Math.random() * 0.4 - 0.2) * Math.PI; // fan shape
        const radius = Math.random() * 2.2 + 0.6;
        positions[idx] = Math.sin(angle) * radius;
        positions[idx + 1] = Math.cos(angle) * radius + 0.2; // vertical height
        positions[idx + 2] = -0.4 + (Math.random() * 0.2 - 0.1); // shallow depth
      } else if (u < 0.75) {
        // 2. The Seat and Armrests (lower wider pedestal)
        const theta = Math.random() * Math.PI;
        const radius = Math.random() * 0.85 + 0.15;
        positions[idx] = Math.cos(theta) * radius * 1.3;
        positions[idx + 1] = (Math.random() * 0.55 - 0.5) * 1.1; // seat height
        positions[idx + 2] = Math.sin(theta) * radius - 0.2;
      } else {
        // 3. Fanning sword blades base (radial spikes spreading at bottom)
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 1.6 + 0.8;
        positions[idx] = Math.cos(angle) * radius;
        positions[idx + 1] = -0.7 - Math.random() * 0.15; // base ground
        positions[idx + 2] = Math.sin(angle) * radius;
      }
    }

    setCoords(positions);
  }, []);

  const elapsedTimeRef = useRef(0);

  // Animate particles in real-time, responding slowly to mouse/time
  useFrame((state, delta) => {
    const points = pointsRef.current;
    if (!points) return;

    elapsedTimeRef.current += delta;
    const elapsedTime = elapsedTimeRef.current;

    // Slow rotation
    points.rotation.y = elapsedTime * 0.08;
    
    // Subtle breathing vertical oscillation
    points.position.y = Math.sin(elapsedTime * 0.5) * 0.08;

    // Listen to mouse pointer positions in three.js coordinates
    const mouseX = state.pointer.x * 0.8;
    const mouseY = state.pointer.y * 0.6;
    
    // Magnetic pull toward mouse
    points.rotation.x = THREE.MathUtils.lerp(points.rotation.x, mouseY * 0.4, 0.05);
    points.rotation.z = THREE.MathUtils.lerp(points.rotation.z, -mouseX * 0.4, 0.05);
  });

  if (!coords) return null;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[coords, 3]}
        />
      </bufferGeometry>
      {/* Shimmering gold particles */}
      <PointMaterial
        transparent
        color="#f0d6b2"
        size={0.038}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function IronThroneExperience() {
  const [webGlSupported, setWebGlSupported] = useState(true);

  // Detect WebGL support in browser
  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const support = !!(
        window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
      );
      setWebGlSupported(support);
    } catch (e) {
      setWebGlSupported(false);
    }
  }, []);

  return (
    <section
      id="iron-throne"
      style={{
        padding: "100px 4%",
        backgroundColor: "var(--bg-obsidian)",
        position: "relative",
        zIndex: 5,
        height: "100vh",
        width: "100vw",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        borderBottom: "1px solid rgba(197, 168, 128, 0.15)",
      }}
    >
      {/* Moving Ambient Clouds / Shading */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundImage: "radial-gradient(circle at center, rgba(197, 168, 128, 0.05) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Grid container */}
      <div
        style={{
          maxWidth: "1200px",
          width: "100%",
          height: "100%",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "48px",
          alignItems: "center",
          position: "relative",
          zIndex: 5,
        }}
        className="throne-split-grid"
      >
        {/* Left Column: Intrepid narrative logs */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "8px",
              }}
            >
              <Sparkles size={16} style={{ color: "var(--color-gold)" }} />
              <span
                style={{
                  fontFamily: "var(--font-cinzel)",
                  fontSize: "0.75rem",
                  letterSpacing: "0.25em",
                  color: "var(--color-gold)",
                  fontWeight: 600,
                }}
              >
                THE SEAT OF KINGS
              </span>
            </div>

            <h2
              style={{
                fontFamily: "var(--font-cinzel-deco)",
                fontSize: "3.2rem",
                lineHeight: "1.1",
                letterSpacing: "0.05em",
                color: "var(--text-light)",
                marginBottom: "20px",
              }}
            >
              THE IRON THRONE
            </h2>
            <div
              style={{
                width: "60px",
                height: "1.5px",
                backgroundColor: "var(--color-gold)",
                marginBottom: "24px",
              }}
            />
          </div>

          <p
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: "1rem",
              lineHeight: "1.8",
              color: "rgba(245, 246, 248, 0.85)",
            }}
          >
            Forged by Aegon the Conqueror using the breath of Balerion the Black Dread,
            the Iron Throne is constructed from a thousand melted, jagged swords of his
            vanquished enemies. It is a sharp, uncomfortable seat—designed as a caution
            that a true ruler should never sit easily.
          </p>

          <p
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: "0.95rem",
              lineHeight: "1.8",
              color: "var(--text-muted)",
            }}
          >
            Our WebGL centerpiece maps over 2,800 gold-lit nodes representing the
            converging sword alignments. Hover your cursor across the canvas on the right
            to project real-time physical magnetic attractions and shift the lighting of
            the constellation throne.
          </p>

          {/* Interactive Info Board */}
          <div
            style={{
              border: "1px dashed rgba(197, 168, 128, 0.2)",
              backgroundColor: "rgba(10, 10, 9, 0.6)",
              padding: "20px 24px",
              borderRadius: "2px",
              display: "flex",
              alignItems: "flex-start",
              gap: "12px",
              marginTop: "16px",
            }}
          >
            <Shield size={18} style={{ color: "var(--color-gold)", flexShrink: 0, marginTop: "2px" }} />
            <div>
              <span
                style={{
                  fontFamily: "var(--font-cinzel)",
                  fontSize: "0.75rem",
                  letterSpacing: "0.15em",
                  color: "var(--color-gold-bright)",
                  display: "block",
                  marginBottom: "4px",
                  fontWeight: 600,
                }}
              >
                INTERACTIVE PHYSICS TRIGGER
              </span>
              <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", lineHeight: "1.5" }}>
                Drifting your cursor across the WebGL particles canvas changes the focal
                orbit and tilts the depth axis of the swords.
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: WebGL Interactive Throne Canvas */}
        <div
          style={{
            height: "550px",
            position: "relative",
            width: "100%",
            borderRadius: "4px",
            border: "1px solid rgba(197, 168, 128, 0.15)",
            boxShadow: "0 20px 50px rgba(0,0,0,0.8)",
            backgroundColor: "#030303",
          }}
          className="throne-canvas-holder clickable"
        >
          {/* Compass grid backing aesthetics */}
          <div
            style={{
              position: "absolute",
              top: "16px",
              left: "16px",
              color: "rgba(197, 168, 128, 0.35)",
              fontSize: "0.6rem",
              fontFamily: "var(--font-cinzel)",
              letterSpacing: "0.1em",
              zIndex: 10,
            }}
          >
            WEBGL PROJECTION MATRIX
          </div>

          <div className="gold-embossed-border" />

          {/* Canvas or Fallback */}
          {webGlSupported ? (
            <Canvas camera={{ position: [0, 0, 3.5], fov: 45 }} style={{ width: "100%", height: "100%" }}>
              <ambientLight intensity={0.4} />
              <pointLight position={[5, 5, 5]} intensity={0.8} />
              <ThroneParticles />
            </Canvas>
          ) : (
            /* Elegant vector fallback if WebGL is disabled */
            <div
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "24px",
                textAlign: "center",
              }}
            >
              <AlertOctagon size={48} style={{ color: "var(--color-bronze)", marginBottom: "16px" }} />
              <h3
                style={{
                  fontFamily: "var(--font-cinzel)",
                  fontSize: "1.1rem",
                  color: "var(--color-gold-bright)",
                  marginBottom: "8px",
                }}
              >
                WEBGL ACCELERATION OPTION
              </h3>
              <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", maxWidth: "340px" }}>
                Enable hardware WebGL acceleration in your browser preferences to load the
                live 3D interactive sword-throne particle shader model.
              </p>
            </div>
          )}
        </div>
      </div>

      <style jsx global>{`
        @media (max-width: 900px) {
          .throne-split-grid {
            grid-template-columns: 1fr !important;
            padding: 40px 16px !important;
          }
          .throne-canvas-holder {
            height: 400px !important;
          }
        }
      `}</style>
    </section>
  );
}
