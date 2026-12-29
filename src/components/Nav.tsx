"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/Button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { contactLink, navLinks, profile } from "@/data/portfolio";

export function Nav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-tile border border-line-soft bg-tile px-4 py-3 sm:px-6"
    >
      <Link
        href="/"
        className="inline-flex min-h-11 items-center rounded-lg text-lg font-extrabold tracking-tight"
      >
        {profile.logo.name}
        <span className="text-accent-text">{profile.logo.suffix}</span>
      </Link>

      {/* On phones and tablets the page links take their own row below the logo. */}
      <ul className="order-last flex w-full flex-wrap gap-0.5 lg:order-none lg:ml-auto lg:w-auto">
        {navLinks.map(({ label, href }) => {
          const isCurrent = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={isCurrent ? "page" : undefined}
                className={`inline-flex min-h-11 items-center rounded-full px-2 text-sm font-semibold transition-colors duration-200 sm:px-4 ${
                  isCurrent
                    ? "bg-ink text-tile"
                    : "text-ink-soft hover:bg-page hover:text-accent-text"
                }`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="flex items-center gap-2">
        <ThemeToggle />
        <Button href={contactLink.href}>{contactLink.label}</Button>
      </div>
    </nav>
  );
}
