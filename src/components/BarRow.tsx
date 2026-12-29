import type { SearchResult } from "@/data/portfolio";

/** One horizontal bar with its numbers. Use it inside a <ul>. */
export function BarRow({
  label,
  solved,
  total,
  tokens,
  highlight,
}: SearchResult) {
  return (
    <li>
      <p className="flex flex-wrap justify-between gap-x-4">
        <span className="font-bold">{label}</span>
        <span className="font-bold">
          {solved}/{total}
        </span>
      </p>
      {/* The numbers above say the same thing, so screen readers skip the bar. */}
      <div
        aria-hidden="true"
        className="mt-2 h-2.5 overflow-hidden rounded-full bg-line-soft"
      >
        <div
          className={`h-full rounded-full ${highlight ? "bg-accent dark:bg-accent-text" : "bg-ink-muted"}`}
          style={{ width: `${(solved / total) * 100}%` }}
        />
      </div>
      <p className="mt-1 text-xs text-ink-muted">
        {tokens.toLocaleString("en-US")} tokens
      </p>
    </li>
  );
}
