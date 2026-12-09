import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * Page-wide 3D background — ONE WebGL context shared by the whole site.
 * Mounted fixed behind the content stack; only visible through the dark
 * sections (Hero / Work / Process), which sit above it with partial
 * ink overlays for text contrast.
 *
 * - Desktop: bloom + vignette. Mobile ("lite"): plain render, lower DPR.
 * - Pauses (frameloop=never) when no dark section is on screen or the
 *   tab is hidden — saves battery during ivory sections.
 * - Reduced-motion / no-WebGL: renders nothing (CSS glow fallbacks show).
 */

function hasWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (c.getContext("webgl2") || c.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

function StudioEnvironment() {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const envMap = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envMap.texture;
    return () => {
      scene.environment = null;
      envMap.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  return null;
}

type ShapeDef = {
  kind: "ico" | "torus" | "sphere" | "octa";
  position: [number, number, number];
  color: string;
  scale: number;
  phase: number;
};

// Right/top biased at the top of the page (hero composition), spread
// across the viewport as the visitor scrolls.
const SHAPES: ShapeDef[] = [
  { kind: "ico", position: [2.3, 0.9, 0], color: "#A78BFA", scale: 1.15, phase: 0 },
  { kind: "torus", position: [-2.6, 1.4, -0.5], color: "#55D6BE", scale: 0.9, phase: 1.3 },
  { kind: "octa", position: [2.7, -1.6, -0.8], color: "#A78BFA", scale: 0.7, phase: 2.6 },
  { kind: "torus", position: [-2.2, -1.7, 0.2], color: "#55D6BE", scale: 0.75, phase: 3.9 },
  { kind: "sphere", position: [0.4, 2.1, -1.2], color: "#F4F1EA", scale: 0.55, phase: 5.1 },
  { kind: "ico", position: [-0.6, -2.3, -0.6], color: "#A78BFA", scale: 0.6, phase: 6.4 },
];

function DriftingShapes({ lite }: { lite: boolean }) {
  const group = useRef<THREE.Group>(null);
  const items = useRef<(THREE.Group | null)[]>([]);
  const shapes = lite ? SHAPES.slice(0, 3) : SHAPES;
  const acc = useRef(0);

  useFrame((state, delta) => {
    // Throttle to ~24fps on lite devices — halves software-render cost
    if (lite) {
      acc.current += delta;
      if (acc.current < 1 / 24) return;
      acc.current = 0;
    }
    const d = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - doc.clientHeight);
    const s = Math.min(window.scrollY / maxScroll, 1); // 0 → 1 across page

    if (group.current) {
      // Journey: slow full rotation + drift across the whole page scroll
      group.current.rotation.y = s * Math.PI * 1.6 + t * 0.03;
      group.current.position.y = -s * 1.4;
      // Pointer parallax (lerped)
      group.current.position.x = THREE.MathUtils.lerp(
        group.current.position.x,
        state.pointer.x * 0.5,
        0.05,
      );
    }

    shapes.forEach((def, i) => {
      const el = items.current[i];
      if (!el) return;
      el.rotation.x += d * (0.12 + (i % 3) * 0.05);
      el.rotation.y += d * (0.1 + (i % 2) * 0.06);
      // Gentle individual float
      el.position.y =
        def.position[1] + Math.sin(t * 0.6 + def.phase) * 0.35;
      el.position.x =
        def.position[0] + Math.cos(t * 0.45 + def.phase) * 0.25;
    });
  });

  return (
    <group ref={group}>
      {shapes.map((def, i) => (
        <group
          key={i}
          ref={(el) => {
            items.current[i] = el;
          }}
          position={def.position}
          scale={def.scale}
        >
          {def.kind === "ico" && (
            <mesh>
              <icosahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color={def.color}
                roughness={lite ? 0.35 : 0.14}
                metalness={lite ? 0.45 : 0.85}
                flatShading
              />
            </mesh>
          )}
          {def.kind === "torus" && (
            <mesh>
              <torusGeometry args={[0.8, 0.24, 14, 42]} />
              <meshStandardMaterial
                color={def.color}
                roughness={lite ? 0.35 : 0.2}
                metalness={lite ? 0.45 : 0.7}
              />
            </mesh>
          )}
          {def.kind === "octa" && (
            <mesh>
              <octahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color={def.color}
                roughness={lite ? 0.35 : 0.18}
                metalness={lite ? 0.45 : 0.8}
                flatShading
              />
            </mesh>
          )}
          {def.kind === "sphere" && (
            <mesh>
              <sphereGeometry args={[1, 18, 18]} />
              <meshBasicMaterial color={def.color} wireframe transparent opacity={0.7} />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
}

export default function BackgroundScene() {
  const [ok] = useState(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return false;
    return hasWebGL();
  });
  const [lite, setLite] = useState(() => window.innerWidth < 768);
  const [active, setActive] = useState(true);

  // Resize: switch lite/desktop settings
  useEffect(() => {
    const onResize = () => setLite(window.innerWidth < 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Pause rendering when no dark section is visible or tab is hidden
  useEffect(() => {
    const darkSections = document.querySelectorAll<HTMLElement>("[data-bg3d]");
    if (darkSections.length === 0) return;

    let anyVisible = false;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const el = e.target as HTMLElement & { _vis?: boolean };
          el._vis = e.isIntersecting;
        });
        anyVisible = Array.from(darkSections).some(
          (el) => (el as HTMLElement & { _vis?: boolean })._vis,
        );
        setActive(anyVisible && !document.hidden);
      },
      { rootMargin: "10% 0px" },
    );
    darkSections.forEach((el) => io.observe(el));

    const onVis = () =>
      setActive(anyVisible && !document.hidden);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  if (!ok) return null;

  return (
    <Canvas
      dpr={lite ? [1, 1] : [1, 1.6]}
      camera={{ position: [0, 0, 7.5], fov: 46 }}
      gl={{ antialias: !lite, alpha: true, powerPreference: "high-performance" }}
      frameloop={active ? "always" : "never"}
      style={{ pointerEvents: "none" }}
    >
      {!lite && <StudioEnvironment />}
      <ambientLight intensity={lite ? 0.7 : 0.4} />
      <directionalLight position={[5, 6, 8]} intensity={lite ? 2.0 : 1.3} />
      <directionalLight position={[-6, -3, 4]} intensity={0.5} color="#55D6BE" />
      <DriftingShapes lite={lite} />
      {!lite && (
        <EffectComposer multisampling={4}>
          <Bloom
            intensity={0.45}
            luminanceThreshold={0.72}
            luminanceSmoothing={0.25}
            mipmapBlur
          />
          <Vignette offset={0.3} darkness={0.55} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
