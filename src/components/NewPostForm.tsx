import { useState } from "react";
import type { ChangeEvent, FormEvent, KeyboardEvent } from "react";
import { MAX_POST_LENGTH, PostSchema } from "../schemas/post";
import { Field } from "./Field";
// import "./NewPostForm.css";

interface NewPostFormProps {
  onCreate: (content: string) => void;
}

export function NewPostForm({ onCreate }: NewPostFormProps) {
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);

  const remaining = MAX_POST_LENGTH - content.length;
  const counterClass = remaining < 0 ? "is-over" : remaining < 20 ? "is-warning" : "";

  function publish() {
    const res = PostSchema.safeParse({ content });
    if (!res.success) {
      setError(res.error.issues[0].message);
      return;
    }
    onCreate(res.data.content);
    setContent("");
    setError(null);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    publish();
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      publish();
    }
  }

  function handleChange(e: ChangeEvent<HTMLTextAreaElement>) {
    setContent(e.target.value);
    if (error) setError(null);
  }

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <Field label="Votre message" hint={`${MAX_POST_LENGTH} caractères maximum`} error={error}>
        <textarea
          value={content}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          aria-invalid={error !== null}
        />
      </Field>
      <div className="post-form__footer">
        <span className={counterClass}>{remaining}</span>
        <button type="submit" disabled={content.trim().length === 0}>
          Poster
        </button>
      </div>
    </form>
  );
}