"use client";

import { useEffect, useState } from "react";

const phrases = ["Web Developer", "IT Support", "Full-stack Developer"];

export function TypingLine() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % phrases.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <p className="typing-line">
      <span>{phrases[index]}</span>
      <span className="typing-cursor" aria-hidden="true">
        |
      </span>
    </p>
  );
}
