import { useState } from "react";
import { Header } from "../components/Header";
import { Feed } from "../components/Feed";
import { FeedToolbar } from "../components/FeedToolbar";
import type { SortMode } from "../components/FeedToolbar";
import { Layout } from "../components/Layout";
import { NewPostForm } from "../components/NewPostForm";
import { WhoToFollow } from "../components/WhoToFollow";
import { useAuth } from "../context/AuthContext";
import { useCreatePost } from "../hooks/useCreatePost";
import { usePosts } from "../hooks/usePosts";

export function FeedPage() {
  // Données serveur : TanStack Query. Utilisateur connecté : le contexte.
  const { data: posts = [], isPending, error } = usePosts();
  const { user: me } = useAuth();
  const createPost = useCreatePost();

  // État purement client.
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortMode>("recent");
  const [following, setFollowing] = useState<string[]>([]);

  // Valeurs dérivées des données du serveur.
  const normalized = query.trim().toLowerCase();
  const filtered = posts.filter(
    (p) =>
      p.content.toLowerCase().includes(normalized) && (sort !== "favorites" || p.favoritedByMe),
  );
  const visible = [...filtered].sort((a, b) =>
    sort === "popular"
      ? b.likes - a.likes
      : Date.parse(b.createdAt) - Date.parse(a.createdAt),
  );

  // Suggestions : les auteurs du fil, sauf l'utilisateur connecté.
  const suggestions = [...new Map(posts.map((p) => [p.author.id, p.author])).values()].filter(
    (u) => u.id !== me?.id,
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
    content = <Feed posts={visible} currentUserId={me?.id} emptyMessage={emptyMessage} />;
  }

  return (
    <Layout
      header={<Header />}
      sidebar={
        <WhoToFollow
          users={suggestions}
          following={following}
          followingCount={following.length}
          onToggleFollow={toggleFollow}
        />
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
