"use client";

import { Environment, Float, Lightformer, PresentationControls, Sparkles } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useIsDark, useReducedMotion } from "@/lib/hooks";
import { SceneCanvas } from "./SceneCanvas";

const W = 3.4;
const H = 2.14;
const R = 0.16;

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function faceGeometry() {
  const g = new THREE.ShapeGeometry(roundedRect(W, H, R), 12);
  const pos = g.attributes.position;
  const uv = g.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setXY(i, (pos.getX(i) + W / 2) / W, (pos.getY(i) + H / 2) / H);
  return g;
}

function useFontFamily() {
  const [family, setFamily] = useState("system-ui, sans-serif");
  useEffect(() => {
    document.fonts.ready.then(() => setFamily(getComputedStyle(document.body).fontFamily));
  }, []);
  return family;
}

function drawFront(ctx: CanvasRenderingContext2D, dark: boolean, font: string) {
  const { width: w, height: h } = ctx.canvas;
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, dark ? "#0a0d18" : "#fbfaf6");
  bg.addColorStop(1, dark ? "#1a1840" : "#e4e0f7");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const glow = ctx.createRadialGradient(w * 0.85, h * 0.1, 0, w * 0.85, h * 0.1, w * 0.7);
  glow.addColorStop(0, dark ? "rgba(34,211,238,0.45)" : "rgba(79,70,229,0.28)");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = dark ? "rgba(255,255,255,0.05)" : "rgba(30,27,75,0.06)";
  ctx.lineWidth = 2;
  for (let i = -h; i < w; i += 28) {
    ctx.beginPath();
    ctx.moveTo(i, h);
    ctx.lineTo(i + h, 0);
    ctx.stroke();
  }

  const ink = dark ? "#eef2ff" : "#1e1b4b";
  const muted = dark ? "rgba(238,242,255,0.55)" : "rgba(30,27,75,0.55)";

  ctx.fillStyle = ink;
  ctx.font = `600 44px ${font}`;
  ctx.fillText("RAVI SINHA", 70, 110);
  ctx.fillStyle = muted;
  ctx.font = `500 22px ${font}`;
  ctx.fillText("PAYMENTS · AUTOMATION · APPLIED AI", 70, 150);

  const chip = ctx.createLinearGradient(70, 230, 200, 330);
  chip.addColorStop(0, "#f8d47a");
  chip.addColorStop(1, "#b8862b");
  ctx.fillStyle = chip;
  ctx.beginPath();
  ctx.roundRect(70, 230, 130, 100, 16);
  ctx.fill();
  ctx.strokeStyle = "rgba(90,60,10,0.5)";
  ctx.lineWidth = 3;
  for (const y of [263, 297]) {
    ctx.beginPath();
    ctx.moveTo(70, y);
    ctx.lineTo(200, y);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(135, 230);
  ctx.lineTo(135, 330);
  ctx.stroke();

  ctx.strokeStyle = ink;
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(250, 280, 18 + i * 16, -0.6, 0.6);
    ctx.stroke();
  }

  ctx.fillStyle = ink;
  ctx.font = `500 54px ${font}`;
  ctx.fillText("4021  ••••  ••••  1216", 70, 440);

  ctx.fillStyle = muted;
  ctx.font = `500 20px ${font}`;
  ctx.fillText("NETWORK TOKEN", 70, 520);
  ctx.fillText("SINCE", 560, 520);
  ctx.fillStyle = ink;
  ctx.font = `600 28px ${font}`;
  ctx.fillText("PRODUCT & TECH LEADER", 70, 560);
  ctx.fillText("2011", 560, 560);

  ctx.globalAlpha = 0.9;
  ctx.fillStyle = dark ? "#22d3ee" : "#4f46e5";
  ctx.beginPath();
  ctx.arc(870, 530, 48, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = dark ? "#7c5cff" : "#0891b2";
  ctx.beginPath();
  ctx.arc(930, 530, 48, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
}

function drawBack(ctx: CanvasRenderingContext2D, dark: boolean, font: string) {
  const { width: w, height: h } = ctx.canvas;
  ctx.fillStyle = dark ? "#0c0f1c" : "#f3f1ea";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = dark ? "#020308" : "#1e1b4b";
  ctx.fillRect(0, 70, w, 110);

  const ink = dark ? "#eef2ff" : "#1e1b4b";
  const muted = dark ? "rgba(238,242,255,0.55)" : "rgba(30,27,75,0.55)";

  ctx.fillStyle = dark ? "#e8e6f0" : "#ffffff";
  ctx.fillRect(70, 230, 560, 70);
  ctx.fillStyle = "#111";
  ctx.font = `italic 500 32px ${font}`;
  ctx.fillText("Ravi Sinha", 90, 277);

  ctx.fillStyle = ink;
  ctx.font = `600 30px ${font}`;
  ctx.fillText("12+ yrs · 8+ in fintech", 70, 380);
  ctx.fillStyle = muted;
  ctx.font = `500 22px ${font}`;
  ctx.fillText("Bajaj Finserv Health · PhonePe · PayU · Paytm", 70, 420);
  ctx.fillText("99.5% recon accuracy · 100% claims payout", 70, 455);
  ctx.fillText("Pune, India", 70, 560);

  // ponytail: decorative QR pattern seeded deterministically, not a scannable code
  const size = 210;
  const cells = 21;
  const cs = size / cells;
  const ox = w - size - 70;
  const oy = h - size - 60;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(ox - 12, oy - 12, size + 24, size + 24);
  ctx.fillStyle = "#0b0b14";
  let seed = 1216;
  for (let y = 0; y < cells; y++) {
    for (let x = 0; x < cells; x++) {
      seed = (seed * 9301 + 49297) % 233280;
      const finder = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
      const lx = x > 13 ? x - 14 : x;
      const ly = y > 13 ? y - 14 : y;
      const on = finder ? Math.max(Math.abs(lx - 3), Math.abs(ly - 3)) !== 2 : seed / 233280 > 0.55;
      if (on) ctx.fillRect(ox + x * cs, oy + y * cs, cs, cs);
    }
  }
}

function makeTexture(draw: (ctx: CanvasRenderingContext2D) => void) {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = Math.round(1024 * (H / W));
  const ctx = c.getContext("2d");
  if (ctx) draw(ctx);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function Card({ dark, reduced }: { dark: boolean; reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const flip = useRef(0);
  const [hovered, setHovered] = useState(false);
  const font = useFontFamily();

  const face = useMemo(faceGeometry, []);
  const body = useMemo(
    () =>
      new THREE.ExtrudeGeometry(roundedRect(W, H, R), {
        depth: 0.04,
        bevelEnabled: true,
        bevelThickness: 0.01,
        bevelSize: 0.01,
        bevelSegments: 3,
        curveSegments: 12,
      }).translate(0, 0, -0.02),
    [],
  );
  const front = useMemo(() => makeTexture((c) => drawFront(c, dark, font)), [dark, font]);
  const back = useMemo(() => makeTexture((c) => drawBack(c, dark, font)), [dark, font]);

  useEffect(() => () => void [front, back].forEach((t) => t.dispose()), [front, back]);
  useEffect(() => () => void [face, body].forEach((g) => g.dispose()), [face, body]);

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "";
    return () => void (document.body.style.cursor = "");
  }, [hovered]);

  useFrame((_, dt) => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, flip.current, 4, dt);
  });

  return (
    <group
      ref={group}
      onClick={(e) => {
        e.stopPropagation();
        if (e.delta > 6) return;
        flip.current += Math.PI;
      }}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      scale={hovered && !reduced ? 1.03 : 1}
    >
      <mesh geometry={body} castShadow>
        <meshPhysicalMaterial
          color={dark ? "#141433" : "#ece9f7"}
          metalness={0.6}
          roughness={0.25}
          clearcoat={1}
          iridescence={1}
          iridescenceIOR={1.4}
        />
      </mesh>
      <mesh geometry={face} position-z={0.031}>
        <meshPhysicalMaterial map={front} roughness={0.28} metalness={0.15} clearcoat={1} clearcoatRoughness={0.1} />
      </mesh>
      <mesh geometry={face} position-z={-0.031} rotation-y={Math.PI}>
        <meshPhysicalMaterial map={back} roughness={0.35} metalness={0.1} clearcoat={0.6} />
      </mesh>
    </group>
  );
}

function Rail({ radius, tilt, speed, color, count }: { radius: number; tilt: [number, number, number]; speed: number; color: string; count: number }) {
  const nodes = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (nodes.current) nodes.current.rotation.z += dt * speed;
  });
  return (
    <group rotation={tilt}>
      <mesh>
        <torusGeometry args={[radius, 0.004, 8, 160]} />
        <meshBasicMaterial color={color} transparent opacity={0.35} />
      </mesh>
      <group ref={nodes}>
        {Array.from({ length: count }, (_, i) => {
          const a = (i / count) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * radius, Math.sin(a) * radius, 0]}>
              <sphereGeometry args={[0.045, 16, 16]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2.5} toneMapped={false} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

function CameraRig({ reduced }: { reduced: boolean }) {
  useFrame(({ camera, pointer }, dt) => {
    if (reduced) return;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * 0.6, 2, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, pointer.y * 0.4, 2, dt);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function Scene() {
  const dark = useIsDark();
  const reduced = useReducedMotion();
  const a = dark ? "#22d3ee" : "#4f46e5";
  const b = dark ? "#7c5cff" : "#0891b2";
  const c = dark ? "#f5b942" : "#d97706";

  return (
    <>
      <ambientLight intensity={dark ? 0.4 : 0.9} />
      <directionalLight position={[4, 5, 6]} intensity={dark ? 1.4 : 2} />
      <pointLight position={[-4, -2, 3]} color={a} intensity={dark ? 25 : 10} />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={dark ? 2 : 3} position={[0, 4, 4]} scale={[10, 2, 1]} />
        <Lightformer form="rect" intensity={dark ? 3 : 2} color={a} position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
        <Lightformer form="rect" intensity={dark ? 3 : 2} color={b} position={[5, 0, 2]} rotation-y={-Math.PI / 2} scale={[6, 3, 1]} />
        <Lightformer form="ring" intensity={2} position={[0, -3, 5]} scale={3} />
      </Environment>

      <PresentationControls
        global={false}
        cursor
        snap
        speed={1.5}
        rotation={[0.12, -0.35, 0]}
        polar={[-0.5, 0.5]}
        azimuth={[-0.9, 0.9]}
      >
        <Float enabled={!reduced} speed={1.6} rotationIntensity={0.35} floatIntensity={0.6}>
          <Card dark={dark} reduced={reduced} />
        </Float>
      </PresentationControls>

      <Rail radius={2.5} tilt={[1.2, 0.2, 0]} speed={reduced ? 0 : 0.25} color={a} count={6} />
      <Rail radius={2.9} tilt={[1.4, -0.5, 0.4]} speed={reduced ? 0 : -0.18} color={b} count={4} />
      <Rail radius={3.3} tilt={[1.0, 0.7, -0.3]} speed={reduced ? 0 : 0.12} color={c} count={3} />

      <Sparkles count={reduced ? 0 : 80} scale={[9, 6, 4]} size={2.2} speed={0.3} opacity={0.6} color={a} />
      <CameraRig reduced={reduced} />
    </>
  );
}

export default function HeroScene({ className }: { className?: string }) {
  return (
    <SceneCanvas
      className={className}
      label="Interactive 3D tokenized payment card orbited by payment rails. Drag to tilt, click to flip."
      camera={{ position: [0, 0, 7], fov: 40 }}
    >
      <Scene />
    </SceneCanvas>
  );
}
