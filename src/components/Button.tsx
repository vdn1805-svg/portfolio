import Link from "next/link";
import type { ReactNode } from "react";

const variants = {
  primary: "border-accent bg-accent text-white hover:bg-accent-hover",
  outline:
    "border-line bg-tile text-ink hover:border-accent-text hover:text-accent-text",
  "on-dark":
    "border-white/60 text-white hover:border-white hover:bg-white hover:text-dark-tile",
};

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  download?: string;
  /** Makes the whole tile around the button clickable. The tile needs "isLink". */
  stretched?: boolean;
};

/** A link that looks like a button. It picks the right kind of link itself. */
export function Button({
  href,
  children,
  variant = "primary",
  download,
  stretched = false,
}: ButtonProps) {
  // A stretched button must not move: moving it would shrink its click area.
  const motion = stretched
    ? "after:absolute after:inset-0 after:rounded-tile"
    : "relative z-1 hover:shadow-md motion-safe:hover:-translate-y-0.5 active:translate-y-0";
  const className = `inline-flex min-h-11 items-center justify-center rounded-full border px-5 py-2 text-sm font-bold transition duration-200 ${variants[variant]} ${motion}`;

  // Another website: open a new tab and tell screen reader users.
  if (href.startsWith("http")) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  // Email or a file such as the résumé: the browser handles it.
  if (href.startsWith("mailto:") || download) {
    return (
      <a href={href} download={download} className={className}>
        {children}
      </a>
    );
  }

  // A page on this site: change page without a full reload.
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
