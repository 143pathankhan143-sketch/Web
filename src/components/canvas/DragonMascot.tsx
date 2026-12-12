import { useEffect, useMemo, useRef, useState } from "react";
import type { RefObject } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { isHardwareWebGL } from "../../lib/gpu";
import * as THREE from "three";

/**
 * NEXORA dragon mascot — v2 (skinned).
 *
 * - GLB: public/models/dragon-v2.glb (Sketchfab "European Dragon" by
 *   Regina Cachoa, CC-BY) —169-bone rig, clips: Fly / Idle Stand / Walk /
 *   Run / Idle Sit. Separate eye + teeth meshes.
 * - Photo palette painted procedurally (same scheme as v1): navy body,
 *   bronze belly, gold claws, cyan spike glow, violet↔cyan fresnel rim,
 *   magenta eyes with pink ring.
 * - Motion: turn-rate steering → curved/arc flight toward the cursor;
 *   Fly clip while moving (timeScale scales with speed = faster flap),
 *   gentle Idle Stand when resting.
 * - Own transparent overlay canvas (pointer-events-none via .mascot-overlay)
 *   so the mascot never blocks clicks. Exclusion zones keep it off h1/.btn.
 * - Reduced motion → static idle pose; hidden tab → frameloop never;
 *   no hardware WebGL → nothing (CSS glows stay as fallback).
 */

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
  const gltf = useLoader(GLTFLoader, `${import.meta.env.BASE_URL}models/dragon-v2.glb`);
  const groupRef = useRef<THREE.Group>(null);
  const uniRef = useRef<ReturnType<typeof buildUniforms> | null>(null);

  /* Prepare model once: photo-palette materials + animation mixer */
  const rig = useMemo(() => prepareModel(gltf, uniRef), [gltf]);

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
    ang: 0,
    spd: 0,
    started: false,
    fw: 0, // fly↔idle weight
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

    /* --- goal position (same zones as v1) --- */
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

    /* --- turn-rate steering → curved (arc) flight --- */
    const ddx = tx - s.pos.x;
    const ddy = ty - s.pos.y;
    const dist = Math.hypot(ddx, ddy);
    const desired = Math.atan2(ddy, ddx);
    if (!s.started) {
      s.ang = desired;
      s.started = true;
    }
    const diff = Math.atan2(Math.sin(desired - s.ang), Math.cos(desired - s.ang));
    const maxTurn = (follow ? 3.4 : 2.1) * dt;
    s.ang += Math.max(-maxTurn, Math.min(maxTurn, diff));
    const cap = follow ? 4.6 : 3.0;
    const wantSpd =
      (Math.min(dist * (follow ? 3.6 : 2.4), cap) * (dist < 0.04 ? 0 : 1));
    s.spd += (wantSpd - s.spd) * (1 - Math.exp(-3.2 * dt));
    s.pos.x += Math.cos(s.ang) * s.spd * dt;
    s.pos.y += Math.sin(s.ang) * s.spd * dt;
    s.pos.x = Math.max(-halfW + mX, Math.min(halfW - mX, s.pos.x));
    s.pos.y = Math.max(-halfH + mBot, Math.min(halfH - mTop, s.pos.y));
    const vx = Math.cos(s.ang) * s.spd;
    const vy = Math.sin(s.ang) * s.spd;

    const bob =
      reduced ? 0 : Math.sin(now * 1.7) * 0.07 * (1 - Math.min(1, s.spd * 0.8));
    g.position.set(s.pos.x, s.pos.y + bob, 0);

    /* --- pose: look toward cursor + bank with velocity --- */
    const ndcX = follow ? ptr.current.x : 0;
    const ndcY = follow ? ptr.current.y : 0;
    const yaw = ndcX * 0.42 + Math.max(-0.45, Math.min(0.45, vx * 0.3));
    const pitch = -ndcY * 0.2 - Math.max(-0.3, Math.min(0.3, vy * 0.18));
    const roll = Math.max(-0.32, Math.min(0.32, -vx * 0.14));
    const pf = 1 - Math.exp(-5.2 * dt);
    g.rotation.y += (yaw - g.rotation.y) * pf;
    g.rotation.x += (pitch - g.rotation.x) * pf;
    g.rotation.z += (roll - g.rotation.z) * pf;

    /* --- viewport-adaptive size (v1 × 0.75 → chhota) --- */
    const want = halfW < 1.5 ? 0.35 : 0.75;
    if (!s.scaleSet) {
      s.baseScale = rig.container.scale.x;
      s.scaleSet = true;
    }
    const target = s.baseScale * want;
    const cs = rig.container.scale.x + (target - rig.container.scale.x) * pf;
    rig.container.scale.setScalar(cs);

    /* --- breathing + eye-glow blink --- */
    if (!reduced) {
      const breathe = 1 + Math.sin(now * 1.7) * 0.015;
      rig.container.scale.y = cs * breathe;
      if (now > s.nextBlink) {
        s.blinkT = 0.15;
        s.nextBlink = now + 2.2 + Math.random() * 3.4;
      }
      if (s.blinkT > 0) s.blinkT = Math.max(0, s.blinkT - dt);
    }
    const u = uniRef.current;
    if (u) u.uBlink.value = s.blinkT > 0 ? Math.min(1, s.blinkT / 0.15) : 0;

    /* --- animation: gentle idle ↔ flapping flight (speed-based) --- */
    if (!reduced) {
      rig.mixer.update(dt);
      s.fw += ((s.spd > 0.32 ? 1 : 0) - s.fw) * (1 - Math.exp(-5 * dt));
      rig.fly.setEffectiveWeight(s.fw);
      rig.idle.setEffectiveWeight(1 - s.fw);
      rig.fly.timeScale = Math.max(0.9, Math.min(2.3, 0.9 + s.spd * 0.45));
    }
  });

  return (
    <>
      <hemisphereLight args={[0x5560aa, 0x14141f, 0.45]} />
      <directionalLight position={[4, 6, 5]} intensity={2.3} />
      <directionalLight position={[-5, 2, -4]} intensity={0.7} color="#22d3ee" />
      <directionalLight position={[5, 1, -4]} intensity={0.6} color="#9b5cff" />
      <group ref={groupRef} position={[0, -0.1, 0]}>
        <primitive object={rig.container} />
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
    uRing: { value: new THREE.Color(0xff5be0) },
    uBlink: { value: 0 },
  };
}

type Uni = ReturnType<typeof buildUniforms>;

function buildBodyMaterial(u: Uni) {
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
uniform vec3 uClaw;`,
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
{
  vec3 N = normalize(vLN);
  float belly = smoothstep(0.45, 0.75, N.z) * smoothstep(0.15, -0.45, vLP.y) * smoothstep(0.6, 0.38, abs(vLP.x));
  float spikes = smoothstep(0.55, 0.82, N.y) * smoothstep(0.2, 0.75, vLP.y);
  float claws = smoothstep(-0.9, -1.2, vLP.y) * smoothstep(0.7, 0.45, abs(vLP.x));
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
  float belly = smoothstep(0.45, 0.75, Nv.z) * smoothstep(0.15, -0.45, vLP.y) * smoothstep(0.6, 0.38, abs(vLP.x));
  float spikes = smoothstep(0.55, 0.82, Nv.y) * smoothstep(0.2, 0.75, vLP.y);
  float claws = smoothstep(-0.9, -1.2, vLP.y) * smoothstep(0.7, 0.45, abs(vLP.x));
  vec3 rim = mix(uViolet, uCyan, smoothstep(-0.6, 0.6, Nv.x));
  totalEmissiveRadiance += rim * fres * 0.45;
  totalEmissiveRadiance += uCyan * spikes * 1.0;
  totalEmissiveRadiance += uGold * belly * 0.12;
  totalEmissiveRadiance += uClaw * claws * 0.2;
}`,
      );
  };
  mat.customProgramCacheKey = () => "nexora-dragon-v2";
  return mat;
}

function buildEyeMaterial(u: Uni) {
  const mat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x12061f),
    metalness: 0.2,
    roughness: 0.4,
  });
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.fragmentShader = sh.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
uniform vec3 uEyeCol;
uniform vec3 uRing;
uniform float uBlink;`,
      )
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
{
  vec3 Vv = normalize(vViewPosition);
  float fres = pow(1.0 - clamp(dot(normalize(vNormal), Vv), 0.0, 1.0), 2.0);
  float open = 1.0 - uBlink;
  totalEmissiveRadiance += uEyeCol * 2.3 * open;
  totalEmissiveRadiance += uRing * fres * 0.9 * open;
}`,
      );
  };
  mat.customProgramCacheKey = () => "nexora-dragon-v2-eye";
  return mat;
}

function prepareModel(
  gltf: { scene: THREE.Object3D; animations: THREE.AnimationClip[] },
  uniRef: RefObject<Uni | null>,
) {
  const root = gltf.scene;
  const u = buildUniforms(THREE);
  uniRef.current = u;

  const bodyMat = buildBodyMaterial(u);
  const eyeMat = buildEyeMaterial(u);
  const toothMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0xf0ab45).multiplyScalar(0.62),
    emissive: new THREE.Color(0xf0ab45),
    emissiveIntensity: 0.16,
    metalness: 0.2,
    roughness: 0.55,
  });

  root.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh) return;
    mesh.frustumCulled = false; // skinned animation must never cull
    const n = mesh.name || "";
    if (/eye/i.test(n)) mesh.material = eyeMat;
    else if (/teeth/i.test(n)) mesh.material = toothMat;
    else mesh.material = bodyMat;
  });

  const box = new THREE.Box3().setFromObject(root);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  root.position.sub(center);
  const container = new THREE.Group();
  container.add(root);
  container.scale.setScalar(1.6 / Math.max(size.x, size.y, size.z));

  /* animation: gentle idle + speed-scaled flight flap */
  const mixer = new THREE.AnimationMixer(root);
  const clip = (nm: string, fallback: number) =>
    gltf.animations.find((a) => a.name === nm) || gltf.animations[fallback];
  const fly = mixer.clipAction(clip("Fly", 0));
  const idle = mixer.clipAction(clip("Idle Stand", gltf.animations.length - 1));
  fly.play();
  idle.play();
  fly.setEffectiveWeight(0);
  idle.setEffectiveWeight(1);
  mixer.update(0); // apply rest pose once (also used for reduced-motion)

  return { container, mixer, fly, idle };
}
