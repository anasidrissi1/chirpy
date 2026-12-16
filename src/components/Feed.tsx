import type { Post } from "../types";
import { PostCard } from "./PostCard";

interface FeedProps {
  posts: Post[];
  currentUserId: string | undefined;
  emptyMessage?: string;
}

export function Feed({ posts, currentUserId, emptyMessage = "Aucun post pour l'instant" }: FeedProps) {
  if (posts.length === 0) {
    return <p>{emptyMessage}</p>;
  }

  return (
    <section>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} isMine={post.author.id === currentUserId} />
      ))}
    </section>
  );
}
