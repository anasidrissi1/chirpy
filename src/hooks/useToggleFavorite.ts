import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "../api/client";
import type { Post } from "../types";
import { POSTS_KEY } from "./usePosts";

export function useToggleFavorite() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (postId: string): Promise<Post> => {
      const res = await apiFetch(`/posts/${postId}/favorite`, { method: "POST" });
      return res.json();
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: POSTS_KEY }),
  });
}
