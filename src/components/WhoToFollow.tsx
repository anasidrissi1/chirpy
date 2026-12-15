import { SuggestionRow } from "./SuggestionRow";
import type { User } from "../types";

interface WhoToFollowProps {
  users: User[];
  following: string[];
  onToggleFollow: (userId: string) => void;
}

export function WhoToFollow({ users, following, onToggleFollow }: WhoToFollowProps) {
  return (
    <section>
      {users.map((user) => (
        <SuggestionRow
          key={user.id}
          user={user}
          following={following.includes(user.id)}
          onToggleFollow={() => onToggleFollow(user.id)}
        />
      ))}
    </section>
  );
}