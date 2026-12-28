import { Search, X } from "lucide-react";
import { useRef, type MouseEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { categories, type CategoryId } from "@/lib/products";

const filters: { id: CategoryId | null; label: string }[] = [
  { id: null, label: "Все" },
  ...categories,
];

interface CatalogFiltersProps {
  query: string;
  category: CategoryId | null;
  onQueryChange: (query: string) => void;
  onCategoryChange: (category: CategoryId | null) => void;
}

export function CatalogFilters({
  query,
  category,
  onQueryChange,
  onCategoryChange,
}: CatalogFiltersProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  function selectCategory(event: MouseEvent<HTMLButtonElement>, id: CategoryId | null) {
    onCategoryChange(id);
    event.currentTarget.scrollIntoView({ block: "nearest", inline: "center" });
  }

  return (
    <div className="pb-4 sm:pb-6">
      <form
        role="search"
        className="relative mx-3 sm:mx-4"
        onSubmit={(event) => {
          event.preventDefault();
          // Closes the phone keyboard so the results are visible.
          inputRef.current?.blur();
        }}
      >
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          ref={inputRef}
          type="text"
          enterKeyHint="search"
          autoComplete="off"
          aria-label="Поиск по названию"
          placeholder="Поиск по названию"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          className="h-12 rounded-lg bg-secondary px-11 shadow-none focus-visible:ring-2 md:text-base"
        />
        {query !== "" && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Очистить поиск"
            className="absolute top-0.5 right-0.5 size-11"
            onClick={() => {
              onQueryChange("");
              inputRef.current?.focus();
            }}
          >
            <X />
          </Button>
        )}
      </form>
      <div
        role="group"
        aria-label="Категории"
        className="mt-2 flex gap-2 overflow-x-auto px-3 py-1 [scrollbar-width:none] sm:flex-wrap sm:px-4"
      >
        {filters.map(({ id, label }) => (
          <Button
            key={label}
            type="button"
            variant={id === category ? "default" : "secondary"}
            aria-pressed={id === category}
            className="h-11 shrink-0 rounded-full px-4 text-[0.9375rem] shadow-none"
            onClick={(event) => selectCategory(event, id)}
          >
            {label}
          </Button>
        ))}
      </div>
    </div>
  );
}
