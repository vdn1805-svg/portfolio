import Image from "next/image";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { HeroScene } from "@/components/HeroScene";
import { StatBox } from "@/components/StatBox";
import { TagList } from "@/components/TagList";
import { Tile } from "@/components/Tile";
import { TileLink } from "@/components/TileLink";
import { home, links, profile } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";

// Tells search engines that this site is about a person.
const personData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  description: profile.metaDescription,
  url: siteUrl,
  sameAs: [links.github, links.linkedin],
  knowsAbout: home.skills,
};

/*
 * Tile sizes read as flex-[grow_shrink_basis]. The basis is the width a tile
 * would like; when a row has no room for it, the tile moves to the next row.
 */
export default function HomePage() {
  const { hero, photo, featured, rightNow, openTo, skills, allSkills } = home;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personData) }}
      />
      <Tile
        variant="stage"
        className="flex w-full flex-col gap-8 lg:min-h-[32rem] lg:flex-row"
      >
        <div className="lg:w-[42%] lg:self-center">
          <div className="flex items-center gap-5">
            <div className="group relative size-32 shrink-0 overflow-hidden rounded-tile ring-2 ring-on-dark-label/60 ring-offset-4 ring-offset-stage sm:size-40">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                loading="eager"
                sizes="160px"
                className="object-cover object-[50%_12%] transition-transform duration-500 motion-safe:group-hover:scale-105"
              />
            </div>
            <div>
              <p className="text-lg leading-snug font-bold">{profile.name}</p>
              <p className="mt-1 font-mono text-xs text-on-dark-label">
                {hero.label}
              </p>
            </div>
          </div>
          <h1 className="mt-7 text-3xl sm:text-4xl lg:text-5xl">
            {hero.heading}{" "}
            <span className="text-on-dark-label">{hero.highlight}</span>
          </h1>
          <p className="mt-4 max-w-lg text-on-dark-muted">{hero.line}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            {hero.buttons.map(({ label, href }, index) => (
              <Button
                key={href}
                href={href}
                variant={index === 0 ? "primary" : "on-dark"}
              >
                {label}
              </Button>
            ))}
          </div>
        </div>
        <HeroScene scenes={hero.scenes} className="lg:flex-1" />
      </Tile>

      <Tile isLink className="flex-[2_1_26rem]">
        <Badge {...featured.badge} />
        <h2 className="mt-4 text-2xl">{featured.title}</h2>
        <p className="mt-2 text-ink-soft">{featured.summary}</p>
        <ul className="mt-6 flex flex-wrap gap-3">
          {featured.stats.map((stat) => (
            <StatBox key={stat.label} {...stat} />
          ))}
        </ul>
        <div className="mt-4 text-accent-text">
          <TileLink href={featured.href}>{featured.linkLabel}</TileLink>
        </div>
      </Tile>

      <Tile
        isLink
        className="flex flex-[1_1_15rem] flex-col justify-between gap-6"
      >
        <div>
          <h2 className="text-lg">{rightNow.title}</h2>
          <ul className="mt-4 space-y-3 text-ink-soft">
            {rightNow.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="text-accent-text">
          <TileLink href={rightNow.href}>{rightNow.linkLabel}</TileLink>
        </div>
      </Tile>

      <Tile
        isLink
        variant="accent"
        className="flex flex-[1_1_13rem] flex-col justify-between gap-6"
      >
        <h2 className="text-lg">{openTo.text}</h2>
        <TileLink href={openTo.href}>{openTo.linkLabel}</TileLink>
      </Tile>

      <Tile
        isLink
        className="flex w-full flex-wrap items-center gap-x-6 gap-y-4"
      >
        <h2 className="text-lg">Skills</h2>
        <TagList tags={skills} className="flex-1 basis-64" />
        <div className="text-accent-text">
          <TileLink href={allSkills.href}>{allSkills.label}</TileLink>
        </div>
      </Tile>
    </>
  );
}
