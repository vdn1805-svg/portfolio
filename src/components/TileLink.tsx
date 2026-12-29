import Link from "next/link";
import type { ReactNode } from "react";

type TileLinkProps = { href: string; children: ReactNode };

/**
 * Makes a whole Tile clickable while keeping the link text short.
 * The invisible ::after layer covers the tile, so give the tile "isLink".
 */
export function TileLink({ href, children }: TileLinkProps) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center gap-2 text-sm font-bold outline-none after:absolute after:inset-0 after:rounded-tile focus-visible:after:outline-3 focus-visible:after:-outline-offset-8 focus-visible:after:outline-(--focus-ring,var(--color-accent-text))"
    >
      {children}
      <span
        aria-hidden="true"
        className="transition-transform duration-200 motion-safe:group-hover:translate-x-1"
      >
        →
      </span>
    </Link>
  );
}
