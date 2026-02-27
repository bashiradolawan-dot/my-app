"use client";

import { useState } from "react";
import { supabase } from "@/utils/supabase.utils";
import { DomainExpansionOverlay } from "@/components/DomainExpansion";
import { PageBackground } from "@/components/PageBackground";
import { useRouter } from "next/navigation";

// ─── TYPES ────────────────────────────────────────────────
type Step = "info" | "quiz";

// ─── STYLES ───────────────────────────────────────────────
const pageStyles = `
/* ── Info Card ── */
.info-card {
  width: 100%;
  max-width: 440px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 24px;
  padding: 2.5rem;
  box-shadow: 0 4px 24px var(--shadow);
  animation: stepSlideUp 0.6s cubic-bezier(0.16,1,0.3,1) forwards;
  transition: background 0.7s, border-color 0.7s, box-shadow 0.7s;
}

.info-eyebrow {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.35em;
  text-transform: uppercase;
  color: var(--text3);
  margin-bottom: 1.5rem;
}
.info-eyebrow::before {
  content: '';
  display: block;
  width: 24px;
  height: 1px;
  background: var(--text3);
}

.info-title {
  font-family: var(--font-display);
  font-size: clamp(2.8rem, 8vw, 3.8rem);
  line-height: 0.95;
  letter-spacing: 0.05em;
  color: var(--text);
  margin-bottom: 0.5rem;
  transition: color 0.7s;
}

.info-sub {
  font-size: 0.85rem;
  color: var(--text2);
  margin-bottom: 2rem;
  line-height: 1.5;
}

.input-group {
  position: relative;
  margin-bottom: 0.75rem;
}

.input-icon {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text3);
  font-size: 0.85rem;
  font-weight: 700;
  pointer-events: none;
  transition: color 0.3s;
}

.input-field {
  width: 100%;
  padding: 1rem 1rem 1rem 3.5rem;
  border-radius: 14px;
  border: 1.5px solid var(--border);
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-body);
  font-size: 0.95rem;
  font-weight: 500;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s, background 0.7s, color 0.7s;
}
.input-field:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 12%, transparent);
}
.input-field::placeholder { color: var(--text3); }

.btn-primary {
  width: 100%;
  padding: 1rem;
  margin-top: 0.5rem;
  border-radius: 14px;
  background: var(--text);
  color: var(--bg);
  border: none;
  font-family: var(--font-display);
  font-size: 1.2rem;
  letter-spacing: 0.1em;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: transform 0.15s, box-shadow 0.2s, background 0.7s, color 0.7s;
}
.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px var(--shadow-lg);
}
.btn-primary:active:not(:disabled) { transform: scale(0.98); }
.btn-primary:disabled { opacity: 0.3; cursor: not-allowed; }
.btn-primary::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.08) 50%, transparent 60%);
  transform: translateX(-100%);
  transition: transform 0.5s;
}
.btn-primary:hover:not(:disabled)::after { transform: translateX(100%); }

/* ── Quiz Card ── */
.quiz-card {
  width: 100%;
  max-width: 480px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 4px 24px var(--shadow);
  animation: stepSlideIn 0.5s cubic-bezier(0.16,1,0.3,1) forwards;
  transition: background 0.7s, border-color 0.7s;
}

.quiz-challenge {
  padding: 1.5rem 2rem;
  border-bottom: 1px solid var(--border);
  position: relative;
}
.quiz-challenge::before {
  content: '';
  position: absolute;
  left: 0; top: 0; bottom: 0;
  width: 4px;
  background: var(--accent2);
  border-radius: 0 2px 2px 0;
}
.quiz-from {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--accent2);
  margin-bottom: 0.5rem;
}
.quiz-question {
  font-style: italic;
  font-size: 1.05rem;
  font-weight: 500;
  color: var(--text);
  line-height: 1.4;
  transition: color 0.7s;
}

.quiz-section {
  padding: 1.5rem 2rem;
  border-bottom: 1px solid var(--border);
  transition: border-color 0.7s;
}
.quiz-section-label {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--text3);
  margin-bottom: 0.85rem;
}

.quiz-option {
  display: block;
  width: 100%;
  padding: 0.9rem 1.25rem;
  border-radius: 12px;
  border: 1.5px solid var(--border);
  background: transparent;
  color: var(--text2);
  font-family: var(--font-body);
  font-size: 0.9rem;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  margin-bottom: 0.5rem;
  position: relative;
  transition: all 0.2s;
}
.quiz-option:last-child { margin-bottom: 0; }
.quiz-option:hover { border-color: var(--text); color: var(--text); transform: translateX(4px); }
.quiz-option.selected {
  border-color: var(--accent);
  background: color-mix(in srgb, var(--accent) 8%, transparent);
  color: var(--text);
  font-weight: 700;
}
.quiz-option.selected::after {
  content: '✓';
  position: absolute;
  right: 1.2rem;
  top: 50%;
  transform: translateY(-50%);
  font-size: 0.85rem;
  color: var(--accent);
}

.quiz-row { display: flex; gap: 0.5rem; }
.quiz-option.half { flex: 1; text-align: center; }

.quiz-actions {
  padding: 1.5rem 2rem;
  display: flex;
  gap: 0.75rem;
}
.btn-back {
  padding: 1rem 1.2rem;
  border-radius: 12px;
  border: 1.5px solid var(--border);
  background: transparent;
  color: var(--text2);
  font-family: var(--font-body);
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.2s, background 0.7s;
}
.btn-back:hover { background: var(--bg2); color: var(--text); }

.btn-confirm {
  flex: 1;
  padding: 1rem;
  border-radius: 12px;
  border: none;
  background: var(--text);
  color: var(--bg);
  font-family: var(--font-display);
  font-size: 1.1rem;
  letter-spacing: 0.1em;
  cursor: pointer;
  transition: all 0.2s, background 0.7s, color 0.7s;
}
.btn-confirm:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 6px 20px var(--shadow-lg); }
.btn-confirm:disabled { opacity: 0.3; cursor: not-allowed; }

/* ── Page shell ── */
.page-shell {
  position: relative;
  z-index: 1;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
}

/* ── Step transitions ── */
@keyframes stepSlideUp {
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes stepSlideIn {
  from { opacity: 0; transform: translateX(40px); }
  to   { opacity: 1; transform: translateX(0); }
}
`;

// ─── COMPONENT ────────────────────────────────────────────
export default function Home() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("info");

  // Same state shape as your original
  const [formData, setFormData] = useState({ name: "", instagram: "", whatsapp: "" });
  const [q1, setQ1] = useState("");
  const [q2, setQ2] = useState("");
  const [showDomain, setShowDomain] = useState(false);

  // ── Same logic as original, just triggers domain overlay instead of setStep('charging')
  const handleCheckFriendship = async () => {
    const isCorrect = q1 === "tall-big-ass" && q2 === "no";
    setShowDomain(true); // triggers DomainExpansionOverlay

    // Save to Supabase (same as original)
    try {
      await supabase.from("users").insert([
        {
          name: formData.name,
          instagram: formData.instagram,
          whatsapp: formData.whatsapp,
          is_friend: isCorrect,
        },
      ]);
    } catch (err) {
      console.error("Save failed:", err);
    }
  };

  // Called when domain animation finishes (~3.8s)
  const handleDomainComplete = () => {
    setShowDomain(false);
    router.push(q1 === "tall-big-ass" && q2 === "no" ? "/friends" : "/enemies");
  };

  return (
    <>
      <style>{pageStyles}</style>

      {/* Ambient background orbs */}
      <PageBackground />

      {/* Domain Expansion overlay — handles body.dark switch automatically */}
      {showDomain && <DomainExpansionOverlay onComplete={handleDomainComplete} />}

      <div className="page-shell">

        {/* ── STEP 1: IDENTIFY SOUL ── */}
        {step === "info" && (
          <div className="info-card">
            <div className="info-eyebrow">Bvash friendship app</div>
            <h1 className="info-title">IDENTIFY<br />YOUR SOUL</h1>
            <p className="info-sub">Register your cursed energy signature before entering.</p>

            <div className="input-group">
              <span className="input-icon">名</span>
              <input
                className="input-field"
                placeholder="Sorcerer Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="input-group">
              <span className="input-icon">@</span>
              <input
                className="input-field"
                placeholder="Instagram Handle"
                value={formData.instagram}
                onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
              />
            </div>

            <button
              className="btn-primary"
              onClick={() => { if (formData.name && formData.instagram) setStep("quiz"); }}
              disabled={!formData.name || !formData.instagram}
            >
              REVEAL YOUR TYPE →
            </button>
          </div>
        )}

        {/* ── STEP 2: TODO TEST ── */}
        {step === "quiz" && (
          <div className="quiz-card">
            <div className="quiz-challenge">
              <div className="quiz-from">Aoi Todo Challenges You</div>
              <p className="quiz-question">
                "I'll ask you one thing...{" "}
                <strong>WHAT KIND OF WOMAN IS YOUR TYPE?!</strong>"
              </p>
            </div>

            <div className="quiz-section">
              <div className="quiz-section-label">Your Answer</div>
              {[
                { id: "tall-big-ass",   label: "Tall woman with a big ass" },
                { id: "fair-big-boobs", label: "Fair woman with big boobs" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  className={`quiz-option ${q1 === opt.id ? "selected" : ""}`}
                  onClick={() => setQ1(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="quiz-section">
              <div className="quiz-section-label">Relationship Status</div>
              <div className="quiz-row">
                {[
                  { id: "no",  label: "Single" },
                  { id: "yes", label: "In a Relationship" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    className={`quiz-option half ${q2 === opt.id ? "selected" : ""}`}
                    onClick={() => setQ2(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="quiz-actions">
              <button className="btn-back" onClick={() => setStep("info")}>
                ← Back
              </button>
              <button
                className="btn-confirm"
                onClick={handleCheckFriendship}
                disabled={!q1 || !q2}
              >
                CONFIRM RESONANCE
              </button>
            </div>
          </div>
        )}

      </div>
    </>
  );
}