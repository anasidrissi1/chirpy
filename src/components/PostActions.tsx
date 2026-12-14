interface PostActionsProps {
    likes: number;
    comments: number;
  }
  
  export function PostActions({ likes, comments }: PostActionsProps) {
    return (
      <div>
        <button type="button">♥ {likes}</button>
        <button type="button">💬 {comments}</button>
      </div>
    );
  }