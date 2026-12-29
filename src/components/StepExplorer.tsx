"use client";

import { useState } from "react";
import type { AgentStep } from "@/data/portfolio";

type StepExplorerProps = { steps: AgentStep[]; defaultStep: number };

/** A row of step buttons. The chosen step is explained in the panel below. */
export function StepExplorer({ steps, defaultStep }: StepExplorerProps) {
  const [selected, setSelected] = useState(defaultStep);
  const step = steps[selected];

  return (
    <>
      <div
        role="group"
        aria-label="Agent steps"
        className="flex flex-wrap gap-2"
      >
        {steps.map(({ name }, index) => {
          const isSelected = index === selected;
          return (
            <button
              key={name}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelected(index)}
              className={`min-h-11 flex-auto cursor-pointer rounded-xl border px-3 py-2 font-mono text-xs font-medium transition duration-200 active:scale-95 ${
                isSelected
                  ? "border-accent bg-accent text-white"
                  : "border-line bg-tile text-ink-soft hover:border-accent-text hover:text-accent-text"
              }`}
            >
              {index + 1}. {name}
            </button>
          );
        })}
      </div>

      {/* aria-live: screen readers hear the new text after each click. */}
      <div
        aria-live="polite"
        className="mt-4 min-h-36 rounded-2xl bg-page p-6 sm:min-h-28"
      >
        <h3 className="font-mono text-base">
          {selected + 1}. {step.name}
        </h3>
        <p className="mt-2 max-w-3xl text-ink-soft">{step.explanation}</p>
      </div>
    </>
  );
}
