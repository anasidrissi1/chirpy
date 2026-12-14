import type { User } from "../types";
import { Avatar } from "./Avatar";

interface PostHeaderProps {
  author: User;
  createdAt: string;
}

export function PostHeader({ author, createdAt }: PostHeaderProps) {
  const date = new Date(createdAt).toLocaleString("fr-FR", {
    dateStyle: "short",
    timeStyle: "short",
  });

  return (
    <header>
      <Avatar user={author} size={40} />
      <div>
        <strong>{author.displayName}</strong> <span>@{author.username}</span>
      </div>
      <time dateTime={createdAt}>{date}</time>
    </header>
  );
}