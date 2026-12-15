import type { Post } from "../types";
import { PostCard } from "./PostCard";

interface FeedProps {
  posts: Post[];
  currentUserId: string;
  onToggleLike: (postId: string) => void;
  onDelete: (postId: string) => void;
}

export function Feed({ posts, currentUserId, onToggleLike, onDelete }: FeedProps) {
  if (posts.length === 0) {
    return <p>Aucun post pour l'instant</p>;
  }

  return (
    <section>
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onToggleLike={() => onToggleLike(post.id)}
          onDelete={post.author.id === currentUserId ? () => onDelete(post.id) : undefined}
        />
      ))}
    </section>
  );
}