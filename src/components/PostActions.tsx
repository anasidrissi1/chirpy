interface PostActionsProps {
  likes: number;
  liked: boolean;
  onToggleLike: () => void;
}

export function PostActions({ likes, liked, onToggleLike }: PostActionsProps) {
  return (
    <div className="post-actions">
      <button type="button" aria-pressed={liked} onClick={onToggleLike}>
        ♥ {likes}
      </button>
    </div>
  );
}
