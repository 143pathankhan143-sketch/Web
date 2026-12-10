import { useEffect, useMemo, useRef, useState } from "react";
import type { RefObject } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { isHardwareWebGL } from "../../lib/gpu";
import * as THREE from "three";

/**
 * NEXORA dragon mascot — interactive overlay companion.
 *
 * - Own small WebGL overlay canvas (transparent, pointer-events-none) so the
 *   mascot can float ABOVE page content without blocking clicks/nav.
 * - Single GLB (public/models/dragon.glb), no textures: the photo-accurate
 *   colour scheme (navy body, bronze belly, gold claws, cyan spike glow,
 *   magenta eyes, violet/cyan fresnel rim) is painted procedurally in the
 *   fragment shader via object-space masks.
 * - No rig: life comes from spring-follow, banking, breathing, bob + eye-glow
 *   blink. Mouse-only tracking (touch devices get the idle float).
 * - Reduced motion → static pose; tab hidden → frameloop never; WebGL
 *   unavailable → renders nothing (existing CSS glows stay as fallback).
 */

/* Photo palette (from user's reference image) */
const EYE_A = [-0.3, 0.4, 0.64];
const EYE_B = [0.3, 0.4, 0.64];
const EYE_R = 0.17;

type PointerState = { x: number; y: number; t: number; active: boolean };

export default function DragonMascot() {
  const reduced = useMemo(
    () =>
      typeof matchMedia === "function" &&
      matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );
  const gpuOk = useMemo(() => isHardwareWebGL(), []);
  const mobile = useMemo(
    () => typeof innerWidth !== "undefined" && innerWidth < 768,
    [],
  );
  const ptr = useRef<PointerState>({ x: 0, y: 0, t: -99, active: false });
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return; // touch: idle float only
      ptr.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      ptr.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
      ptr.current.t = performance.now() / 1000;
      ptr.current.active = true;
    };
    const onVis = () => setPaused(document.hidden);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  if (!gpuOk) return null;

  return (
    <Canvas
      frameloop={
        paused ? "never" : reduced || mobile ? "demand" : "always"
      }
      dpr={mobile ? [1, 1] : [1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 6], fov: 40 }}
      style={{ width: "100%", height: "100%" }}
    >
      <Dragon ptr={ptr} reduced={reduced} fps={mobile && !reduced ? 24 : 0} />
    </Canvas>
  );
}

function Dragon({
  ptr,
  reduced,
  fps,
}: {
  ptr: RefObject<PointerState>;
  reduced: boolean;
  fps: number;
}) {
  const gltf = useLoader(GLTFLoader, "/models/dragon.glb");
  const groupRef = useRef<THREE.Group>(null);
  const uniRef = useRef<ReturnType<typeof buildUniforms> | null>(null);

  /* Prepare geometry once: normals + photo-palette material */
  const container = useMemo(() => prepareModel(gltf, uniRef), [gltf]);

  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    if (!fps) return;
    const id = window.setInterval(() => invalidate(), 1000 / fps);
    return () => window.clearInterval(id);
  }, [fps, invalidate]);

  /* Exclusion zones (h1 + buttons) — mascot must never cover them */
  const exclRef = useRef<
    Array<{ px: number; py: number; phw: number; phh: number }>
  >([]);
  useEffect(() => {
    const update = () => {
      const arr: Array<{ px: number; py: number; phw: number; phh: number }> = [];
      document.querySelectorAll<HTMLElement>("h1, .btn").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.bottom < 0 || r.top > window.innerHeight) return;
        arr.push({
          px: r.left + r.width / 2,
          py: r.top + r.height / 2,
          phw: r.width / 2,
          phh: r.height / 2,
        });
      });
      exclRef.current = arr;
    };
    update();
    const iv = window.setInterval(update, 500);
    return () => window.clearInterval(iv);
  }, []);

  /* Runtime motion state */
  const st = useRef({
    pos: { x: 0, y: -0.1 },
    prev: { x: 0, y: -0.1 },
    blinkT: 0,
    nextBlink: 2.4,
    scaleSet: false,
    baseScale: 1,
  });

  useFrame((state, delta) => {
    const g = groupRef.current;
    if (!g) return;
    const dt = Math.min(delta, 0.05);
    const now = performance.now() / 1000;
    const cam = state.camera as THREE.PerspectiveCamera;
    const halfH =
      Math.tan(((cam.fov ?? 40) * Math.PI) / 360) * Math.abs(cam.position.z);
    const halfW = halfH * cam.aspect;
    const s = st.current;

    /* --- goal position --- */
    const idleFor = now - ptr.current.t;
    const follow = !reduced && ptr.current.active && idleFor < 2;
    let tx: number, ty: number;
    if (follow) {
      tx = ptr.current.x * halfW + 0.95;
      ty = ptr.current.y * halfH + 0.5;
    } else if (halfW < 1.5) {
      // portrait/touch home: lower-right (clear of copy & CTAs)
      tx = halfW * 0.32;
      ty = -halfH * 0.6;
    } else {
      tx = halfW * 0.55;
      ty = -0.1;
    }
    /* push out of h1/button zones (nearest horizontal side) */
    for (const e of exclRef.current) {
      const ex = (e.px / window.innerWidth) * 2 - 1;
      const ey = -((e.py / window.innerHeight) * 2 - 1);
      const wx = ex * halfW;
      const wy = ey * halfH;
      const hw = (e.phw / window.innerWidth) * 2 * halfW + 0.75;
      const hh = (e.phh / window.innerHeight) * 2 * halfH + 0.5;
      if (Math.abs(tx - wx) < hw && Math.abs(ty - wy) < hh) {
        tx = wx + hw; // always slide to the right of text/buttons
      }
    }

    const mX = halfW < 1.5 ? Math.min(0.32, halfW * 0.3) : Math.min(1.1, halfW * 0.45);
    const mTop = Math.min(1.5, halfH * 0.62);
    const mBot = Math.min(1.0, halfH * 0.5);
    tx = Math.max(-halfW + mX, Math.min(halfW - mX, tx));
    ty = Math.max(-halfH + mBot, Math.min(halfH - mTop, ty));

    /* --- critically-damped-ish spring (lerp with frame-rate correction) --- */
    const k = follow ? 5.2 : 2.1;
    const f = 1 - Math.exp(-k * dt);
    s.prev.x = s.pos.x;
    s.prev.y = s.pos.y;
    s.pos.x += (tx - s.pos.x) * f;
    s.pos.y += (ty - s.pos.y) * f;
    const vx = (s.pos.x - s.prev.x) / dt;
    const vy = (s.pos.y - s.prev.y) / dt;

    const bob = reduced ? 0 : Math.sin(now * 1.7) * 0.07;
    g.position.set(s.pos.x, s.pos.y + bob, 0);

    /* --- pose: look toward cursor + bank with velocity --- */
    const ndcX = follow ? ptr.current.x : 0;
    const ndcY = follow ? ptr.current.y : 0;
    const yaw = ndcX * 0.42 + Math.max(-0.45, Math.min(0.45, vx * 0.3));
    const pitch = -ndcY * 0.2 - Math.max(-0.3, Math.min(0.3, vy * 0.18));
    const roll = Math.max(-0.32, Math.min(0.32, -vx * 0.14));
    g.rotation.y += (yaw - g.rotation.y) * f;
    g.rotation.x += (pitch - g.rotation.x) * f;
    g.rotation.z += (roll - g.rotation.z) * f;

    /* --- viewport-adaptive size (portrait phones → smaller) --- */
    const want = halfW < 1.5 ? 0.46 : 1;
    if (!s.scaleSet) {
      s.baseScale = container.scale.x;
      s.scaleSet = true;
    }
    const target = s.baseScale * want;
    const cs = container.scale.x + (target - container.scale.x) * f;
    container.scale.setScalar(cs);

    /* --- breathing + eye-glow blink --- */
    if (!reduced) {
      const breathe = 1 + Math.sin(now * 1.7) * 0.015;
      container.scale.y = cs * breathe;
      if (now > s.nextBlink) {
        s.blinkT = 0.15;
        s.nextBlink = now + 2.2 + Math.random() * 3.4;
      }
      if (s.blinkT > 0) s.blinkT = Math.max(0, s.blinkT - dt);
    }
    const u = uniRef.current;
    if (u) u.uBlink.value = s.blinkT > 0 ? Math.min(1, s.blinkT / 0.15) : 0;
  });

  return (
    <>
      <hemisphereLight args={[0x5560aa, 0x14141f, 0.45]} />
      <directionalLight position={[4, 6, 5]} intensity={2.3} />
      <directionalLight position={[-5, 2, -4]} intensity={0.7} color="#22d3ee" />
      <directionalLight position={[5, 1, -4]} intensity={0.6} color="#9b5cff" />
      <group ref={groupRef} position={[0, -0.1, 0]}>
        <primitive object={container} />
      </group>
    </>
  );
}

/* ------------------------------------------------------------------ */

function buildUniforms(THREE: typeof import("three")) {
  return {
    uCyan: { value: new THREE.Color(0x34f3fc) },
    uViolet: { value: new THREE.Color(0x9b5cff) },
    uGold: { value: new THREE.Color(0xc0a35e) },
    uClaw: { value: new THREE.Color(0xf0ab45) },
    uEyeCol: { value: new THREE.Color(0xd94cf7) },
    uEyeA: { value: new THREE.Vector3(...EYE_A) },
    uEyeB: { value: new THREE.Vector3(...EYE_B) },
    uEyeR: { value: EYE_R },
    uBlink: { value: 0 },
  };
}

function prepareModel(
  gltf: { scene: THREE.Object3D },
  uniRef: RefObject<ReturnType<typeof buildUniforms> | null>,
) {
  const root = gltf.scene;
  const u = buildUniforms(THREE);
  uniRef.current = u;

  const mat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x0b0e1a),
    metalness: 0.35,
    roughness: 0.5,
  });
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader
      .replace(
        "#include <common>",
        "#include <common>\nvarying vec3 vLP;\nvarying vec3 vLN;",
      )
      .replace(
        "#include <beginnormal_vertex>",
        "#include <beginnormal_vertex>\nvLN = objectNormal;",
      )
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvLP = position;");
    sh.fragmentShader = sh.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
varying vec3 vLP;
varying vec3 vLN;
uniform vec3 uCyan;
uniform vec3 uViolet;
uniform vec3 uGold;
uniform vec3 uClaw;
uniform vec3 uEyeCol;
uniform vec3 uEyeA;
uniform vec3 uEyeB;
uniform float uEyeR;
uniform float uBlink;`,
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
{
  vec3 N = normalize(vLN);
  float belly = smoothstep(0.45, 0.75, N.z) * smoothstep(0.3, -0.08, vLP.y) * smoothstep(0.55, 0.38, abs(vLP.x));
  float spikes = smoothstep(0.55, 0.82, N.y) * smoothstep(0.15, 0.45, vLP.y);
  float claws = smoothstep(-0.6, -0.82, vLP.y) * smoothstep(0.7, 0.45, abs(vLP.x));
  float dA = distance(vLP, uEyeA);
  float dB = distance(vLP, uEyeB);
  float eyes = (1.0 - smoothstep(uEyeR * 0.5, uEyeR, dA))
             + (1.0 - smoothstep(uEyeR * 0.5, uEyeR, dB));
  eyes = clamp(eyes, 0.0, 1.0) * (1.0 - uBlink);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.015, 0.015, 0.04), eyes * 0.9);
  diffuseColor.rgb = mix(diffuseColor.rgb, uGold * 0.42, belly * 0.7);
  diffuseColor.rgb = mix(diffuseColor.rgb, uClaw * 0.7, claws * 0.75);
}`,
      )
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
{
  vec3 Nv = normalize(vLN);
  vec3 Vv = normalize(vViewPosition);
  float fres = pow(1.0 - clamp(dot(normalize(vNormal), Vv), 0.0, 1.0), 2.6);
  float belly = smoothstep(0.45, 0.75, Nv.z) * smoothstep(0.3, -0.08, vLP.y) * smoothstep(0.55, 0.38, abs(vLP.x));
  float spikes = smoothstep(0.55, 0.82, Nv.y) * smoothstep(0.15, 0.45, vLP.y);
  float claws = smoothstep(-0.6, -0.82, vLP.y) * smoothstep(0.7, 0.45, abs(vLP.x));
  float dA = distance(vLP, uEyeA);
  float dB = distance(vLP, uEyeB);
  float eyes = (1.0 - smoothstep(uEyeR * 0.5, uEyeR, dA))
             + (1.0 - smoothstep(uEyeR * 0.5, uEyeR, dB));
  eyes = clamp(eyes, 0.0, 1.0) * (1.0 - uBlink);
  vec3 rim = mix(uViolet, uCyan, smoothstep(-0.6, 0.6, Nv.x));
  totalEmissiveRadiance += rim * fres * 0.45;
  totalEmissiveRadiance += uCyan * spikes * 1.0;
  totalEmissiveRadiance += uGold * belly * 0.12;
  totalEmissiveRadiance += uClaw * claws * 0.2;
  totalEmissiveRadiance += uEyeCol * eyes * 2.3;
}`,
      );
  };
  mat.customProgramCacheKey = () => "nexora-dragon";

  root.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (mesh.isMesh) {
      mesh.geometry.computeVertexNormals();
      mesh.material = mat;
      mesh.frustumCulled = false;
    }
  });

  const box = new THREE.Box3().setFromObject(root);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  root.position.sub(center);
  const container = new THREE.Group();
  container.add(root);
  container.scale.setScalar(1.6 / Math.max(size.x, size.y, size.z));
  return container;
}
