// Stockage du token d'authentification.
// Le jour 4, la page de connexion appellera setToken ; en attendant,
// on retombe sur VITE_DEV_TOKEN (fichier .env.local, jamais commité).

const TOKEN_KEY = "chirpy.token";

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY) ?? import.meta.env.VITE_DEV_TOKEN ?? null;
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}
