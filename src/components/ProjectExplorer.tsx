"use client";

import { useState } from "react";
import { FilterChips } from "@/components/FilterChips";
import { MlCanvas } from "@/components/MlCanvas";
import { ProjectCard } from "@/components/ProjectCard";
import { Tile } from "@/components/Tile";
import {
  type FilterValue,
  projectFilters,
  projects,
  projectsPage,
} from "@/data/portfolio";

/** The header with its filters, and the cards that react to them. */
export function ProjectExplorer() {
  const [filter, setFilter] = useState<FilterValue>("all");

  const matches = projects.filter(
    ({ tags }) => filter === "all" || tags.includes(filter),
  );

  return (
    <>
      <Tile
        variant="stage"
        className="relative isolate w-full overflow-hidden lg:py-14"
      >
        <MlCanvas
          shape="embeddings"
          className="absolute top-0 right-0 -z-1 hidden h-full w-[40%] lg:block"
        />
        <h1 className="text-3xl sm:text-4xl">{projectsPage.title}</h1>
        <p className="mt-3 text-on-dark-muted">{projectsPage.subtitle}</p>
        <div className="mt-7">
          <FilterChips
            filters={projectFilters}
            selected={filter}
            onSelect={setFilter}
          />
        </div>
        {/* Screen readers hear which projects match after each click. */}
        <p role="status" className="sr-only">
          {filter !== "all" &&
            `Matching projects: ${matches.map(({ title }) => title).join(", ")}`}
        </p>
      </Tile>

      {projects.map((project) => (
        <ProjectCard
          key={project.slug}
          project={project}
          state={
            filter === "all"
              ? "normal"
              : matches.includes(project)
                ? "match"
                : "faded"
          }
        />
      ))}
    </>
  );
}
