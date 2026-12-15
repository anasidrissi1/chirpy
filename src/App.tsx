import { useState } from "react";
import { Header } from "./components/Header";
import { Feed } from "./components/Feed";
import { FeedToolbar } from "./components/FeedToolbar";
import type { SortMode } from "./components/FeedToolbar";
import { Layout } from "./components/Layout";
import { NewPostForm } from "./components/NewPostForm";
import { WhoToFollow } from "./components/WhoToFollow";
import { currentUser, posts as initialPosts, users } from "./data/seed";
import type { Post } from "./types";

function App() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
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

  function toggleLike(postId: string) {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              likedByMe: !p.likedByMe,
              likes: p.likedByMe ? p.likes - 1 : p.likes + 1,
            }
          : p,
      ),
    );
  }

  function handleCreate(content: string) {
    const newPost: Post = {
      id: crypto.randomUUID(),
      kind: "text",
      author: currentUser,
      content,
      createdAt: new Date().toISOString(),
      likes: 0,
      comments: 0,
      likedByMe: false,
    };
    setPosts((prev) => [newPost, ...prev]);
  }

  function handleDelete(postId: string) {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
  }

  function toggleFollow(userId: string) {
    setFollowing((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId],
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
      {visible.length === 0 && normalized !== "" ? (
        <p>Aucun post ne contient « {query.trim()} »</p>
      ) : (
        <Feed
          posts={visible}
          currentUserId={currentUser.id}
          onToggleLike={toggleLike}
          onDelete={handleDelete}
        />
      )}
    </Layout>
  );
}

export default App;