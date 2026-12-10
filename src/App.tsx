import { lazy, Suspense, useEffect, useState } from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";
import Portfolio from "./components/sections/Portfolio";
import About from "./components/sections/About";
import Process from "./components/sections/Process";
import Contact from "./components/sections/Contact";
import Preloader from "./components/ui/Preloader";
import ScrollProgress from "./components/ui/ScrollProgress";
import { isHardwareWebGL } from "./lib/gpu";
import CustomCursor from "./components/ui/CustomCursor";
// Code-split: three.js must never sit in the main bundle (FCP/TTI)
const BackgroundScene = lazy(() => import("./components/canvas/BackgroundScene"));
const DragonMascot = lazy(() => import("./components/canvas/DragonMascot"));

/** Fine film-grain texture over the whole page (decorative, pointer-safe). */
const GRAIN_URL =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export default function App() {
  // Defer the heavy three.js background until AFTER window load and the
  // browser is idle — keeps shader compile off the critical path
  // (FCP/LCP/TTI stay clean;3D fades in once the page is interactive).
  const [bgReady, setBgReady] = useState(false);
  const [mascotReady, setMascotReady] = useState(false);
  useEffect(() => {
    let cancelled = false;
    const start = () => {
      if (cancelled) return;
      const ric = (
        window as Window & {
          requestIdleCallback?: (
            cb: () => void,
            opts?: { timeout: number },
          ) => number;
        }
      ).requestIdleCallback;
      if (typeof ric === "function") {
        ric.call(
          window,
          () => {
            if (cancelled) return;
            setBgReady(true);
            // Gate the mascot chunk on GPU tier — software renderers never
            // even download it (probe has zero deps, runs here once).
            setMascotReady(isHardwareWebGL());
          },
          { timeout: 5000 },
        );
      } else {
        window.setTimeout(() => {
          if (cancelled) return;
          setBgReady(true);
          setMascotReady(isHardwareWebGL());
        }, 2500);
      }
    };
    const t = window.setTimeout(start, 500);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, []);

  return (
    <>
      <Preloader />
      <ScrollProgress />
      <CustomCursor />

      {/* Grain overlay — subtle texture so flat colors don't feel "template" */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[80] opacity-[0.06] mix-blend-soft-light"
        style={{ backgroundImage: GRAIN_URL, backgroundSize: "180px 180px" }}
      />

      {/* Page-wide 3D background (single shared WebGL context) */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0"
      >
        {bgReady && (
          <Suspense fallback={null}>
            <BackgroundScene />
          </Suspense>
        )}
      </div>

      {/* Dragon mascot overlay — floats above content, never blocks clicks */}
      <div
        aria-hidden
        className="mascot-overlay pointer-events-none fixed inset-0 z-30"
      >
        {mascotReady && (
          <Suspense fallback={null}>
            <DragonMascot />
          </Suspense>
        )}
      </div>

      {/* Content stack — dark sections let the 3D background show through */}
      <div className="relative z-10">
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <Navbar />
        <main id="main">
          <Hero />
          <Services />
          <Portfolio />
          <About />
          <Process />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
