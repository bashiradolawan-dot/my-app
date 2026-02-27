"use client";

/**
 * UserCard
 *
 * Displays a single sorcerer's info.
 * Accepts the raw Supabase user row + isFriend flag.
 *
 * Usage:
 *   <UserCard user={u} isFriend={true} index={0} />
 */

interface User {
  id?: string;
  name: string;
  instagram: string;
  whatsapp?: string;
  is_friend: boolean;
  created_at?: string;
}

interface UserCardProps {
  user: User;
  isFriend: boolean;
  /** Stagger delay index (0-based) */
  index?: number;
}

export function UserCard({ user, isFriend, index = 0 }: UserCardProps) {
  return (
    <>
      <style>{cardStyles}</style>
      <div
        className={`user-card ${isFriend ? "user-card--friend" : "user-card--enemy"}`}
        style={{ animationDelay: `${index * 0.07}s` }}
      >
        <div className="user-card__avatar">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div className="user-card__body">
          <p className="user-card__name">{user.name}</p>
          <p className="user-card__handle">@{user.instagram}</p>
        </div>
        {isFriend ? (
          <span className="user-card__badge user-card__badge--friend">Brother</span>
        ) : (
          <span className="user-card__badge user-card__badge--enemy">Lacks Taste</span>
        )}
      </div>
    </>
  );
}

const cardStyles = `
.user-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.25rem;
  border-radius: 16px;
  border: 1px solid transparent;
  opacity: 0;
  animation: cardFadeIn 0.5s var(--ease-out) forwards;
  transition: border-color 0.2s, transform 0.2s, filter 0.3s;
  cursor: default;
}

@keyframes cardFadeIn {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}

.user-card--friend {
  background: color-mix(in srgb, var(--friend) 5%, transparent);
  border-color: color-mix(in srgb, var(--friend) 15%, transparent);
}
.user-card--friend:hover {
  border-color: var(--friend);
  transform: translateX(4px);
}

.user-card--enemy {
  background: var(--bg2);
  border-color: var(--border);
  filter: grayscale(0.5) opacity(0.65);
}
.user-card--enemy:hover {
  filter: grayscale(0) opacity(1);
  transform: translateX(4px);
}

.user-card__avatar {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-display);
  font-size: 1.2rem;
  flex-shrink: 0;
  background: var(--bg2);
  color: var(--text);
  border: 1px solid var(--border);
  transition: background 0.7s, color 0.7s;
}
.user-card--friend .user-card__avatar {
  background: color-mix(in srgb, var(--friend) 12%, transparent);
  color: var(--friend);
  border-color: color-mix(in srgb, var(--friend) 25%, transparent);
}

.user-card__body { flex: 1; min-width: 0; }

.user-card__name {
  font-weight: 700;
  font-size: 0.95rem;
  color: var(--text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 0.7s;
}

.user-card__handle {
  font-size: 0.75rem;
  color: var(--text3);
  margin-top: 0.15rem;
  font-weight: 500;
}

.user-card__badge {
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  padding: 0.3rem 0.7rem;
  border-radius: 100px;
  flex-shrink: 0;
}
.user-card__badge--friend {
  background: color-mix(in srgb, var(--friend) 12%, transparent);
  color: var(--friend);
  border: 1px solid color-mix(in srgb, var(--friend) 25%, transparent);
}
.user-card__badge--enemy {
  background: var(--bg2);
  color: var(--text3);
  border: 1px solid var(--border);
}
`;