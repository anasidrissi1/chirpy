import type { User } from "../types";
import { Avatar } from "./Avatar";
import { formatRelativeTime } from "../utils/date";

interface PostHeaderProps {
  author: User;
  createdAt: string;
}

export function PostHeader({ author, createdAt }: PostHeaderProps) {
  return (
    <header>
      <Avatar user={author} size={40} />
      <div>
        <strong>{author.displayName}</strong> <span>@{author.username}</span>
      </div>
      <time dateTime={createdAt}>{formatRelativeTime(createdAt)}</time>
    </header>
  );
}