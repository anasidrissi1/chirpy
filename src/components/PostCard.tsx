import { useState } from "react";
import type { Post } from "../types";
import { PostSchema } from "../schemas/post";
import { useDeletePost } from "../hooks/useDeletePost";
import { useEditPost } from "../hooks/useEditPost";
import { useToggleBookmark } from "../hooks/useToggleBookmark";
import { useToggleLike } from "../hooks/useToggleLike";
import { Field } from "./Field";
import { PostHeader } from "./PostHeader";
import { PostBody } from "./PostBody";
import { PostActions } from "./PostActions";
import "./PostCard.css";

interface PostCardProps {
  post: Post;
  isMine: boolean;
}

export function PostCard({ post, isMine }: PostCardProps) {
  const toggleLike = useToggleLike();
  const toggleBookmark = useToggleBookmark();
  const deletePost = useDeletePost();
  const editPost = useEditPost();

  // État d'édition local à la carte : il n'intéresse qu'elle.
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [draftError, setDraftError] = useState<string | null>(null);

  function startEditing() {
    setDraft(post.content);
    setDraftError(null);
    editPost.reset();
    setEditing(true);
  }

  function cancelEditing() {
    setDraft(post.content);
    setDraftError(null);
    editPost.reset();
    setEditing(false);
  }

  function save() {
    const res = PostSchema.safeParse({ content: draft });
    if (!res.success) {
      setDraftError(res.error.issues[0].message);
      return;
    }
    editPost.mutate(
      { postId: post.id, content: res.data.content },
      { onSuccess: () => setEditing(false) },
    );
  }

  const actionError = toggleLike.error ?? toggleBookmark.error ?? deletePost.error;

  return (
    <article className="post-card">
      <PostHeader author={post.author} createdAt={post.createdAt} />

      {editing ? (
        <form
          className="post-card__edit"
          onSubmit={(e) => {
            e.preventDefault();
            save();
          }}
          noValidate
        >
          <Field label="Modifier le post" error={draftError ?? editPost.error?.message}>
            <textarea
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value);
                if (draftError) setDraftError(null);
              }}
              aria-invalid={draftError !== null}
            />
          </Field>
          <div className="post-card__buttons">
            <button type="submit" className="btn btn--primary btn--sm" disabled={editPost.isPending}>
              {editPost.isPending ? "Enregistrement…" : "Enregistrer"}
            </button>
            <button
              type="button"
              className="btn btn--outline btn--sm"
              onClick={cancelEditing}
              disabled={editPost.isPending}
            >
              Annuler
            </button>
          </div>
        </form>
      ) : (
        <PostBody content={post.content} />
      )}

      <PostActions
        likes={post.likes}
        liked={post.likedByMe}
        bookmarked={post.bookmarkedByMe}
        onToggleLike={() => toggleLike.mutate(post.id)}
        onToggleBookmark={() => toggleBookmark.mutate(post.id)}
      />

      {isMine && !editing && (
        <div className="post-card__buttons">
          <button type="button" className="btn btn--outline btn--sm" onClick={startEditing}>
            Modifier
          </button>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => deletePost.mutate(post.id)}
            disabled={deletePost.isPending}
          >
            {deletePost.isPending ? "Suppression…" : "Supprimer"}
          </button>
        </div>
      )}

      {actionError && <p className="post-card__error" role="alert">Erreur : {actionError.message}</p>}
    </article>
  );
}
