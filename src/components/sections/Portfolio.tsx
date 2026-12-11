import { projects } from "../../config/projects";
import { useReveal } from "../../lib/animations/useReveal";
import TiltCard from "../ui/TiltCard";

/**
 * Work gallery. Every card carries a mandatory honesty label (concept,
 * demo, client, or live); visuals are real screenshots, video posters,
 * or CSS gradient fallbacks.
 */
export default function Portfolio() {
  const ref = useReveal<HTMLElement>();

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
          {projects.map((project) => (
            <TiltCard
              as="li"
              key={project.id}
              data-reveal
              className="group overflow-hidden rounded-lg border border-white/10 bg-white/[0.03] transition-all duration-300 hover:border-mint/40"
            >
              {/* Screenshot / video poster over a gradient fallback */}
              <div
                aria-hidden
                className="relative h-44 w-full overflow-hidden"
                style={{ background: project.gradient }}
              >
                {project.video ? (
                  <video
                    src={project.video}
                    poster={project.image}
                    muted
                    loop
                    autoPlay
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                ) : (
                  <img
                    src={project.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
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
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-mint uppercase transition-colors hover:text-violet"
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
    </section>
  );
}
