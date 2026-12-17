const API_URL = import.meta.env.VITE_API_URL;
export const TOKEN_KEY = "chirpy.token";
/** Événement émis quand le serveur refuse le token pendant la session (bonus 1). */
export const LOGOUT_EVENT = "chirpy:logout";

export async function apiFetch(path: string, options: RequestInit = {}): Promise<Response> {
  const token = localStorage.getItem(TOKEN_KEY); // lu à chaque appel, pas une fois au chargement
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  if (!res.ok) {
    // Un 401 alors qu'on a envoyé un token : il est expiré ou ne correspond plus à personne.
    // apiFetch ne connaît pas React : il signale, AuthProvider écoute.
    // (Sans token, un 401 est un mauvais mot de passe sur /auth/login : rien à signaler.)
    if (res.status === 401 && token) window.dispatchEvent(new Event(LOGOUT_EVENT));
    const body: { error?: string } = await res.json().catch(() => ({}));
    throw new Error(body.error ?? `HTTP ${res.status}`);
  }
  return res;
}
