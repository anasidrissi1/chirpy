import { useState } from "react";
import type { Post } from "../types";

export function SearchablePosts({ posts }: { posts: Post[] }) {
  const [query, setQuery] = useState("");
  const results = posts.filter((p) =>
    p.content.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <ul>
        {results.map((p) => <li key={p.id}>{p.content}</li>)}
      </ul>
    </>
  );
}