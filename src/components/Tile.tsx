import type { ReactNode } from "react";

// --focus-ring keeps the keyboard focus ring visible on each background.
const variants = {
  white: "border-line-soft bg-tile text-ink",
  dark: "border-transparent bg-dark-tile text-white [--focus-ring:#ffffff]",
  stage: "border-white/10 bg-stage text-white [--focus-ring:#ffffff]",
  accent: "border-transparent bg-accent text-white [--focus-ring:#ffffff]",
};

// Only tiles you can click lift up, so the movement always means "click me".
const clickable = {
  white: "hover:border-accent-text",
  dark: "",
  stage: "",
  accent: "hover:bg-accent-hover",
};

type TileProps = {
  children: ReactNode;
  variant?: keyof typeof variants;
  as?: "section" | "article" | "div";
  id?: string;
  /** Set this when the tile holds a TileLink or a stretched Button. */
  isLink?: boolean;
  className?: string;
};

export function Tile({
  children,
  variant = "white",
  as: Element = "section",
  id,
  isLink = false,
  className = "",
}: TileProps) {
  const linkStyle = isLink
    ? `group relative hover:shadow-xl motion-safe:hover:-translate-y-1 ${clickable[variant]}`
    : "";

  return (
    <Element
      id={id}
      className={`rounded-tile border p-[26px] transition duration-200 sm:p-8 ${variants[variant]} ${linkStyle} ${className}`}
    >
      {children}
    </Element>
  );
}
