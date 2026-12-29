import type { BadgeItem } from "@/data/portfolio";

const colors = {
  indigo: "bg-badge-indigo text-badge-indigo-text",
  green: "bg-badge-green text-badge-green-text",
  amber: "bg-badge-amber text-badge-amber-text",
};

export function Badge({ label, color }: BadgeItem) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${colors[color]}`}
    >
      {label}
    </span>
  );
}
