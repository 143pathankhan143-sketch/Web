import { useEffect, useRef, useState } from "react";
import { brand } from "../../config/site";

/**
 * Wordmark preloader — shows for ~1.2s (or instantly under reduced
 * motion), fades out, then unmounts. Safety fallback guarantees it
 * never blocks the site for more than 4s.
 */
export default function Preloader() {
  const [fading, setFading] = useState(false);
  const [gone, setGone] = useState(false);
  const finished = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const minDelay = reduced ? 0 : 1200;
    const start = Date.now();

    const finish = () => {
      if (finished.current) return;
      finished.current = true;
      const wait = Math.max(0, minDelay - (Date.now() - start));
      window.setTimeout(() => {
        setFading(true);
        window.setTimeout(() => setGone(true), 550);
      }, wait);
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });

    const safety = window.setTimeout(finish, 4000);
    return () => {
      window.removeEventListener("load", finish);
      window.clearTimeout(safety);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink transition-opacity duration-500 ${
        fading ? "opacity-0" : "opacity-100"
      }`}
    >
      <span className="overflow-hidden font-display text-4xl font-bold tracking-tight text-ivory sm:text-5xl">
        {brand.name.split("").map((ch, i) => (
          <span
            key={`${ch}-${i}`}
            className="inline-block"
            style={{
              animation: "letterIn 0.5s cubic-bezier(0.22,1,0.36,1) both",
              animationDelay: `${i * 70}ms`,
            }}
          >
            {ch}
          </span>
        ))}
      </span>
      <span className="mt-4 text-[11px] font-semibold tracking-[0.35em] text-mint uppercase">
        {brand.tagline}
      </span>
    </div>
  );
}
