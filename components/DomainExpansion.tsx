"use client";

import { useEffect, useState } from "react";

interface DomainExpansionProps {
  /** Called when the animation finishes (~3.8s) */
  onComplete: () => void;
}

/**
 * DomainExpansionOverlay
 *
 * Full-screen animated overlay that:
 *  1. Starts in light theme
 *  2. Bursts ripple rings + particles
 *  3. Flips body to dark mode (adds `body.dark`)
 *  4. Calls onComplete when done
 *
 * Usage:
 *   const [expanding, setExpanding] = useState(false);
 *   {expanding && <DomainExpansionOverlay onComplete={() => { setExpanding(false); ... }} />}
 */
export function DomainExpansionOverlay({ onComplete }: DomainExpansionProps) {
  const [phase, setPhase] = useState<"light" | "expanding" | "dark">("light");
  const [ringCycle, setRingCycle] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => {
      setPhase("expanding");
      document.body.classList.add("dark");
    }, 600);
    const t2 = setTimeout(() => setPhase("dark"), 1200);
    const t3 = setTimeout(onComplete, 3800);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onComplete]);

  // Re-fire ring animation every 400ms while expanding
  useEffect(() => {
    if (phase !== "expanding") return;
    const id = setInterval(() => setRingCycle((k) => k + 1), 400);
    setTimeout(() => clearInterval(id), 1600);
  }, [phase]);

  const isDark = phase === "dark";

  // Random scattered particles
  const particles = Array.from({ length: 20 }, (_, i) => ({
    x: 30 + Math.random() * 40,
    y: 30 + Math.random() * 40,
    angle: (i / 20) * Math.PI * 2,
    speed: 60 + Math.random() * 80,
    delay: Math.random() * 0.5,
  }));

  return (
    <>
      <style>{domainStyles}</style>

      <div
        className="domain-overlay"
        style={{ background: isDark ? "#06060A" : "var(--bg)" }}
      >
        {/* Particle burst */}
        {phase === "expanding" && (
          <div className="domain-particles" aria-hidden>
            {particles.map((p, i) => (
              <div
                key={i}
                className="domain-particle"
                style={{
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  "--tx": `${Math.cos(p.angle) * p.speed}px`,
                  "--ty": `${Math.sin(p.angle) * p.speed}px`,
                  animationDelay: `${p.delay}s`,
                } as React.CSSProperties}
              />
            ))}
          </div>
        )}

        {/* Ripple rings */}
        <div className="domain-rings" aria-hidden>
          {[0, 1, 2, 3].map((n) => (
            <div
              key={`${ringCycle}-${n}`}
              className={`domain-ring ${isDark ? "glow" : ""}`}
              style={{
                width:  `${80 + n * 40}px`,
                height: `${80 + n * 40}px`,
                animationDelay: `${n * 0.2}s`,
                animationDuration: isDark ? "1.5s" : "1.2s",
                animationIterationCount: isDark ? "infinite" : "1",
              }}
            />
          ))}

          {/* Core dot */}
          <div className={`domain-core ${isDark ? "glow" : ""}`} />
        </div>

        {/* Text */}
        <h2 className={`domain-title ${isDark ? "glow" : ""}`}>
          DOMAIN<br />EXPANSION
        </h2>
        <p className={`domain-sub ${isDark ? "glow" : ""}`}>
          Self‑Embodiment of Perfection
        </p>
      </div>
    </>
  );
}

const domainStyles = `
.domain-overlay {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: background 0.8s cubic-bezier(0.16,1,0.3,1);
}

.domain-particles {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.domain-particle {
  position: absolute;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: var(--accent);
  animation: particleFly 2s ease-out forwards;
}

@keyframes particleFly {
  0%   { transform: translate(0,0) scale(1); opacity: 1; }
  100% { transform: translate(var(--tx), var(--ty)) scale(0); opacity: 0; }
}

.domain-rings {
  position: relative;
  width: 200px;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.domain-ring {
  position: absolute;
  border-radius: 50%;
  border: 2px solid var(--text);
  opacity: 0;
  animation: ringExpand 1.2s ease-out forwards;
  transition: border-color 0.5s;
}
.domain-ring.glow {
  border-color: #8B7CF6;
  box-shadow: 0 0 12px rgba(139,124,246,0.4);
}

@keyframes ringExpand {
  0%   { transform: scale(0.2); opacity: 0.9; }
  100% { transform: scale(1);   opacity: 0; }
}

.domain-core {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: var(--text);
  position: relative;
  z-index: 2;
  animation: corePulse 0.8s ease-in-out infinite alternate;
  transition: background 0.5s, box-shadow 0.5s;
}
.domain-core.glow {
  background: #8B7CF6;
  box-shadow: 0 0 40px rgba(139,124,246,0.8), 0 0 80px rgba(139,124,246,0.3);
}

@keyframes corePulse {
  from { transform: scale(1); }
  to   { transform: scale(1.15); }
}

.domain-title {
  font-family: var(--font-display);
  font-size: clamp(2.5rem, 8vw, 5rem);
  letter-spacing: 0.1em;
  text-align: center;
  line-height: 1;
  margin-top: 2rem;
  color: var(--text);
  transition: color 0.5s;
}
.domain-title.glow { color: #F0EEF8; }

.domain-sub {
  font-family: var(--font-body);
  font-size: 0.68rem;
  letter-spacing: 0.4em;
  text-transform: uppercase;
  color: var(--text3);
  margin-top: 0.75rem;
  animation: subPulse 1.5s ease-in-out infinite;
  transition: color 0.5s;
}
.domain-sub.glow { color: #8B7CF6; }

@keyframes subPulse {
  0%, 100% { opacity: 0.5; }
  50%       { opacity: 1; }
}
`;