import { useEffect, useState } from "react";
import { projects } from "../../config/projects";
import { useReveal } from "../../lib/animations/useReveal";
import TiltCard from "../ui/TiltCard";

/**
 * Work gallery. Every card carries a mandatory honesty label (concept,
 * demo, client, or live); visuals are real screenshots, video posters,
 * or CSS gradient fallbacks.
 */
/**
 * Grouped order ("line by line"): dental sites first, then other live
 * sites (clinics, stores), then client videos, then concepts last.
 */
const DENTAL_IDS = ["laturiya-dental", "sarda-dental"];
const groupRank = (project: (typeof projects)[number]) => {
  if (DENTAL_IDS.includes(project.id)) return 0;
  if (project.label === "Live Project") return 1;
  if (project.video) return 2;
  return 3;
};
const orderedProjects = [...projects].sort(
  (a, b) => groupRank(a) - groupRank(b),
);

export default function Portfolio() {
  const ref = useReveal<HTMLElement>();
  const [videoOpen, setVideoOpen] = useState<string | null>(null);

  /* Lightbox: Esc closes + lock background scroll while open */
  useEffect(() => {
    if (!videoOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVideoOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [videoOpen]);

  return (
    <section
      id="work"
      ref={ref}
      aria-labelledby="work-heading"
      data-bg3d
      className="relative bg-ink/65 py-24 text-ivory"
    >
      {/* CSS glow fallback when WebGL/reduced-motion disables the 3D layer */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute top-1/4 right-[-8%] h-80 w-80 rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(167,139,250,0.5), transparent 70%)" }}
        />
      </div>
      <div className="container-page relative">
        <p data-reveal className="eyebrow text-mint">Selected work</p>
        <h2
          id="work-heading"
          data-reveal
          className="mt-4 max-w-2xl font-display text-3xl font-bold sm:text-4xl"
        >
          Work that shows our range.
        </h2>
        <p data-reveal className="mt-4 max-w-2xl text-sm text-ivory/60">
          Every piece is labelled so you know exactly what it is — a live
          site, client work, or an original concept by NEXORA.
        </p>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {orderedProjects.map((project) => (
            <TiltCard
              as="li"
              key={project.id}
              data-reveal
              className="group overflow-hidden rounded-lg border border-white/10 bg-white/[0.03] transition-all duration-300 hover:border-mint/40"
            >
              {/* Screenshot / video poster over a gradient fallback */}
              <div
                className="relative h-44 w-full overflow-hidden"
                style={{ background: project.gradient }}
              >
                {project.video ? (
                  <button
                    type="button"
                    onClick={() => setVideoOpen(project.video ?? null)}
                    aria-label={`Play ${project.title}`}
                    className="block h-full w-full cursor-pointer"
                  >
                    <video
                      src={`${import.meta.env.BASE_URL}${project.video.slice(1)}`}
                      poster={`${import.meta.env.BASE_URL}${project.image.slice(1)}`}
                      muted
                      loop
                      autoPlay
                      playsInline
                      preload="metadata"
                      className="pointer-events-none h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                    <span
                      aria-hidden
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/40 bg-ink/70 text-lg text-ivory backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                        ▶
                      </span>
                    </span>
                  </button>
                ) : (
                  <img
                    src={`${import.meta.env.BASE_URL}${project.image.slice(1)}`}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                )}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold tracking-wider text-mint uppercase">
                    {project.category}
                  </span>
                  <span className="rounded-full border border-violet/50 px-2.5 py-0.5 text-[11px] font-semibold text-violet">
                    {project.label}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-base font-semibold">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ivory/65">
                  {project.description}
                </p>
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 py-1.5 text-xs font-semibold tracking-wider text-mint uppercase transition-colors hover:text-violet"
                  >
                    Visit Site
                    <span aria-hidden>↗</span>
                  </a>
                )}
              </div>
            </TiltCard>
          ))}
        </ul>
      </div>

      {videoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Video player"
          onClick={() => setVideoOpen(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
        >
          <div className="relative" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setVideoOpen(null)}
              aria-label="Close video"
              className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-ink/80 text-ivory transition-colors hover:border-mint hover:text-mint"
            >
              ✕
            </button>
            <video
              src={`${import.meta.env.BASE_URL}${videoOpen.slice(1)}`}
              controls
              autoPlay
              playsInline
              className="max-h-[78vh] w-auto max-w-[92vw] rounded-lg border border-white/10"
            />
          </div>
        </div>
      )}
    </section>
  );
}
