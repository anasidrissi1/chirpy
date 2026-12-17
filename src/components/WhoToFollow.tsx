import { SuggestionRow } from "./SuggestionRow";
import type { User } from "../types";
import "./WhoToFollow.css";

interface WhoToFollowProps {
  users: User[];
  following: string[];
  followingCount: number;
  onToggleFollow: (userId: string) => void;
}

export function WhoToFollow({ users, following, followingCount, onToggleFollow }: WhoToFollowProps) {
  return (
    <section className="suggestions" aria-labelledby="suggestions-title">
      <h2 id="suggestions-title" className="suggestions__title">
        Qui suivre
      </h2>
      <p className="suggestions__count">Vous suivez {followingCount} comptes</p>
      <ul className="suggestions__list">
        {users.map((user) => (
          <li key={user.id}>
            <SuggestionRow
              user={user}
              following={following.includes(user.id)}
              onToggleFollow={() => onToggleFollow(user.id)}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
