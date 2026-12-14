import { SuggestionRow } from "./SuggestionRow";
import type { User } from "../types";

interface WhoToFollowProps {
  users: User[];
}

export function WhoToFollow({ users }: WhoToFollowProps) {
  return (
    <section>
      {users.map((user) => (
        <SuggestionRow key={user.id} user={user} />
      ))}
    </section>
  );
}