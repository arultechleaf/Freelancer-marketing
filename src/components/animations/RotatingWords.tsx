"use client";
import { useEffect, useState } from "react";

/** Cycles through words with a slide-up animation. */
export default function RotatingWords({ words, interval = 2600 }: { words: string[]; interval?: number }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);
  return (
    <span className="rotating-words" aria-live="polite">
      <span key={index} className="rotating-words__item text-gradient">{words[index]}</span>
    </span>
  );
}
