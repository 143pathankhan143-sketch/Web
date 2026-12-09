import { useEffect, useState } from "react";

/** Thin violet→mint scroll progress bar fixed at the top of the viewport. */
export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Cache layout measurements — reading scrollHeight on every scroll
    // event forces a synchronous layout (Lighthouse "forced reflow").
    let max = 1;
    const measure = () => {
      const el = document.documentElement;
      max = Math.max(1, el.scrollHeight - el.clientHeight);
    };
    const onScroll = () => {
      setProgress(
        Math.min(1, Math.max(0, window.scrollY / max)),
      );
    };
    measure();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="fixed top-0 right-0 left-0 z-[60] h-[3px]"
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-violet to-mint"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
