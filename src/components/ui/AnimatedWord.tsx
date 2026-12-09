import { useEffect, useState } from "react";

const WORDS = ["Noticed.", "Chosen.", "Remembered.", "Recommended."];

const TYPE_MS = 90;
const DELETE_MS = 45;
const HOLD_MS = 1900;

/**
 * Typewriter word-rotator for the hero headline:
 * types a word, holds, deletes it, then types the next one — looping.
 * - prefers-reduced-motion: static first word, no animation.
 * - aria-hidden animated span + sr-only static text for screen readers.
 */
export default function AnimatedWord() {
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const [text, setText] = useState(WORDS[0]);
  const [deleting, setDeleting] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced) return;

    const word = WORDS[index];
    let timeout: number;

    if (!deleting) {
      if (text.length < word.length) {
        timeout = window.setTimeout(
          () => setText(word.slice(0, text.length + 1)),
          TYPE_MS,
        );
      } else {
        timeout = window.setTimeout(() => setDeleting(true), HOLD_MS);
      }
    } else {
      if (text.length > 0) {
        timeout = window.setTimeout(
          () => setText(word.slice(0, text.length - 1)),
          DELETE_MS,
        );
      } else {
        // Finished deleting — move to the next word immediately
        setDeleting(false);
        setIndex((i) => (i + 1) % WORDS.length);
        return;
      }
    }

    return () => window.clearTimeout(timeout);
  }, [text, deleting, index, reduced]);

  return (
    <>
      <span
        aria-hidden="true"
        className="inline-block min-w-[12ch] text-violet"
      >
        {text}
        <span className="cursor-blink font-light">|</span>
      </span>
      {/* Static text for assistive tech — the animation is decorative */}
      <span className="sr-only">noticed.</span>
    </>
  );
}
