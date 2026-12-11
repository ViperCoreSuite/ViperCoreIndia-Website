"use client";

import { useEffect, useState } from "react";

/* The hero's second line: "POS for" stays put and the trade under it changes
 * every few seconds. Every trade sits in the same grid cell, so the line is
 * always as wide as the longest one and nothing around it moves.
 *
 * Screen readers get one fixed sentence instead of a word that keeps
 * changing. With reduced motion the first trade stays up and nothing rotates.
 * The rotation also stops while the pointer is over it or the tab is hidden. */

const TRADES = [
  "restaurants",
  "small cafes",
  "busy cafes",
  "food trucks",
  "bakeries",
  "cloud kitchens",
  "canteens",
  "bars",
];

const HOLD_MS = 2200;

export function RotatingTrade() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % TRADES.length);
    }, HOLD_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <>
      <span className="sr-only">restaurants, cafes, food trucks, bakeries and cloud kitchens.</span>
      <span
        aria-hidden
        className="rotor"
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
      >
        {TRADES.map((trade, i) => (
          <span
            key={trade}
            className="rotor__word"
            data-state={i === index ? "in" : i === (index - 1 + TRADES.length) % TRADES.length ? "out" : "wait"}
          >
            {trade}.
          </span>
        ))}
      </span>
    </>
  );
}
