"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { skills } from "@/lib/content";
import { useInView, useReducedMotion } from "@/lib/hooks";

type Group = keyof typeof skills;
const GROUPS = Object.keys(skills) as Group[];
const TONE: Record<Group, string> = { Management: "text-accent", Payments: "text-gold", Technology: "text-accent-2" };

// A real-DOM 3D tag sphere: crisp, selectable, screen-reader friendly text instead of WebGL glyphs.
export default function SkillSphere() {
  // Round-robin across groups so each discipline spreads over the whole sphere instead of forming bands.
  const items = useMemo(() => {
    const longest = Math.max(...GROUPS.map((g) => skills[g].length));
    return Array.from({ length: longest }, (_, i) =>
      GROUPS.flatMap((g) => (i < skills[g].length ? [{ label: skills[g][i], group: g }] : [])),
    ).flat();
  }, []);
  const points = useMemo(() => {
    const golden = Math.PI * (3 - Math.sqrt(5));
    return items.map((_, i) => {
      const y = 1 - (i / (items.length - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      return [Math.cos(golden * i) * r, y, Math.sin(golden * i) * r] as const;
    });
  }, [items]);

  const [focus, setFocus] = useState<Group | null>(null);
  const [wrapRef, visible] = useInView<HTMLDivElement>("100px");
  const reduced = useReducedMotion();
  const nodes = useRef<(HTMLLIElement | null)[]>([]);
  const state = useRef({ ax: 0.3, ay: 0, vx: 0, vy: 0.0035, drag: false, lx: 0, ly: 0 });

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || !visible) return;
    let raf = 0;
    const s = state.current;

    const frame = () => {
      const radius = Math.min(wrap.clientWidth, 560) * 0.42;
      if (!s.drag) {
        s.vx *= 0.95;
        s.vy += ((reduced ? 0 : 0.0035) - s.vy) * 0.02;
      }
      s.ax += s.vx;
      s.ay += s.vy;
      const [sx, cx, sy, cy] = [Math.sin(s.ax), Math.cos(s.ax), Math.sin(s.ay), Math.cos(s.ay)];

      points.forEach(([x, y, z], i) => {
        const el = nodes.current[i];
        if (!el) return;
        const x1 = x * cy + z * sy;
        const z1 = -x * sy + z * cy;
        const y2 = y * cx - z1 * sx;
        const z2 = y * sx + z1 * cx;
        const depth = (z2 + 1) / 2;
        el.style.transform = `translate3d(${x1 * radius}px, ${y2 * radius}px, ${z2 * radius}px) translate(-50%, -50%) scale(${0.65 + depth * 0.55})`;
        el.style.opacity = `${0.18 + depth * 0.82}`;
        el.style.zIndex = `${Math.round(depth * 100)}`;
      });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [visible, points, reduced, wrapRef]);

  const down = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current;
    s.drag = true;
    s.lx = e.clientX;
    s.ly = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    const s = state.current;
    if (!s.drag) return;
    s.vy = (e.clientX - s.lx) * 0.004;
    s.vx = -(e.clientY - s.ly) * 0.004;
    s.lx = e.clientX;
    s.ly = e.clientY;
  };
  const up = () => void (state.current.drag = false);

  return (
    <div>
      <div className="mb-8 flex flex-wrap justify-center gap-2" role="group" aria-label="Highlight a capability group">
        {GROUPS.map((g) => (
          <button
            key={g}
            type="button"
            aria-pressed={focus === g}
            onClick={() => setFocus(focus === g ? null : g)}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${
              focus === g ? "border-ink bg-ink text-bg" : "border-line text-muted hover:border-ink hover:text-ink"
            }`}
          >
            <span className={`mr-2 inline-block size-2 rounded-full bg-current ${focus === g ? "" : TONE[g]}`} />
            {g}
          </button>
        ))}
      </div>
      <div
        ref={wrapRef}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        className="relative mx-auto aspect-square w-full max-w-[560px] cursor-grab touch-pan-y select-none [perspective:900px] active:cursor-grabbing"
      >
        <ul className="absolute left-1/2 top-1/2 [transform-style:preserve-3d]">
          {items.map((it, i) => (
            <li
              key={it.label}
              ref={(el) => void (nodes.current[i] = el)}
              className={`absolute left-0 top-0 whitespace-nowrap font-medium transition-[color,filter] duration-300 will-change-transform text-xs sm:text-[15px] ${TONE[it.group]} ${
                focus && focus !== it.group ? "!text-muted blur-[1.5px]" : ""
              }`}
            >
              {it.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
