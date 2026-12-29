import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Tile } from "@/components/Tile";
import { notFoundPage } from "@/data/portfolio";

export const metadata: Metadata = { title: notFoundPage.title };

export default function NotFound() {
  const { title, text, buttons } = notFoundPage;

  return (
    <Tile variant="stage" className="w-full sm:py-20">
      <h1 className="text-3xl sm:text-4xl">{title}</h1>
      <p className="mt-3 text-on-dark-muted">{text}</p>
      <div className="mt-7 flex flex-wrap gap-3">
        {buttons.map(({ label, href }, index) => (
          <Button
            key={href}
            href={href}
            variant={index === 0 ? "primary" : "on-dark"}
          >
            {label}
          </Button>
        ))}
      </div>
    </Tile>
  );
}
