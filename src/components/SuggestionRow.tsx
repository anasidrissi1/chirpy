import { Avatar } from "./Avatar";
import type { User } from "../types"; // Ajustez le chemin d'importation de User selon votre projet

interface SuggestionRowProps {
  user: User;
}

export function SuggestionRow({ user }: SuggestionRowProps) {
  return (
    <div className="suggestion-row">
      <Avatar user={user} />
      <div className="suggestion-info">
        <span className="display-name">{user.displayName}</span>
        <span className="username">@{user.username}</span>
      </div>
      <button type="button">Suivre</button>
    </div>
  );
}
