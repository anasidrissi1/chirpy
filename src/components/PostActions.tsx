interface PostActionsProps {
  likes: number;
  comments: number;
  liked: boolean;
  onToggleLike: () => void;
}

export function PostActions({ likes, comments, liked, onToggleLike }: PostActionsProps) {
  return (
    <div>
      <button type="button" aria-pressed={liked} onClick={onToggleLike}>
        ♥ {likes}
      </button>
      <button type="button">💬 {comments}</button>
    </div>
  );
}