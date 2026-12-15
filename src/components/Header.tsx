interface HeaderProps {
  followingCount: number;
}

export function Header({ followingCount }: HeaderProps) {
  return (
    <header>
      <h1>Chirpy</h1>
      <p>Dites ce qui se passe.</p>
      <p>Vous suivez {followingCount} comptes</p>
    </header>
  );
}