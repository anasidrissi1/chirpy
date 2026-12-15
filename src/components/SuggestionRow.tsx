import { Avatar } from "./Avatar";
import type { User } from "../types";

interface SuggestionRowProps {
  user: User;
  following: boolean;
  onToggleFollow: () => void;
}

export function SuggestionRow({ user, following, onToggleFollow }: SuggestionRowProps) {
  return (
    <div className="suggestion-row">
      <Avatar user={user} />
      <div className="suggestion-info">
        <span className="display-name">{user.displayName}</span>
        <span className="username">@{user.username}</span>
      </div>
      <button type="button" aria-pressed={following} onClick={onToggleFollow}>
        {following ? "Suivi" : "Suivre"}
      </button>
    </div>
  );
}