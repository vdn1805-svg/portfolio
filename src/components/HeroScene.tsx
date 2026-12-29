"use client";

import { useEffect, useState } from "react";
import { MlCanvas } from "@/components/MlCanvas";
import type { SceneShape } from "@/lib/mlScene";
import { useReducedMotion } from "@/lib/useReducedMotion";

const SECONDS_PER_SCENE = 8;

type HeroSceneProps = {
  scenes: { shape: SceneShape; label: string; caption: string }[];
  className?: string;
};

/** The Home scene, with buttons to choose the picture and to pause it. */
export function HeroScene({ scenes, className = "" }: HeroSceneProps) {
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState(false);
  const [paused, setPaused] = useState<boolean | null>(null);
  const reducedMotion = useReducedMotion();
  const playing = !(paused ?? reducedMotion);
  const current = scenes[index];

  // Show the next scene now and then, until the visitor picks one.
  useEffect(() => {
    if (!playing || chosen) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % scenes.length),
      SECONDS_PER_SCENE * 1000,
    );
    return () => clearInterval(timer);
  }, [playing, chosen, scenes.length]);

  return (
    <div className={`flex flex-col ${className}`}>
      <MlCanvas
        shape={current.shape}
        playing={playing}
        className="h-64 w-full sm:h-80 lg:h-auto lg:min-h-0 lg:flex-1"
      />
      <p className="min-h-12 text-center text-sm text-on-dark-muted">
        {current.caption}
      </p>
      <div
        role="group"
        aria-label="Choose the animation"
        className="mt-3 flex flex-wrap justify-center gap-2"
      >
        {scenes.map(({ shape, label }, i) => (
          <button
            key={shape}
            type="button"
            aria-pressed={i === index}
            onClick={() => {
              setIndex(i);
              setChosen(true);
            }}
            className={`min-h-11 cursor-pointer rounded-full border px-4 text-xs font-bold transition duration-200 active:scale-95 ${
              i === index
                ? "border-white bg-white text-dark-tile dark:text-page"
                : "border-white/40 text-white hover:border-white hover:bg-white/15"
            }`}
          >
            {label}
          </button>
        ))}
        <button
          type="button"
          aria-label={playing ? "Pause animation" : "Play animation"}
          onClick={() => setPaused(playing)}
          className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/40 text-white transition duration-200 hover:border-white hover:bg-white/15 active:scale-95"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-4 fill-current"
          >
            <path
              d={playing ? "M6 4h4v16H6zM14 4h4v16h-4z" : "M7 4l13 8-13 8z"}
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
