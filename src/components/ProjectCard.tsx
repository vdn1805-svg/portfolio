import Image from "next/image";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Tile } from "@/components/Tile";
import type { Project } from "@/data/portfolio";

const sizes = {
  normal: "flex-[1_1_20rem]", // two cards share a row
  full: "w-full",
};

// Faded cards come back to full strength on hover or keyboard focus.
const states = {
  normal: "",
  match: "border-accent ring-2 ring-accent",
  faded: "opacity-45 focus-within:opacity-100 hover:opacity-100",
};

type ProjectCardProps = { project: Project; state: keyof typeof states };

export function ProjectCard({ project, state }: ProjectCardProps) {
  const { title, description, tech, note, badges, links, image, size } =
    project;

  return (
    <Tile
      as="article"
      isLink
      className={`flex flex-wrap items-center gap-7 ${sizes[size]} ${states[state]}`}
    >
      {image && (
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="eager"
          fetchPriority="high"
          sizes="(max-width: 860px) 100vw, 560px"
          className="h-auto min-w-0 flex-[1_1_24rem] rounded-2xl border border-line-soft"
        />
      )}

      <div className="flex min-w-0 flex-[1_1_18rem] flex-col self-stretch">
        <ul className="flex flex-wrap gap-2">
          {badges.map((badge) => (
            <li key={badge.label}>
              <Badge {...badge} />
            </li>
          ))}
        </ul>
        <h2 className="mt-4 text-xl sm:text-2xl">{title}</h2>
        <p className="mt-3 text-ink-soft">{description}</p>
        {tech && (
          <p className="mt-3 font-mono text-xs leading-relaxed text-ink-muted">
            {tech}
          </p>
        )}
        {note && <p className="mt-3 text-sm text-ink-muted">{note}</p>}
        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          {links.map(({ label, href }, index) => (
            <Button
              key={href}
              href={href}
              variant={index === 0 ? "primary" : "outline"}
              stretched={index === 0}
            >
              {label}
              <span className="sr-only">: {title}</span>
            </Button>
          ))}
        </div>
      </div>
    </Tile>
  );
}
