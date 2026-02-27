"use client";


import { UserCard } from "@/components/UserCart";
import Link from "next/link";

interface User {
  id?: string;
  name: string;
  instagram: string;
  whatsapp?: string;
  is_friend: boolean;
  created_at?: string;
}

interface ListPageLayoutProps {
  type: "friends" | "enemies";
  users: User[];
  loading?: boolean;
}

/**
 * ListPageLayout
 *
 * Shared layout for /friends and /enemies pages.
 * Handles its own header, empty states, and loading skeleton.
 *
 * Usage (in your page component):
 *   <ListPageLayout type="friends" users={users} loading={loading} />
 */
export function ListPageLayout({ type, users, loading = false }: ListPageLayoutProps) {
  const isFriends = type === "friends";

  return (
    <>
      <style>{layoutStyles}</style>

      <div className="list-page">

        {/* ── HEADER ── */}
        <header className="list-header">
          <nav className="list-nav">
            <Link href="/" className="nav-back">
              ← Curtain
            </Link>
            <div className="nav-tabs">
              <Link
                href="/friends"
                className={`nav-tab ${isFriends ? "nav-tab--active nav-tab--friend" : ""}`}
              >
                ◆ Brothers
              </Link>
              <Link
                href="/enemies"
                className={`nav-tab ${!isFriends ? "nav-tab--active nav-tab--enemy" : ""}`}
              >
                ○ Boring
              </Link>
            </div>
          </nav>

          <div className="list-hero">
            <span className={`list-hero__tag ${isFriends ? "tag--friend" : "tag--enemy"}`}>
              {isFriends ? "Resonance Confirmed" : "No Resonance"}
            </span>
            <h1 className={`list-hero__title ${isFriends ? "title--friend" : "title--enemy"}`}>
              {isFriends ? "MY BROTHERS" : "BORING PEOPLE"}
            </h1>
            <p className="list-hero__count">
              {loading ? "—" : users.length} sorcerer{users.length !== 1 ? "s" : ""}
            </p>
          </div>

          <div className="list-divider" />
        </header>

        {/* ── CONTENT ── */}
        <main className="list-content">
          {loading ? (
            <div className="list-skeletons">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="skeleton-card" style={{ animationDelay: `${i * 0.08}s` }} />
              ))}
            </div>
          ) : users.length === 0 ? (
            <div className="list-empty">
              <span className="empty-icon">{isFriends ? "⚡" : "💤"}</span>
              <p className="empty-title">
                {isFriends ? "No brothers yet." : "No boring people yet."}
              </p>
              <p className="empty-sub">
                {isFriends
                  ? "Send some sorcerers through the curtain."
                  : "Everyone has good taste so far."}
              </p>
              <Link href="/" className="empty-cta">
                Open the Curtain →
              </Link>
            </div>
          ) : (
            <div className="list-grid">
              {users.map((u, i) => (
                <UserCard key={u.id ?? i} user={u} isFriend={isFriends} />
              ))}
            </div>
          )}
        </main>
      </div>
    </>
  );
}

const layoutStyles = `
/* Page shell */
.list-page {
  position: relative;
  z-index: 1;
  min-height: 100vh;
  max-width: 680px;
  margin: 0 auto;
  padding: 0 1.25rem 4rem;
}

/* ── Nav ── */
.list-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.75rem 0 0;
  gap: 1rem;
}

.nav-back {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text3);
  text-decoration: none;
  transition: color 0.2s;
}
.nav-back:hover { color: var(--text); }

.nav-tabs {
  display: flex;
  gap: 0.25rem;
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: 100px;
  padding: 0.25rem;
  transition: background 0.7s, border-color 0.7s;
}

.nav-tab {
  padding: 0.4rem 1rem;
  border-radius: 100px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--text3);
  transition: all 0.2s;
}
.nav-tab:hover { color: var(--text); }
.nav-tab--active { color: var(--text) !important; background: var(--surface); box-shadow: 0 1px 4px var(--shadow); }
.nav-tab--friend.nav-tab--active { color: var(--friend) !important; }
.nav-tab--enemy.nav-tab--active  { color: var(--enemy) !important; }

/* ── Hero ── */
.list-hero {
  padding: 3rem 0 2rem;
}

.list-hero__tag {
  display: inline-block;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  padding: 0.35rem 0.9rem;
  border-radius: 100px;
  margin-bottom: 1rem;
}
.tag--friend {
  background: color-mix(in srgb, var(--friend) 10%, transparent);
  color: var(--friend);
  border: 1px solid color-mix(in srgb, var(--friend) 22%, transparent);
}
.tag--enemy {
  background: color-mix(in srgb, var(--enemy) 8%, transparent);
  color: var(--enemy);
  border: 1px solid color-mix(in srgb, var(--enemy) 18%, transparent);
}

.list-hero__title {
  font-family: var(--font-display);
  font-size: clamp(3.5rem, 12vw, 6rem);
  letter-spacing: 0.06em;
  line-height: 1;
  transition: color 0.7s;
}
.title--friend { color: var(--friend); }
.title--enemy  { color: var(--text3); }

.list-hero__count {
  font-size: 0.8rem;
  color: var(--text3);
  margin-top: 0.75rem;
  font-weight: 500;
}

.list-divider {
  height: 1px;
  background: var(--border);
  margin-bottom: 2rem;
  transition: background 0.7s;
}

/* ── Grid ── */
.list-content { animation: pageIn 0.5s var(--ease-out) both; }

@keyframes pageIn {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

.list-grid {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

/* ── Skeletons ── */
.list-skeletons {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.skeleton-card {
  height: 72px;
  border-radius: 16px;
  background: var(--bg2);
  border: 1px solid var(--border);
  animation: shimmer 1.5s ease-in-out infinite;
  opacity: 0;
  animation-name: shimmer, cardFadeIn;
  animation-duration: 1.5s, 0.4s;
  animation-timing-function: ease-in-out, var(--ease-out);
  animation-iteration-count: infinite, 1;
  animation-fill-mode: normal, forwards;
}

@keyframes shimmer {
  0%, 100% { opacity: 0.4; }
  50%       { opacity: 0.8; }
}

@keyframes cardFadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ── Empty state ── */
.list-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 5rem 2rem;
  gap: 0.5rem;
  animation: pageIn 0.5s var(--ease-out) both;
}

.empty-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.empty-title {
  font-family: var(--font-display);
  font-size: 1.8rem;
  letter-spacing: 0.06em;
  color: var(--text);
}

.empty-sub {
  font-size: 0.85rem;
  color: var(--text3);
  max-width: 280px;
  line-height: 1.5;
  margin-top: 0.25rem;
}

.empty-cta {
  margin-top: 1.5rem;
  padding: 0.75rem 1.75rem;
  border-radius: 100px;
  background: var(--text);
  color: var(--bg);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  text-decoration: none;
  transition: transform 0.2s, box-shadow 0.2s;
}
.empty-cta:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px var(--shadow-lg);
}
`;