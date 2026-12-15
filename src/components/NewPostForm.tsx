import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { MAX_POST_LENGTH, PostSchema } from "../schemas/post";
// import "./NewPostForm.css"; // à décommenter quand le kit de styles est là

interface NewPostFormProps {
  onCreate: (content: string) => void;
}

export function NewPostForm({ onCreate }: NewPostFormProps) {
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);

  const remaining = MAX_POST_LENGTH - content.length;
  const counterClass =
    remaining < 0 ? "is-over" : remaining < 20 ? "is-warning" : "";

  function handleChange(e: ChangeEvent<HTMLTextAreaElement>) {
    setContent(e.target.value);
    if (error) setError(null);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const res = PostSchema.safeParse({ content });
    if (!res.success) {
      setError(res.error.issues[0].message);
      return;
    }
    onCreate(res.data.content);
    setContent("");
    setError(null);
  }

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="new-post" className="sr-only">
        Nouveau post
      </label>
      <textarea
        id="new-post"
        value={content}
        onChange={handleChange}
        aria-invalid={error !== null}
      />
      {error && <p role="alert">{error}</p>}
      <div className="post-form__footer">
        <span className={counterClass}>{remaining}</span>
        <button type="submit" disabled={content.trim().length === 0}>
          Poster
        </button>
      </div>
    </form>
  );
}