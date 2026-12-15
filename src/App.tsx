import { useState } from "react";
import { Header } from "./components/Header";
import { Feed } from "./components/Feed";
import { Layout } from "./components/Layout";
import { WhoToFollow } from "./components/WhoToFollow";
import { posts as initialPosts, users } from "./data/seed";
import type { Post } from "./types";

function App() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);

  return (
    <Layout header={<Header />} sidebar={<WhoToFollow users={users} />}>
      <Feed posts={posts} />
    </Layout>
  );
}

export default App;