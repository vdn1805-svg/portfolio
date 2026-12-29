type TagListProps = { tags: string[]; onDark?: boolean; className?: string };

/** Small code-style labels, used for skills and tools. */
export function TagList({
  tags,
  onDark = false,
  className = "",
}: TagListProps) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag) => (
        <li
          key={tag}
          className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
            onDark
              ? "border-white/60 hover:bg-white/15"
              : "border-line text-ink-soft hover:border-accent-text hover:text-accent-text"
          }`}
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
