import { Avatar } from "./Avatar";
import type { User } from "../types";

interface SuggestionRowProps {
  user: User;
  following: boolean;
  onToggleFollow: () => void;
}

export function SuggestionRow({ user, following, onToggleFollow }: SuggestionRowProps) {
  return (
    <div className="user-row">
      <Avatar user={user} size={40} />
      <div className="user-row__meta">
        <span className="user-row__name">{user.displayName}</span>
        <span className="user-row__handle">@{user.username}</span>
      </div>
      <button
        type="button"
        className="btn btn--outline btn--sm"
        aria-pressed={following}
        onClick={onToggleFollow}
      >
        {following ? "Suivi" : "Suivre"}
      </button>
    </div>
  );
}
