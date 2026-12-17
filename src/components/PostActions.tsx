import "./PostActions.css";

interface PostActionsProps {
  likes: number;
  liked: boolean;
  favorited: boolean;
  onToggleLike: () => void;
  onToggleFavorite: () => void;
}

export function PostActions({
  likes,
  liked,
  favorited,
  onToggleLike,
  onToggleFavorite,
}: PostActionsProps) {
  return (
    <div className="post-actions">
      <button type="button" className="post-actions__btn" aria-pressed={liked} onClick={onToggleLike}>
        {liked ? "♥" : "♡"} {likes}
      </button>
      <button
        type="button"
        className="post-actions__btn post-actions__btn--favorite"
        aria-pressed={favorited}
        onClick={onToggleFavorite}
      >
        {favorited ? "★" : "☆"} Favori
      </button>
    </div>
  );
}
