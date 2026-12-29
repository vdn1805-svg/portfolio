import type { Metadata } from "next";
import { JetBrains_Mono, Manrope } from "next/font/google";
import { Nav } from "@/components/Nav";
import { profile } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

// Dark is the default. This runs before the page is painted, so a visitor who
// chose light mode never sees a dark flash.
// The click is handled here too, so the button works before React has loaded.
const themeScript = `(function () {
  var root = document.documentElement;
  try { if (localStorage.getItem("theme") === "light") root.dataset.theme = "light"; } catch (e) {}
  document.addEventListener("click", function (event) {
    if (!event.target.closest("[data-theme-toggle]")) return;
    var theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch (e) {}
  });
})();`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} | ${profile.role}`,
    template: `%s | ${profile.name}`,
  },
  description: profile.metaDescription,
  // "./" means "the page you are on", so each page names its own address.
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: profile.name,
    url: "./",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      data-theme="dark"
      suppressHydrationWarning
      className={`${manrope.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans text-base">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-10 focus:rounded-full focus:bg-tile focus:px-5 focus:py-3 focus:font-bold"
        >
          Skip to content
        </a>
        <div className="mx-auto flex max-w-page flex-col gap-4 p-4 sm:gap-5 sm:px-6 sm:py-8">
          <header>
            <Nav />
          </header>
          {/* Tiles sit in a wrapping row, so they stack on phones. */}
          <main
            id="main"
            tabIndex={-1}
            className="flex flex-wrap gap-4 outline-none sm:gap-5"
          >
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
