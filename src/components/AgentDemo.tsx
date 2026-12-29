"use client";

import { useEffect, useRef, useState } from "react";
import type { AgentRun } from "@/data/portfolio";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { whenIdle } from "@/lib/whenIdle";

const TICK_MS = 60;
const QUESTION_CHARS_PER_TICK = 2;
const SQL_CHARS_PER_TICK = 8;
const STEP_TICKS = 5;

/** Shows the first letters; the rest keeps its space, so nothing jumps. */
function Typed({ text, count }: { text: string; count: number }) {
  return (
    <>
      {text.slice(0, count)}
      <span className="invisible">{text.slice(count)}</span>
    </>
  );
}

/** A short replay of one agent run: question, steps, SQL and chart. */
export function AgentDemo({ run }: { run: AgentRun }) {
  const { title, question, steps, sql, rows, summary } = run;
  const areaRef = useRef<HTMLDivElement>(null);
  const [tick, setTick] = useState(0);
  const [started, setStarted] = useState(false);
  const reducedMotion = useReducedMotion();

  // When each part of the replay happens, counted in ticks.
  const questionDone = Math.ceil(question.length / QUESTION_CHARS_PER_TICK);
  const schemaDone = questionDone + STEP_TICKS;
  const sqlDone = schemaDone + Math.ceil(sql.length / SQL_CHARS_PER_TICK);
  const checkDone = sqlDone + STEP_TICKS;
  const end = checkDone + STEP_TICKS;
  const doneAt = [schemaDone, sqlDone, checkDone, end];

  const now = reducedMotion ? end : tick;
  const finished = now >= end;
  const highest = Math.max(...rows.map(({ value }) => value));

  useEffect(() => {
    if (!areaRef.current) return;
    const watcher = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setStarted(true),
      { threshold: 0.4 },
    );
    const area = areaRef.current;
    const cancel = whenIdle(() => watcher.observe(area));
    return () => {
      cancel();
      watcher.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!started || finished) return;
    const timer = setInterval(() => setTick((t) => t + 1), TICK_MS);
    return () => clearInterval(timer);
  }, [started, finished]);

  return (
    <div
      ref={areaRef}
      className="rounded-2xl border border-white/15 bg-black/30 text-sm text-white"
    >
      <div className="flex min-h-12 items-center justify-between gap-3 border-b border-white/15 pr-2 pl-5">
        <p className="font-mono text-xs text-on-dark-label">{title}</p>
        {!reducedMotion && (
          <button
            type="button"
            onClick={() => setTick(0)}
            className={`min-h-11 cursor-pointer rounded-full px-4 text-xs font-bold hover:bg-white/15 ${finished ? "" : "invisible"}`}
          >
            Replay
          </button>
        )}
      </div>
      <p className="sr-only">{summary}</p>

      <div aria-hidden="true" className="space-y-4 p-5">
        <p className="ml-auto w-fit rounded-2xl rounded-br-sm bg-accent px-4 py-2 font-semibold">
          <Typed text={question} count={now * QUESTION_CHARS_PER_TICK} />
        </p>

        <ul className="flex flex-wrap gap-2 font-mono text-xs">
          {steps.map((step, i) => {
            const done = now >= doneAt[i];
            const active = !done && now >= (doneAt[i - 1] ?? questionDone);
            return (
              <li
                key={step}
                className={`rounded-full border px-3 py-1 transition-colors duration-200 ${
                  done
                    ? "border-emerald-300/60 text-emerald-200"
                    : active
                      ? "border-white bg-white/15"
                      : "border-white/20 text-on-dark-muted"
                }`}
              >
                {step}
                <span className={done ? "" : "invisible"}> ✓</span>
              </li>
            );
          })}
        </ul>

        <pre className="rounded-xl bg-black/40 p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-cyan-200">
          <Typed
            text={sql}
            count={Math.max(0, now - schemaDone) * SQL_CHARS_PER_TICK}
          />
        </pre>

        <ul className="space-y-2">
          {rows.map(({ label, value }, i) => (
            <li
              key={label}
              className="grid grid-cols-[8.5rem_1fr_3rem] items-center gap-3 text-xs"
            >
              <span
                className={`truncate text-on-dark-muted transition-opacity duration-500 ${finished ? "" : "opacity-0"}`}
              >
                {label}
              </span>
              <span
                className="h-3 origin-left rounded-full bg-indigo-400 transition-transform duration-500"
                style={{
                  transform: `scaleX(${finished ? value / highest : 0})`,
                  transitionDelay: finished ? `${i * 60}ms` : "0ms",
                }}
              />
              <span
                className={`text-right font-bold transition-opacity duration-500 ${finished ? "" : "opacity-0"}`}
              >
                ${value}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
