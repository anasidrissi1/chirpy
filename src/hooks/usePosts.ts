import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "../api/client";
import type { Post } from "../types";

export const POSTS_KEY = ["posts"] as const;

export function usePosts() {
  return useQuery({
    queryKey: POSTS_KEY,
    queryFn: async ({ signal }): Promise<Post[]> => {
      const res = await apiFetch("/posts", { signal });
      return res.json();
    },
  });
}
