import type { FilterValue } from "@/data/portfolio";

type FilterChipsProps = {
  filters: { label: string; value: FilterValue }[];
  selected: FilterValue;
  onSelect: (value: FilterValue) => void;
};

/** Filter buttons, styled for a dark tile. */
export function FilterChips({ filters, selected, onSelect }: FilterChipsProps) {
  return (
    <div
      role="group"
      aria-label="Filter projects"
      className="flex flex-wrap gap-2"
    >
      {filters.map(({ label, value }) => {
        const isSelected = value === selected;
        return (
          <button
            key={value}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(value)}
            className={`min-h-11 cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition duration-200 active:scale-95 ${
              isSelected
                ? "border-white bg-white text-dark-tile"
                : "border-white/60 text-white hover:border-white hover:bg-white/15"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
