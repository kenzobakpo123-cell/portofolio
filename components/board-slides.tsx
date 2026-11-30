"use client";

import type { ReactNode } from "react";
import { useCallback, useEffect, useRef, useState } from "react";

const SLIDE_MS = 7000;

export function BoardSlides({ children }: { children: ReactNode }) {
  const boardRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [paused, setPaused] = useState(false);

  const setPausedState = useCallback((next: boolean) => {
    pausedRef.current = next;
    setPaused(next);
  }, []);

  const goTo = useCallback((next: number) => {
    const board = boardRef.current;
    if (!board) return;

    const panels = Array.from(board.querySelectorAll<HTMLElement>(":scope > .panel"));
    if (!panels.length) return;

    const target = ((next % panels.length) + panels.length) % panels.length;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    board.scrollTo({ left: target * board.clientWidth, behavior: reduced ? "auto" : "smooth" });
    setIndex(target);
  }, []);

  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;

    const panels = Array.from(board.querySelectorAll<HTMLElement>(":scope > .panel"));
    setCount(panels.length);

    let frame = 0;
    const sync = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const next = Math.round(board.scrollLeft / board.clientWidth);
        setIndex(Math.max(0, Math.min(panels.length - 1, next)));
      });
    };

    board.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);

    return () => {
      cancelAnimationFrame(frame);
      board.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [children]);

  useEffect(() => {
    if (paused || !count) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      if (!pausedRef.current && !document.hidden) goTo(index + 1);
    }, SLIDE_MS);

    return () => window.clearInterval(timer);
  }, [count, goTo, index, paused]);

  const pause = () => setPausedState(true);

  return (
    <>
      <div
        ref={boardRef}
        className="board"
        onPointerDown={pause}
        onWheel={pause}
        onTouchStart={pause}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") goTo(index + 1);
          if (event.key === "ArrowLeft") goTo(index - 1);
        }}
      >
        {children}
      </div>

      {count > 0 ? (
        <div className="slide-controls" aria-label="Navigasi slide">
          <button type="button" onClick={() => goTo(index - 1)} aria-label="Slide sebelumnya">
            ←
          </button>
          <div className="slide-dots" role="tablist" aria-label="Pilih slide">
            {Array.from({ length: count }, (_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Slide ${i + 1}`}
                className={i === index ? "slide-dot is-active" : "slide-dot"}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
          <button type="button" onClick={() => goTo(index + 1)} aria-label="Slide berikutnya">
            →
          </button>
          <button
            type="button"
            className="slide-play"
            onClick={() => setPausedState(!paused)}
            aria-label={paused ? "Putar slide otomatis" : "Jeda slide otomatis"}
          >
            {paused ? "Putar" : "Jeda"}
          </button>
          <span className="slide-count">
            {index + 1}/{count}
          </span>
          <span className="slide-progress" aria-hidden="true">
            <span
              key={`${index}:${paused}`}
              style={{ animationPlayState: paused ? "paused" : "running" }}
            />
          </span>
        </div>
      ) : null}
    </>
  );
}
