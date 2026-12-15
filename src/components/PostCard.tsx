import type { Post } from "../types";
import { PostHeader } from "./PostHeader";
import { PostBody } from "./PostBody";
import { PostImage } from "./PostImage";
import { PostActions } from "./PostActions";
import "./PostCard.css";

interface PostCardProps {
  post: Post;
  onToggleLike: () => void;
  onDelete?: () => void;
}

export function PostCard({ post, onToggleLike, onDelete }: PostCardProps) {
  return (
    <article className="post-card">
      <PostHeader author={post.author} createdAt={post.createdAt} />
      <PostBody content={post.content} />
      {post.kind === "image" && <PostImage imageUrl={post.imageUrl} />}
      <PostActions
        likes={post.likes}
        comments={post.comments}
        liked={post.likedByMe}
        onToggleLike={onToggleLike}
      />
      {onDelete && (
        <button type="button" onClick={onDelete}>
          Supprimer
        </button>
      )}
    </article>
  );
}