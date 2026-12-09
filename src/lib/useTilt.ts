import { useRef, type PointerEvent as ReactPointerEvent } from "react";

/**
 * 3D perspective tilt for cards — pure CSS vars, zero bundle cost.
 * Mouse-only; respects prefers-reduced-motion; resets on leave.
 */
export function useTilt<T extends HTMLElement>(maxDeg = 7) {
  const ref = useRef<T>(null);

  const onPointerMove = (e: ReactPointerEvent<T>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--tilt-x", `${((0.5 - py) * maxDeg).toFixed(2)}deg`);
    el.style.setProperty("--tilt-y", `${((px - 0.5) * maxDeg).toFixed(2)}deg`);
    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
  };

  const onPointerLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
  };

  return { ref, onPointerMove, onPointerLeave };
}
