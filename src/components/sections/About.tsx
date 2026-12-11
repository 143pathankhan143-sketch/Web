import { useReveal } from "../../lib/animations/useReveal";
import TiltCard from "../ui/TiltCard";
import { brand } from "../../config/site";

/**
 * About — genuine studio intro only. No team size, history, awards,
 * or credentials are invented (brief §9 honesty policy).
 */
export default function About() {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      aria-labelledby="about-heading"
      className="bg-ivory py-24 [content-visibility:auto] [contain-intrinsic-size:auto_620px]"
    >
      <div className="container-page grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <p data-reveal className="eyebrow text-violet">
            About the studio
          </p>
          <h2
            id="about-heading"
            data-reveal
            className="mt-4 font-display text-3xl font-bold sm:text-4xl"
          >
            A small studio with big standards.
          </h2>
          <div data-reveal className="mt-5 space-y-4 leading-relaxed text-ink/75">
            <p>
              {brand.name} is a {brand.descriptor.toLowerCase()} based in{" "}
              <strong className="text-ink">Latur, Maharashtra</strong>, working
              with businesses across India. We combine design, technology, and
              practical business sense to build digital presence that actually
              helps you grow.
            </p>
            <p>
              We keep things simple: clear communication, honest timelines, and
              work we're proud to put our name on. No inflated claims — just
              craft that speaks for itself.
            </p>
          </div>
        </div>

        <ul className="grid gap-4 self-start">
          {[
            {
              title: "Honest by default",
              body: "Sample work is labelled as concept work. We only claim what we've actually done.",
            },
            {
              title: "Craft meets performance",
              body: "Premium visuals that stay fast and usable on everyday phones — not just on our screens.",
            },
            {
              title: "Clear, jargon-free communication",
              body: "You'll always know what's happening, what it costs, and what comes next.",
            },
          ].map((value) => (
            <TiltCard
              as="li"
              key={value.title}
              data-reveal
              className="rounded-lg border border-ink/10 bg-white p-5 shadow-[var(--shadow-card)]"
            >
              <h3 className="font-display text-base font-semibold">
                {value.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/70">
                {value.body}
              </p>
            </TiltCard>
          ))}
        </ul>
      </div>
    </section>
  );
}
