import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "../api/client";
import type { User } from "../types";

// L'utilisateur connecté, d'après le token envoyé par apiFetch.
export function useCurrentUser() {
  return useQuery({
    queryKey: ["me"],
    queryFn: async ({ signal }): Promise<User> => {
      const res = await apiFetch("/auth/me", { signal });
      return res.json();
    },
    retry: false,
  });
}
