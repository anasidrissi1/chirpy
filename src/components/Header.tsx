import type { User } from "../types";

interface HeaderProps {
  followingCount: number;
  currentUser: User | undefined;
}

export function Header({ followingCount, currentUser }: HeaderProps) {
  return (
    <header>
      <h1>Chirpy</h1>
      <p>Dites ce qui se passe.</p>
      {currentUser && <p>Connecté en tant que @{currentUser.username}</p>}
      <p>Vous suivez {followingCount} comptes</p>
    </header>
  );
}
