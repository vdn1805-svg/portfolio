"use client";

import { useEffect, useRef, useState } from "react";
import type { MlScene, ScenePalette, SceneShape } from "@/lib/mlScene";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { whenIdle } from "@/lib/whenIdle";

const SETTLE_MS = 4500;

type MlCanvasProps = {
  shape: SceneShape;
  palette?: ScenePalette;
  /** Moves all the time. Without it, the scene rests after a few seconds. */
  playing?: boolean;
  className?: string;
};

/** The 3D scene on its own. It is decoration, so screen readers skip it. */
export function MlCanvas({
  shape,
  palette = "color",
  playing,
  className = "",
}: MlCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [scene, setScene] = useState<MlScene | null>(null);
  const reducedMotion = useReducedMotion();
  const ambient = playing === undefined;
  const mayMove = ambient ? !reducedMotion : playing;

  // The drawing code loads after the page is ready, and only if the canvas is
  // on screen at this size. Text and buttons always come first.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let created: MlScene | null = null;
    let cancelLoading: (() => void) | undefined;
    let closed = false;

    const resizer = new ResizeObserver(() => {
      if (created) return created.resize();
      if (cancelLoading || canvas.clientWidth === 0) return;
      cancelLoading = whenIdle(async () => {
        const { createMlScene } = await import("@/lib/mlScene");
        if (closed) return;
        created = createMlScene(canvas, palette);
        created.resize();
        setScene(created);
      });
    });
    resizer.observe(canvas);
    return () => {
      closed = true;
      cancelLoading?.();
      resizer.disconnect();
      created?.stop();
      setScene(null);
    };
  }, [palette]);

  useEffect(() => scene?.setShape(shape), [scene, shape]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !scene || !mayMove) return;
    const area = canvas.closest("section") ?? canvas;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const settleLater = () => {
      clearTimeout(timer);
      if (ambient) timer = setTimeout(scene.stop, SETTLE_MS);
    };
    // Off screen the scene stops, so it never uses the battery for nothing.
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        scene.start();
        settleLater();
      } else {
        clearTimeout(timer);
        scene.stop();
      }
    });
    const onMove = (event: PointerEvent) => {
      const box = area.getBoundingClientRect();
      scene.setPointer(
        ((event.clientX - box.left) / box.width) * 2 - 1,
        ((event.clientY - box.top) / box.height) * 2 - 1,
      );
      scene.start();
      settleLater();
    };
    const onLeave = () => scene.setPointer(0, 0);

    watcher.observe(canvas);
    area.addEventListener("pointermove", onMove as EventListener);
    area.addEventListener("pointerleave", onLeave);
    return () => {
      clearTimeout(timer);
      watcher.disconnect();
      area.removeEventListener("pointermove", onMove as EventListener);
      area.removeEventListener("pointerleave", onLeave);
      scene.stop();
    };
  }, [ambient, mayMove, scene]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block transition-opacity duration-700 ${scene ? "" : "opacity-0"} ${className}`}
    />
  );
}
