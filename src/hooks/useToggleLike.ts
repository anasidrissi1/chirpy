import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "../api/client";
import type { Post } from "../types";
import { POSTS_KEY } from "./usePosts";

// Like avec mise à jour optimiste : le compteur change avant la réponse
// du serveur, et revient en arrière si la requête échoue.
export function useToggleLike() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (postId: string): Promise<Post> => {
      const res = await apiFetch(`/posts/${postId}/like`, { method: "POST" });
      return res.json();
    },
    onMutate: async (postId: string) => {
      await qc.cancelQueries({ queryKey: POSTS_KEY });
      const previous = qc.getQueryData<Post[]>(POSTS_KEY);
      qc.setQueryData<Post[]>(POSTS_KEY, (old) =>
        old?.map((p) =>
          p.id === postId
            ? { ...p, likedByMe: !p.likedByMe, likes: p.likedByMe ? p.likes - 1 : p.likes + 1 }
            : p,
        ),
      );
      return { previous };
    },
    onError: (_err, _postId, context) => {
      if (context?.previous) qc.setQueryData(POSTS_KEY, context.previous);
    },
    onSettled: () => qc.invalidateQueries({ queryKey: POSTS_KEY }),
  });
}
