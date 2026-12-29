import type { Metadata } from "next";
import Link from "next/link";
import { AgentDemo } from "@/components/AgentDemo";
import { BarRow } from "@/components/BarRow";
import { Button } from "@/components/Button";
import { StepExplorer } from "@/components/StepExplorer";
import { TagList } from "@/components/TagList";
import { Tile } from "@/components/Tile";
import { insightAgent } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `${insightAgent.title} case study`,
  description: insightAgent.summary,
};

const statTile = "flex-[1_1_17rem]";
const rowList = "mt-5 divide-y divide-line-soft";

export default function InsightAgentPage() {
  const {
    backLink,
    buttons,
    problem,
    idea,
    howItWorks,
    spider,
    tableSearch,
    forecasting,
    safety,
    builtWith,
  } = insightAgent;

  return (
    <>
      <Tile
        variant="stage"
        className="flex w-full flex-wrap items-center justify-between gap-x-10 gap-y-6"
      >
        <div className="flex-[1_1_18rem]">
          <Link
            href={backLink.href}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-semibold text-on-dark-label underline-offset-4 hover:underline"
          >
            <span aria-hidden="true">←</span>
            {backLink.label}
          </Link>
          <h1 className="mt-2 text-3xl sm:text-4xl">{insightAgent.title}</h1>
          <p className="mt-3 max-w-2xl text-on-dark-muted">
            {insightAgent.summary}
          </p>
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
        </div>
        <div className="min-w-0 flex-[1_1_26rem] max-sm:basis-full">
          <AgentDemo run={insightAgent.run} />
        </div>
      </Tile>

      <Tile className="flex w-full flex-wrap gap-x-12 gap-y-7">
        {[problem, idea].map(({ title, text }) => (
          <div key={title} className="flex-[1_1_18rem]">
            <h2 className="text-xl">{title}</h2>
            <p className="mt-3 text-ink-soft">{text}</p>
          </div>
        ))}
      </Tile>

      <Tile className="w-full">
        <h2 className="text-xl">{howItWorks.title}</h2>
        <p className="mt-2 mb-5 text-ink-soft">{howItWorks.hint}</p>
        <StepExplorer
          steps={howItWorks.steps}
          defaultStep={howItWorks.defaultStep}
        />
      </Tile>

      <Tile className={statTile}>
        <h2 className="text-xl">{spider.title}</h2>
        <p className="mt-1 text-ink-soft">{spider.subtitle}</p>
        <p className="mt-4 text-4xl font-extrabold tracking-tight text-accent-text">
          {spider.score}
        </p>
        <dl className={rowList}>
          {spider.rows.map(({ label, value }) => (
            <div key={label} className="flex justify-between gap-4 py-2">
              <dt className="text-ink-soft">{label}</dt>
              <dd className="font-bold">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm wrap-anywhere text-ink-muted">
          {spider.note}
        </p>
      </Tile>

      <Tile className="flex-[1_1_20rem]">
        <h2 className="text-xl">{tableSearch.title}</h2>
        <p className="mt-1 text-ink-soft">{tableSearch.subtitle}</p>
        <ul className="mt-6 space-y-5">
          {tableSearch.results.map((result) => (
            <BarRow key={result.label} {...result} />
          ))}
        </ul>
        <p className="mt-5 text-sm text-ink-muted">{tableSearch.note}</p>
      </Tile>

      <Tile className={statTile}>
        <h2 className="text-xl">{forecasting.title}</h2>
        <p className="mt-1 text-ink-soft">{forecasting.subtitle}</p>
        <dl className={rowList}>
          {forecasting.rows.map(({ period, model, error }) => (
            <div
              key={period}
              className="flex items-center justify-between gap-4 py-4"
            >
              <dt>
                <span className="block text-sm text-ink-muted">{period}</span>
                <span className="font-bold">{model}</span>
              </dt>
              <dd className="text-xl font-extrabold tracking-tight">{error}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-ink-muted">{forecasting.note}</p>
      </Tile>

      <Tile className="flex-[2_1_26rem]">
        <h2 className="text-xl">{safety.title}</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {safety.items.map(({ title, text }) => (
            <li
              key={title}
              className="rounded-2xl border border-transparent bg-page p-5 transition-colors duration-200 hover:border-accent-text"
            >
              <h3 className="text-base">{title}</h3>
              <p className="mt-1 text-ink-soft">{text}</p>
            </li>
          ))}
        </ul>
      </Tile>

      <Tile
        variant="accent"
        className="flex flex-[1_1_17rem] flex-col justify-between gap-7"
      >
        <div>
          <h2 className="text-xl">{builtWith.title}</h2>
          <TagList tags={builtWith.tools} onDark className="mt-5" />
        </div>
        <p className="font-bold">{builtWith.note}</p>
      </Tile>
    </>
  );
}
