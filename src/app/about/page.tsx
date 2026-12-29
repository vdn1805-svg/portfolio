import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { MlCanvas } from "@/components/MlCanvas";
import { StatBox } from "@/components/StatBox";
import { TagList } from "@/components/TagList";
import { Tile } from "@/components/Tile";
import { about, home, profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "About and contact",
  description: `About ${profile.name}: education, skills, certificates and contact details.`,
};

const halfTile = "flex-[1_1_22rem]";
const rowList = "mt-5 divide-y divide-line-soft";

export default function AboutPage() {
  const { education, skillGroups, certificates, achievements, contact } = about;

  return (
    <>
      <Tile className="flex-[2_1_26rem]">
        <p className="font-mono text-xs text-accent-text">{about.label}</p>
        <h1 className="mt-4 text-3xl sm:text-4xl">{about.heading}</h1>
        <p className="mt-4 text-ink-soft">{about.paragraph}</p>
      </Tile>

      <Tile
        variant="dark"
        className="flex flex-[1_1_17rem] flex-col justify-between gap-7"
      >
        <div>
          <p className="font-mono text-xs text-on-dark-label">
            {education.label}
          </p>
          <h2 className="mt-4 text-xl">{education.degree}</h2>
          <p className="mt-2 text-on-dark-muted">{education.college}</p>
        </div>
        <ul className="flex flex-wrap gap-3">
          {education.stats.map((stat) => (
            <StatBox key={stat.label} {...stat} onDark />
          ))}
        </ul>
      </Tile>

      {/* Four related tiles: a grid keeps them together in 1 or 2 columns. */}
      <div className="grid w-full gap-4 sm:grid-cols-2 sm:gap-5">
        {skillGroups.map(({ title, skills }) => (
          <Tile key={title}>
            <h2 className="text-lg">{title}</h2>
            <TagList tags={skills} className="mt-4" />
          </Tile>
        ))}
      </div>

      <Tile className={halfTile}>
        <h2 className="text-xl">Certificates</h2>
        <ul className={rowList}>
          {certificates.map(({ title, issuer, date, href }) => (
            <li key={title} className="py-4">
              <h3 className="text-base">{title}</h3>
              <p className="mt-1 text-ink-soft">
                {issuer}, {date}
              </p>
              {href && (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-lg text-sm font-bold text-accent-text underline-offset-4 hover:underline"
                >
                  Verify certificate
                  <span className="sr-only">
                    : {title} (opens in a new tab)
                  </span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </Tile>

      <Tile className={halfTile}>
        <h2 className="text-xl">Achievements</h2>
        <ul className={rowList}>
          {achievements.map(({ title, detail }) => (
            <li key={title} className="py-4">
              <h3 className="text-base">{title}</h3>
              <p className="mt-1 text-ink-soft">{detail}</p>
            </li>
          ))}
        </ul>
      </Tile>

      <Tile
        id="contact"
        variant="accent"
        className="relative isolate w-full scroll-mt-4 overflow-hidden"
      >
        <MlCanvas
          shape="network"
          palette="light"
          className="absolute top-0 right-0 -z-1 hidden h-full w-[45%] lg:block"
        />
        <h2 className="text-2xl sm:text-3xl">{contact.heading}</h2>
        <p className="mt-3">{home.openTo.text}.</p>
        <p className="mt-1 wrap-anywhere">{profile.email}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          {contact.buttons.map(({ label, href, download }) => (
            <Button
              key={href}
              href={href}
              download={download}
              variant="on-dark"
            >
              {label}
            </Button>
          ))}
        </div>
      </Tile>
    </>
  );
}
