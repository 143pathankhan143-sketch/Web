import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * Studio-quality image-based lighting via three's built-in
 * RoomEnvironment (no extra dependencies) — gives metals real
 * reflections instead of flat plastic shading.
 */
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

function FloatingShapes() {
  const group = useRef<THREE.Group>(null);
  const icosa = useRef<THREE.Mesh>(null);
  const torus = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const d = Math.min(delta, 0.05); // clamp tab-switch spikes

    // Scroll factor: 0 at top → 1 when one viewport has scrolled
    const vh = Math.max(window.innerHeight, 1);
    const s = Math.min((window.scrollY || 0) / vh, 1.2);

    if (group.current) {
      group.current.rotation.y += d * 0.12;
      // Scroll-reactive: shapes tilt & drift as the hero scrolls away
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        s * 0.55,
        0.06,
      );
      group.current.position.y = THREE.MathUtils.lerp(
        group.current.position.y,
        -s * 0.7,
        0.06,
      );
      // Subtle pointer parallax (lerped — never snaps)
      group.current.position.x = THREE.MathUtils.lerp(
        group.current.position.x,
        state.pointer.x * 0.35,
        0.04,
      );
    }
    if (icosa.current) {
      icosa.current.rotation.x += d * 0.18;
      icosa.current.rotation.y += d * 0.14;
      icosa.current.position.y = 0.55 + Math.sin(t * 0.8) * 0.14;
    }
    if (torus.current) {
      torus.current.rotation.z += d * 0.1;
      torus.current.rotation.x = Math.sin(t * 0.5) * 0.3;
      torus.current.position.y = -0.85 + Math.cos(t * 0.6) * 0.12;
    }
  });

  return (
    <group ref={group}>
      {/* Violet metallic icosahedron — primary */}
      <mesh ref={icosa} position={[0.55, 0.55, 0]}>
        <icosahedronGeometry args={[1.05, 0]} />
        <meshStandardMaterial
          color="#A78BFA"
          roughness={0.12}
          metalness={0.85}
          flatShading
        />
      </mesh>
      {/* Mint metallic torus — secondary */}
      <mesh ref={torus} position={[-0.85, -0.85, 0.4]}>
        <torusGeometry args={[0.68, 0.2, 16, 48]} />
        <meshStandardMaterial color="#55D6BE" roughness={0.18} metalness={0.7} />
      </mesh>
      {/* Ivory wireframe sphere — bright accent that bloom can catch */}
      <mesh position={[-0.35, 1.15, -0.7]}>
        <sphereGeometry args={[0.42, 20, 20]} />
        <meshBasicMaterial color="#F4F1EA" wireframe transparent opacity={0.85} />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.5], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <StudioEnvironment />
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 8]} intensity={1.4} />
      <directionalLight position={[-6, -2, 4]} intensity={0.45} color="#55D6BE" />
      <FloatingShapes />
      <EffectComposer multisampling={4}>
        <Bloom
          intensity={0.5}
          luminanceThreshold={0.72}
          luminanceSmoothing={0.25}
          mipmapBlur
        />
        <Vignette offset={0.28} darkness={0.6} />
      </EffectComposer>
    </Canvas>
  );
}
