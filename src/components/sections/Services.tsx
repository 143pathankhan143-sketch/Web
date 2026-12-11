import type { LucideIcon } from "lucide-react";
import PenTool from "lucide-react/icons/pen-tool";
import Share2 from "lucide-react/icons/share-2";
import Video from "lucide-react/icons/video";
import Globe from "lucide-react/icons/globe";
import Boxes from "lucide-react/icons/boxes";
import LayoutTemplate from "lucide-react/icons/layout-template";
import { services } from "../../config/site";
import { useReveal } from "../../lib/animations/useReveal";
import TiltCard from "../ui/TiltCard";

const icons: Record<string, LucideIcon> = {
  PenTool,
  Share2,
  Video,
  Globe,
  Boxes,
  LayoutTemplate,
};

export default function Services() {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      id="services"
      ref={ref}
      aria-labelledby="services-heading"
      className="bg-ivory py-24"
    >
      <div className="container-page">
        <p data-reveal className="eyebrow text-violet">What we do</p>
        <h2
          id="services-heading"
          data-reveal
          className="mt-4 max-w-2xl font-display text-3xl font-bold sm:text-4xl"
        >
          Everything your brand needs to look — and perform — better online.
        </h2>
        <p data-reveal className="mt-4 max-w-2xl text-ink/70">
          Clear, practical services for local businesses, startups, and growing
          brands. No jargon — just work that gets results.
        </p>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = icons[service.icon];
            return (
              <TiltCard
                as="li"
                key={service.id}
                data-reveal
                className="group rounded-lg border border-ink/10 bg-white p-6 shadow-[var(--shadow-card)] transition-all duration-300 hover:shadow-[var(--shadow-card-hover)]"
              >
                <span
                  aria-hidden
                  className="flex h-12 w-12 items-center justify-center rounded-md bg-violet/25 text-ink transition-colors group-hover:bg-violet"
                >
                  <Icon size={22} strokeWidth={1.75} />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  {service.description}
                </p>
              </TiltCard>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
