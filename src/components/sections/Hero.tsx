import { Suspense, lazy, useEffect, useLayoutEffect, useMemo, useState } from "react";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import gsap from "gsap";
import { brand } from "../../config/site";
import AnimatedWord from "../ui/AnimatedWord";

// 3D scene is code-split — never blocks first contentful paint (brief §8)
const HeroScene = lazy(() => import("../canvas/HeroScene"));

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

/**
 * Static-first hero with an optional lazy-loaded 3D centerpiece.
 * Fallback layers (always present): gradient orbs + grid — shown when
 * WebGL is unavailable or the user prefers reduced motion.
 */
export default function Hero() {
  const reduced = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );
  const [webgl] = useState(() => hasWebGL());
  const [sceneReady, setSceneReady] = useState(false);

  // Defer the heavy three.js chunk until after first paint + window load,
  // so it never competes with LCP/FCP (perf audit: unused JS off critical path)
  useEffect(() => {
    let done = false;
    const start = () => {
      if (done) return;
      done = true;
      setSceneReady(true);
    };
    const t = window.setTimeout(start, 1800);
    return () => window.clearTimeout(t);
  }, []);

  const show3d = webgl && !reduced && sceneReady;

  // Entrance animation (no ScrollTrigger — hero is above the fold)
  useLayoutEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-anim]", {
        opacity: 0,
        y: 32,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.12,
        delay: 0.1,
      });
    });
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-ink text-ivory"
    >
      {/* Static decorative layers (aria-hidden) — also the no-WebGL fallback */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <div
          className="absolute top-[-20%] right-[-10%] h-[520px] w-[520px] rounded-full opacity-35 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(167,139,250,0.55) 0%, rgba(85,214,190,0.18) 45%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-[-25%] left-[-15%] h-[420px] w-[420px] rounded-full opacity-25 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(85,214,190,0.5) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(244,241,234,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(244,241,234,0.6) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(ellipse at 70% 40%, black 30%, transparent 75%)",
          }}
        />
      </div>

      {/* 3D centerpiece — desktop only, lazy chunk, pointer-events pass-through */}
      {show3d && (
        <div
          aria-hidden
          className="absolute inset-y-0 right-0 z-0 hidden w-[52%] md:block"
        >
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </div>
      )}

      <div className="container-page relative z-10 flex min-h-[88vh] flex-col justify-center py-24">
        <p data-hero-anim className="eyebrow text-mint">
          <span className="inline-block h-2 w-2 rounded-full bg-mint" aria-hidden />
          {brand.tagline}
        </p>

        <h1
          id="hero-heading"
          data-hero-anim
          className="mt-6 max-w-4xl font-display text-4xl leading-[1.05] font-bold tracking-tight sm:text-5xl lg:text-6xl"
        >
          We Build Digital Experiences That Get Your Business{" "}
          <AnimatedWord />
        </h1>

        <p
          data-hero-anim
          className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/75"
        >
          {brand.name} is a {brand.descriptor.toLowerCase()} crafting design,
          websites, and engaging brand experiences — built to help growing
          businesses get noticed and win customers.
        </p>

        <div data-hero-anim className="mt-10 flex flex-wrap gap-4">
          <a href="#work" className="btn btn-primary">
            Explore Our Work
            <ArrowDown aria-hidden size={16} />
          </a>
          <a href="#contact" className="btn btn-secondary">
            Let's Talk
            <ArrowUpRight aria-hidden size={16} />
          </a>
        </div>

        <p data-hero-anim className="mt-16 text-xs tracking-wide text-ivory/40">
          Based in Latur, Maharashtra — working with businesses across India and
          beyond.
        </p>
      </div>
    </section>
  );
}
