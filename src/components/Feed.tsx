import type { Post } from "../types";
import { PostCard } from "./PostCard";
import "./Feed.css";

interface FeedProps {
  posts: Post[];
  currentUserId: string | undefined;
  emptyMessage?: string;
}

export function Feed({ posts, currentUserId, emptyMessage = "Aucun post pour l'instant" }: FeedProps) {
  if (posts.length === 0) {
    return (
      <div className="feed-empty">
        <p className="feed-empty__title">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <section className="feed" aria-label="Fil d'actualité">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} isMine={post.author.id === currentUserId} />
      ))}
    </section>
  );
}
