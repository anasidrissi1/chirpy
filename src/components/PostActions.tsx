import "./PostActions.css";

interface PostActionsProps {
  likes: number;
  liked: boolean;
  bookmarked: boolean;
  onToggleLike: () => void;
  onToggleBookmark: () => void;
}

export function PostActions({
  likes,
  liked,
  bookmarked,
  onToggleLike,
  onToggleBookmark,
}: PostActionsProps) {
  return (
    <div className="post-actions">
      <button type="button" className="post-actions__btn" aria-pressed={liked} onClick={onToggleLike}>
        {liked ? "♥" : "♡"} {likes}
      </button>
      <button
        type="button"
        className="post-actions__btn post-actions__btn--bookmark"
        aria-pressed={bookmarked}
        onClick={onToggleBookmark}
      >
        {bookmarked ? "★" : "☆"} Favori
      </button>
    </div>
  );
}
