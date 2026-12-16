import type { User } from "../types";
import "./Header.css";

interface HeaderProps {
  followingCount: number;
  currentUser: User | undefined;
}

export function Header({ followingCount, currentUser }: HeaderProps) {
  return (
    <header className="header">
      <span className="header__logo" aria-hidden="true">
        C
      </span>
      <div>
        <h1 className="header__title">Chirpy</h1>
        <p className="header__tagline">Dites ce qui se passe.</p>
      </div>
      <div className="header__user">
        {currentUser && <p>Connecté en tant que @{currentUser.username}</p>}
        <p>Vous suivez {followingCount} comptes</p>
      </div>
    </header>
  );
}
