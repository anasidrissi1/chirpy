import "./FeedToolbar.css";

export type SortMode = "recent" | "popular" | "favorites";

interface FeedToolbarProps {
  query: string;
  onQueryChange: (value: string) => void;
  sort: SortMode;
  onSortChange: (mode: SortMode) => void;
}

const MODES: { value: SortMode; label: string }[] = [
  { value: "recent", label: "Récents" },
  { value: "popular", label: "Populaires" },
  { value: "favorites", label: "Favoris" },
];

export function FeedToolbar({ query, onQueryChange, sort, onSortChange }: FeedToolbarProps) {
  return (
    <div className="feed-toolbar">
      <div className="search">
        <label htmlFor="feed-search" className="sr-only">
          Rechercher dans le fil
        </label>
        <input
          id="feed-search"
          className="search__input"
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Rechercher"
        />
      </div>
      <div className="segmented" role="group" aria-label="Trier et filtrer">
        {MODES.map((m) => (
          <button
            key={m.value}
            type="button"
            className="segmented__btn"
            aria-pressed={sort === m.value}
            onClick={() => onSortChange(m.value)}
          >
            {m.label}
          </button>
        ))}
      </div>
    </div>
  );
}
