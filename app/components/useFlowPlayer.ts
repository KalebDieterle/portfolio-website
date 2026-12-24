"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Flow } from "../data/content";

const STAY_MS = 1000;
export const TRAVEL_MS = 480;

/** Where the example item is: at a stop, or on its way to the next one. */
export interface Progress {
  stop: number;
  moving: boolean;
}

const wantsCalm = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Walks the example item along its route once, then rests on the last stop.
 * Starts when the drawing is first well in view, or at once with `playNow`.
 * With reduced motion it never starts by itself and shows the finished drawing.
 */
export function useFlowPlayer(flow: Flow, playNow: boolean) {
  const stops = flow.example?.route.length ?? 0;
  const [progress, setProgress] = useState<Progress | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const frame = useRef<HTMLDivElement>(null);

  const stop = useCallback(() => {
    clearTimeout(timer.current);
    setProgress(null);
  }, []);

  const play = useCallback(() => {
    clearTimeout(timer.current);
    const arrive = (at: number) => {
      setProgress({ stop: at, moving: false });
      timer.current = setTimeout(() => {
        if (at === stops - 1) return setProgress(null);
        setProgress({ stop: at, moving: true });
        timer.current = setTimeout(() => arrive(at + 1), TRAVEL_MS);
      }, STAY_MS);
    };
    arrive(0);
  }, [stops]);

  useEffect(() => {
    const element = frame.current;
    if (!element || !stops || wantsCalm()) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        play();
      },
      { threshold: playNow ? 0 : 0.6 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      clearTimeout(timer.current);
    };
  }, [play, playNow, stops]);

  return { frame, progress, play, stop };
}
