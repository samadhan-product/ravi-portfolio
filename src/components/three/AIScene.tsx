"use client";

import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { aiFocus } from "@/lib/content";
import { useIsDark, useReducedMotion } from "@/lib/hooks";
import { SceneCanvas } from "./SceneCanvas";

const COUNT = 5000;

const vertex = /* glsl */ `
  uniform float uTime;
  uniform vec3 uPointer;
  uniform float uPx;
  attribute float aSeed;
  varying float vLift;

  void main() {
    vec3 p = position;
    float n = sin(p.x * 3.1 + uTime * 0.9) * cos(p.y * 2.7 - uTime * 0.7) * sin(p.z * 3.3 + uTime * 0.5);
    float pull = smoothstep(1.1, 0.0, distance(normalize(p), uPointer));
    float lift = n * 0.18 + pull * 0.45;
    p *= 1.0 + lift;
    vLift = lift;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = uPx * (1.4 + aSeed * 1.8 + pull * 2.0) * (6.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uA;
  uniform vec3 uB;
  uniform float uAlpha;
  varying float vLift;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    vec3 col = mix(uA, uB, clamp(vLift * 2.2 + 0.5, 0.0, 1.0));
    gl_FragColor = vec4(col, (1.0 - d * 2.0) * uAlpha);
  }
`;

function fibonacciSphere(n: number) {
  const pos = new Float32Array(n * 3);
  const seed = new Float32Array(n);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const t = golden * i;
    pos.set([Math.cos(t) * r * 2, y * 2, Math.sin(t) * r * 2], i * 3);
    seed[i] = (Math.sin(i * 12.9898) * 43758.5453) % 1;
  }
  return { pos, seed: seed.map(Math.abs) };
}

function NeuralCore({ dark, reduced }: { dark: boolean; reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const { pos, seed } = useMemo(() => fibonacciSphere(COUNT), []);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector3(0, 0, 1) },
      uPx: { value: 1 },
      uA: { value: new THREE.Color() },
      uB: { value: new THREE.Color() },
      uAlpha: { value: 1 },
    }),
    [],
  );
  const target = useMemo(() => new THREE.Vector3(0, 0, 1), []);

  uniforms.uA.value.set(dark ? "#7c5cff" : "#4f46e5");
  uniforms.uB.value.set(dark ? "#22d3ee" : "#0e7490");
  uniforms.uAlpha.value = dark ? 0.9 : 0.85;

  useFrame(({ clock, pointer, gl }, dt) => {
    uniforms.uPx.value = gl.getPixelRatio();
    if (reduced) return;
    uniforms.uTime.value = clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y += dt * 0.08;
      target.set(pointer.x, pointer.y, 0.6).normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), -group.current.rotation.y);
    }
    uniforms.uPointer.value.lerp(target, 0.08);
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[pos, 3]} />
          <bufferAttribute attach="attributes-aSeed" args={[seed, 1]} />
        </bufferGeometry>
        <shaderMaterial
          vertexShader={vertex}
          fragmentShader={fragment}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={dark ? THREE.AdditiveBlending : THREE.NormalBlending}
        />
      </points>
    </group>
  );
}

function Satellites({ reduced }: { reduced: boolean }) {
  const ring = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (ring.current && !reduced) ring.current.rotation.y -= dt * 0.15;
  });
  const items = aiFocus.evaluation;
  return (
    <group ref={ring} rotation-x={0.25}>
      {items.map((label, i) => {
        const a = (i / items.length) * Math.PI * 2;
        return (
          <Html key={label} position={[Math.cos(a) * 2.6, Math.sin(a * 2) * 0.5, Math.sin(a) * 2.6]} center zIndexRange={[10, 0]}>
            <span className="pointer-events-none whitespace-nowrap rounded-full border border-line bg-surface/70 px-3 py-1 text-xs font-medium text-ink backdrop-blur">
              {label}
            </span>
          </Html>
        );
      })}
    </group>
  );
}

export default function AIScene({ className }: { className?: string }) {
  const dark = useIsDark();
  const reduced = useReducedMotion();
  return (
    <SceneCanvas
      className={className}
      label="Interactive 3D particle sphere representing applied AI, reacting to the cursor, orbited by evaluation priorities: accuracy, human oversight, auditability, processing cost and operational impact."
      camera={{ position: [0, 0, 8.5], fov: 45 }}
    >
      <NeuralCore dark={dark} reduced={reduced} />
      <Satellites reduced={reduced} />
    </SceneCanvas>
  );
}
