import { useReveal } from "../../lib/animations/useReveal";

const steps = [
  {
    num: "01",
    title: "Discover",
    body: "We listen — your goals, your audience, your budget. No assumptions.",
  },
  {
    num: "02",
    title: "Plan",
    body: "A clear scope, timeline, and quote. You approve before anything begins.",
  },
  {
    num: "03",
    title: "Design",
    body: "Concepts, feedback rounds, and a final design you're genuinely happy with.",
  },
  {
    num: "04",
    title: "Develop",
    body: "We build it, test it on real devices, and fix everything we find.",
  },
  {
    num: "05",
    title: "Deliver",
    body: "Launch, handover, and guidance — so you're never left guessing.",
  },
] as const;

/** Five-step process timeline — Discover → Deliver (brief §6). */
export default function Process() {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      id="process"
      ref={ref}
      aria-labelledby="process-heading"
      className="bg-ink py-24 text-ivory"
    >
      <div className="container-page">
        <p data-reveal className="eyebrow text-mint">
          How we work
        </p>
        <h2
          id="process-heading"
          data-reveal
          className="mt-4 max-w-2xl font-display text-3xl font-bold sm:text-4xl"
        >
          Five steps from first call to launch day.
        </h2>

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step) => (
            <li
              key={step.num}
              data-reveal
              className="relative rounded-lg border border-white/10 bg-white/[0.03] p-5 transition-colors duration-300 hover:border-mint/40"
            >
              <span
                aria-hidden
                className="font-display text-3xl font-bold text-violet/80"
              >
                {step.num}
              </span>
              <h3 className="mt-3 font-display text-base font-semibold">
                {step.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ivory/65">
                {step.body}
              </p>
            </li>
          ))}
        </ol>

        <p data-reveal className="mt-8 text-sm text-ivory/50">
          Every stage keeps you in the loop — you approve before we move on.
        </p>
      </div>
    </section>
  );
}
