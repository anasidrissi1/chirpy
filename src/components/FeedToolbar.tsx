export type SortMode = "recent" | "popular" | "favorites";

interface FeedToolbarProps {
  query: string;
  onQueryChange: (value: string) => void;
  sort: SortMode;
  onSortChange: (mode: SortMode) => void;
}

export function FeedToolbar({ query, onQueryChange, sort, onSortChange }: FeedToolbarProps) {
  return (
    <div className="feed-toolbar">
      <label htmlFor="feed-search" className="sr-only">
        Rechercher dans le fil
      </label>
      <input
        id="feed-search"
        type="search"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder="Rechercher"
      />
      <div>
        <button type="button" aria-pressed={sort === "recent"} onClick={() => onSortChange("recent")}>
          Récents
        </button>
        <button type="button" aria-pressed={sort === "popular"} onClick={() => onSortChange("popular")}>
          Populaires
        </button>
        <button
          type="button"
          aria-pressed={sort === "favorites"}
          onClick={() => onSortChange("favorites")}
        >
          Favoris
        </button>
      </div>
    </div>
  );
}
