import type { Post } from "../types";
import { PostHeader } from "./PostHeader";
import { PostBody } from "./PostBody";
import { PostImage } from "./PostImage";
import { PostActions } from "./PostActions";

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <article>
      <PostHeader author={post.author} createdAt={post.createdAt} />
      <PostBody content={post.content} />
      {post.kind === "image" && <PostImage imageUrl={post.imageUrl} />}
      <PostActions likes={post.likes} comments={post.comments} />
    </article>
  );
}
