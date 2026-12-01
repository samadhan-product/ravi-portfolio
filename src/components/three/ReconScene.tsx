"use client";

import { Html, Line, OrbitControls } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useCoarsePointer, useIsDark, useReducedMotion } from "@/lib/hooks";
import { SceneCanvas } from "./SceneCanvas";

type Node = { id: string; label: string; hint: string; pos: THREE.Vector3 };

const spread = (i: number, n: number, gap: number) => (i - (n - 1) / 2) * gap;

const SOURCES = [
  ["upi", "UPI", "Collections via UPI & AutoPay mandates"],
  ["cards", "Cards", "Tokenized & native card acceptance"],
  ["qr", "QR", "Static and dynamic QR at healthcare providers"],
  ["recurring", "Recurring", "Automated insurance & healthcare collections"],
  ["wallets", "Loyalty", "Loyalty points & sub-wallets"],
].map(([id, label, hint], i, a): Node => ({ id, label, hint, pos: new THREE.Vector3(-4.2, spread(i, a.length, 1.05), 0) }));

const PAYOUTS = [
  ["claims", "Claims", "Reported 100% claims payout success"],
  ["fees", "Fees", "Provider & partner fee disbursement"],
  ["cashback", "Cashback", "Customer cashback payouts"],
  ["vendor", "Vendor", "Vendor payments via multi-bank rails"],
].map(([id, label, hint], i, a): Node => ({ id, label, hint, pos: new THREE.Vector3(4.2, spread(i, a.length, 1.2), 0) }));

const CORE = new THREE.Vector3(0, 0, 0);
const PER_CURVE = 12;

function curveBetween(a: THREE.Vector3, b: THREE.Vector3, bend: number) {
  const mid = a.clone().lerp(b, 0.5);
  mid.z += bend;
  mid.y *= 0.4;
  return new THREE.QuadraticBezierCurve3(a, mid, b);
}

function Core({ dark, reduced }: { dark: boolean; reduced: boolean }) {
  const shell = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (reduced) return;
    if (shell.current) {
      shell.current.rotation.x += dt * 0.2;
      shell.current.rotation.y += dt * 0.3;
    }
    if (ring.current) ring.current.rotation.z -= dt * 0.4;
  });
  const accent = dark ? "#22d3ee" : "#4f46e5";
  return (
    <group>
      <mesh ref={shell}>
        <icosahedronGeometry args={[0.95, 1]} />
        <meshBasicMaterial color={accent} wireframe transparent opacity={0.5} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.55, 48, 48]} />
        <meshPhysicalMaterial
          color={dark ? "#7c5cff" : "#6366f1"}
          emissive={dark ? "#7c5cff" : "#4f46e5"}
          emissiveIntensity={dark ? 1.2 : 0.4}
          roughness={0.15}
          clearcoat={1}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={ring} rotation-x={0.3}>
        <torusGeometry args={[1.35, 0.03, 12, 200, Math.PI * 2 * 0.995]} />
        <meshStandardMaterial color={dark ? "#f5b942" : "#d97706"} emissive={dark ? "#f5b942" : "#d97706"} emissiveIntensity={1.5} toneMapped={false} />
      </mesh>
      <Html center position={[0, -1.8, 0]} zIndexRange={[10, 0]}>
        <div className="pointer-events-none whitespace-nowrap text-center">
          <div className="font-display text-2xl italic text-ink">Recon 360</div>
          <div className="text-[11px] uppercase tracking-[0.2em] text-muted">99.5% matched</div>
        </div>
      </Html>
    </group>
  );
}

function Endpoint({ node, active, onHover, color }: { node: Node; active: boolean; onHover: (id: string | null) => void; color: string }) {
  return (
    <group position={node.pos}>
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(node.id);
        }}
        onPointerOut={() => onHover(null)}
        scale={active ? 1.4 : 1}
      >
        <octahedronGeometry args={[0.2, 0]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={active ? 2.5 : 1} toneMapped={false} />
      </mesh>
      <Html center position={[node.pos.x < 0 ? -0.9 : 0.95, 0, 0]} zIndexRange={[10, 0]}>
        <div
          className={`pointer-events-none whitespace-nowrap rounded-full border px-3 py-1 text-xs font-medium backdrop-blur transition ${
            active ? "border-accent bg-accent text-bg" : "border-line bg-surface/70 text-ink"
          }`}
        >
          {node.label}
        </div>
      </Html>
    </group>
  );
}

function Flows({ dark, reduced, active }: { dark: boolean; reduced: boolean; active: string | null }) {
  const inColor = dark ? "#22d3ee" : "#0891b2";
  const outColor = dark ? "#f5b942" : "#d97706";

  const flows = useMemo(
    () => [
      ...SOURCES.map((n, i) => ({ id: n.id, curve: curveBetween(n.pos, CORE, i % 2 ? 0.8 : -0.8), color: inColor })),
      ...PAYOUTS.map((n, i) => ({ id: n.id, curve: curveBetween(CORE, n.pos, i % 2 ? -0.8 : 0.8), color: outColor })),
    ],
    [inColor, outColor],
  );

  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const count = flows.length * PER_CURVE;

  useLayoutEffect(() => {
    const m = mesh.current;
    if (!m) return;
    const c = new THREE.Color();
    flows.forEach((f, fi) => {
      for (let k = 0; k < PER_CURVE; k++) m.setColorAt(fi * PER_CURVE + k, c.set(f.color));
    });
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [flows]);

  useFrame(({ clock }) => {
    const m = mesh.current;
    if (!m) return;
    const t0 = reduced ? 0 : clock.elapsedTime * 0.22;
    flows.forEach((f, fi) => {
      const boost = !active || active === f.id ? 1 : 0.4;
      for (let k = 0; k < PER_CURVE; k++) {
        const t = (t0 + k / PER_CURVE + fi * 0.037) % 1;
        f.curve.getPoint(t, dummy.position);
        dummy.scale.setScalar((0.6 + Math.sin(t * Math.PI) * 0.6) * boost);
        dummy.updateMatrix();
        m.setMatrixAt(fi * PER_CURVE + k, dummy.matrix);
      }
    });
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <>
      {flows.map((f) => (
        <Line
          key={f.id}
          points={f.curve.getPoints(48)}
          color={f.color}
          lineWidth={active === f.id ? 2.5 : 1}
          transparent
          opacity={!active || active === f.id ? 0.55 : 0.12}
        />
      ))}
      <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
        <sphereGeometry args={[0.05, 10, 10]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
    </>
  );
}

// Pull the camera back on narrow screens so the diagram plus its side labels (~±5.5 units) stays in frame.
function FitCamera() {
  const camera = useThree((s) => s.camera);
  const aspect = useThree((s) => s.size.width / s.size.height);
  useEffect(() => {
    camera.position.setLength(Math.max(9.5, 15.5 / aspect));
  }, [camera, aspect]);
  return null;
}

function Scene({ onActive }: { onActive: (n: Node | null) => void }) {
  const dark = useIsDark();
  const reduced = useReducedMotion();
  const coarse = useCoarsePointer();
  const [active, setActive] = useState<string | null>(null);

  const hover = (id: string | null) => {
    setActive(id);
    onActive([...SOURCES, ...PAYOUTS].find((n) => n.id === id) ?? null);
  };

  return (
    <>
      <FitCamera />
      <ambientLight intensity={0.6} />
      <pointLight position={[0, 3, 4]} intensity={30} />
      <Core dark={dark} reduced={reduced} />
      <Flows dark={dark} reduced={reduced} active={active} />
      {SOURCES.map((n) => (
        <Endpoint key={n.id} node={n} active={active === n.id} onHover={hover} color={dark ? "#22d3ee" : "#0891b2"} />
      ))}
      {PAYOUTS.map((n) => (
        <Endpoint key={n.id} node={n} active={active === n.id} onHover={hover} color={dark ? "#f5b942" : "#d97706"} />
      ))}
      <OrbitControls
        enabled={!coarse}
        enableZoom={false}
        enablePan={false}
        autoRotate={!reduced && !active}
        autoRotateSpeed={0.4}
        minPolarAngle={Math.PI / 2 - 0.5}
        maxPolarAngle={Math.PI / 2 + 0.5}
        minAzimuthAngle={-0.7}
        maxAzimuthAngle={0.7}
        enableDamping
      />
    </>
  );
}

export default function ReconScene({ className }: { className?: string }) {
  const [info, setInfo] = useState<Node | null>(null);
  return (
    <div className={`relative ${className ?? ""}`}>
      <SceneCanvas
        className="h-full w-full"
        label="Interactive 3D diagram: collections from UPI, cards, QR, recurring mandates and loyalty flow into Recon 360, which disburses claims, fees, cashback and vendor payouts."
        camera={{ position: [0, 0.6, 9.5], fov: 45 }}
      >
        <Scene onActive={setInfo} />
      </SceneCanvas>
      <p aria-live="polite" className="pointer-events-none absolute inset-x-0 bottom-4 text-center text-sm text-muted">
        {info ? info.hint : "Hover or tap a node to trace its flow"}
      </p>
    </div>
  );
}
