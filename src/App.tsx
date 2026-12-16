import { useState } from "react";
import { Header } from "./components/Header";
import { Feed } from "./components/Feed";
import { FeedToolbar } from "./components/FeedToolbar";
import type { SortMode } from "./components/FeedToolbar";
import { Layout } from "./components/Layout";
import { NewPostForm } from "./components/NewPostForm";
import { WhoToFollow } from "./components/WhoToFollow";
import { useCreatePost } from "./hooks/useCreatePost";
import { useCurrentUser } from "./hooks/useCurrentUser";
import { usePosts } from "./hooks/usePosts";

function App() {
  // Données serveur : uniquement via TanStack Query.
  const { data: posts = [], isPending, error } = usePosts();
  const { data: currentUser } = useCurrentUser();
  const createPost = useCreatePost();

  // État purement client.
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortMode>("recent");
  const [following, setFollowing] = useState<string[]>([]);

  // Valeurs dérivées des données du serveur.
  const normalized = query.trim().toLowerCase();
  const filtered = posts.filter(
    (p) =>
      p.content.toLowerCase().includes(normalized) && (sort !== "favorites" || p.bookmarkedByMe),
  );
  const visible = [...filtered].sort((a, b) =>
    sort === "popular"
      ? b.likes - a.likes
      : Date.parse(b.createdAt) - Date.parse(a.createdAt),
  );

  // Suggestions : les auteurs du fil, sauf l'utilisateur connecté.
  const suggestions = [...new Map(posts.map((p) => [p.author.id, p.author])).values()].filter(
    (u) => u.id !== currentUser?.id,
  );

  function handleCreate(content: string, onSuccess: () => void) {
    createPost.mutate(content, { onSuccess });
  }

  function toggleFollow(userId: string) {
    setFollowing((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId],
    );
  }

  let emptyMessage = "Aucun post pour l'instant";
  if (normalized !== "") emptyMessage = `Aucun post ne contient « ${query.trim()} »`;
  else if (sort === "favorites") emptyMessage = "Aucun favori pour l'instant";

  let content;
  if (isPending) {
    content = <p className="feed-status">Chargement…</p>;
  } else if (error) {
    content = (
      <p className="feed-status feed-status--error" role="alert">
        Erreur : {error.message}
      </p>
    );
  } else {
    content = <Feed posts={visible} currentUserId={currentUser?.id} emptyMessage={emptyMessage} />;
  }

  return (
    <Layout
      header={<Header followingCount={following.length} currentUser={currentUser} />}
      sidebar={
        <WhoToFollow users={suggestions} following={following} onToggleFollow={toggleFollow} />
      }
    >
      <NewPostForm
        onCreate={handleCreate}
        pending={createPost.isPending}
        serverError={createPost.error?.message}
      />
      <FeedToolbar query={query} onQueryChange={setQuery} sort={sort} onSortChange={setSort} />
      {content}
    </Layout>
  );
}

export default App;
