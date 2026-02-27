"use client";

/**
 * PageBackground
 * Renders the ambient gradient orbs behind every page.
 * Place inside your layout, behind all content (z-index: 0).
 *
 * Usage:
 *   <PageBackground />
 */
export function PageBackground() {
  return (
    <div
      aria-hidden
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden",
      }}
    >
      {/* Top-right warm orb */}
      <div
        style={{
          position: "absolute",
          top: "-10%",
          right: "-5%",
          width: "45vw",
          height: "45vw",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(200,80,42,0.08) 0%, transparent 70%)",
          filter: "blur(80px)",
          transition: "background 0.7s cubic-bezier(0.16,1,0.3,1)",
        }}
        className="bg-orb-warm"
      />
      {/* Bottom-left cool orb */}
      <div
        style={{
          position: "absolute",
          bottom: "-10%",
          left: "-5%",
          width: "40vw",
          height: "40vw",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(45,106,79,0.07) 0%, transparent 70%)",
          filter: "blur(80px)",
          transition: "background 0.7s cubic-bezier(0.16,1,0.3,1)",
        }}
        className="bg-orb-cool"
      />

      <style>{`
        body.dark .bg-orb-warm {
          background: radial-gradient(circle, rgba(139,124,246,0.12) 0%, transparent 70%) !important;
          width: 55vw !important;
          height: 55vw !important;
        }
        body.dark .bg-orb-cool {
          background: radial-gradient(circle, rgba(236,72,153,0.08) 0%, transparent 70%) !important;
        }
      `}</style>
    </div>
  );
}