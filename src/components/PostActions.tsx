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
      <button
        type="button"
        aria-pressed={liked}
        aria-label={liked ? "Retirer le like" : "Liker"}
        onClick={onToggleLike}
      >
        ♥ {likes}
      </button>
      <button type="button" aria-pressed={bookmarked} onClick={onToggleBookmark}>
        {bookmarked ? "★ Favori" : "☆ Favori"}
      </button>
    </div>
  );
}
