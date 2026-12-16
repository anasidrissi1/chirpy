import { useState } from "react";
import { Header } from "./components/Header";
import { Feed } from "./components/Feed";
import { FeedToolbar } from "./components/FeedToolbar";
import type { SortMode } from "./components/FeedToolbar";
import { Layout } from "./components/Layout";
import { NewPostForm } from "./components/NewPostForm";
import { WhoToFollow } from "./components/WhoToFollow";
import { currentUser, users } from "./data/seed";
import { usePosts } from "./hooks/usePosts";

function App() {
  const { posts, loading, error } = usePosts();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortMode>("recent");
  const [following, setFollowing] = useState<string[]>([]);

  const normalized = query.trim().toLowerCase();
  const filtered = posts.filter((p) => p.content.toLowerCase().includes(normalized));
  const visible = [...filtered].sort((a, b) =>
    sort === "popular"
      ? b.likes - a.likes
      : Date.parse(b.createdAt) - Date.parse(a.createdAt),
  );

  // v1 : création, like et suppression arrivent avec TanStack Query (partie 3).
  function handleCreate() {}
  function toggleLike() {}
  function handleDelete() {}

  function toggleFollow(userId: string) {
    setFollowing((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId],
    );
  }

  let content;
  if (loading) {
    content = <p>Chargement…</p>;
  } else if (error) {
    content = <p role="alert">Erreur : {error.message}</p>;
  } else if (visible.length === 0 && normalized !== "") {
    content = <p>Aucun post ne contient « {query.trim()} »</p>;
  } else {
    content = (
      <Feed
        posts={visible}
        currentUserId={currentUser.id}
        onToggleLike={toggleLike}
        onDelete={handleDelete}
      />
    );
  }

  return (
    <Layout
      header={<Header followingCount={following.length} />}
      sidebar={
        <WhoToFollow users={users} following={following} onToggleFollow={toggleFollow} />
      }
    >
      <NewPostForm onCreate={handleCreate} />
      <FeedToolbar query={query} onQueryChange={setQuery} sort={sort} onSortChange={setSort} />
      {content}
    </Layout>
  );
}

export default App;
