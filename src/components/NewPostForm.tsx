import { useState } from "react";
import type { ChangeEvent, FormEvent, KeyboardEvent } from "react";
import { MAX_POST_LENGTH, PostSchema } from "../schemas/post";
import { Field } from "./Field";
import "./NewPostForm.css";

interface NewPostFormProps {
  /** Appelé avec le contenu validé ; `onSuccess` vide le formulaire une fois le post enregistré. */
  onCreate: (content: string, onSuccess: () => void) => void;
  pending?: boolean;
  serverError?: string | null;
}

export function NewPostForm({ onCreate, pending = false, serverError = null }: NewPostFormProps) {
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);

  const remaining = MAX_POST_LENGTH - content.length;
  const counterClass = `post-form__counter ${remaining < 0 ? "is-over" : remaining < 20 ? "is-warning" : ""}`;

  function publish() {
    if (pending) return;
    const res = PostSchema.safeParse({ content });
    if (!res.success) {
      setError(res.error.issues[0].message);
      return;
    }
    setError(null);
    onCreate(res.data.content, () => setContent(""));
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
      <Field label="Votre message" hint={`${MAX_POST_LENGTH} caractères maximum`} error={error ?? serverError}>
        <textarea
          className="post-form__input"
          placeholder="Quoi de neuf ?"
          value={content}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          aria-invalid={error !== null}
        />
      </Field>
      <div className="post-form__footer">
        <span className={counterClass}>
          {remaining}
          <span className="sr-only"> caractères restants</span>
        </span>
        <button type="submit" className="btn btn--primary" disabled={pending || content.trim().length === 0}>
          {pending ? "Envoi…" : "Poster"}
        </button>
      </div>
    </form>
  );
}