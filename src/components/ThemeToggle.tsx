"use client";

import { useSyncExternalStore } from "react";

// The theme lives on <html data-theme="...">, where the CSS reads it too.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

const readIsDark = () => document.documentElement.dataset.theme === "dark";
const readOnServer = () => true; // dark is the default

/** The click itself is handled by the small script in layout.tsx. */
export function ThemeToggle() {
  const isDark = useSyncExternalStore(subscribe, readIsDark, readOnServer);

  return (
    <button
      type="button"
      data-theme-toggle
      aria-label="Dark mode"
      aria-pressed={isDark}
      title="Switch between light and dark"
      className="group/mode inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-line text-ink transition duration-200 hover:border-accent-text hover:bg-page hover:text-accent-text active:scale-95"
    >
      {/* CSS picks the icon, so the right one shows before React loads. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-5 fill-none stroke-current stroke-2 transition-transform duration-300 motion-safe:group-hover/mode:rotate-45"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          className="dark:hidden"
          d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"
        />
        <g className="hidden dark:block">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </g>
      </svg>
    </button>
  );
}
