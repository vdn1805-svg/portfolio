import type { Stat } from "@/data/portfolio";

type StatBoxProps = Stat & { onDark?: boolean };

/** One number with a short label. Use it inside a <ul>. */
export function StatBox({ value, label, onDark = false }: StatBoxProps) {
  return (
    <li
      className={`flex-1 basis-28 rounded-2xl border p-4 ${
        onDark ? "border-white/20 bg-white/10" : "border-line-soft bg-page"
      }`}
    >
      <p className="text-xl font-extrabold tracking-tight">{value}</p>
      <p
        className={`mt-1 text-xs ${onDark ? "text-on-dark-muted" : "text-ink-soft"}`}
      >
        {label}
      </p>
    </li>
  );
}
