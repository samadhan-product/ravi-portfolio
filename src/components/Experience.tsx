"use client";

import { useRef, useState } from "react";
import { experience } from "@/lib/content";
import { TiltCard } from "./interactive";

export default function Experience() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + experience.length) % experience.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,300px)_1fr] lg:gap-16">
      <div
        role="tablist"
        aria-label="Career timeline"
        aria-orientation="vertical"
        onKeyDown={onKey}
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {experience.map((r, i) => (
          <button
            key={r.company}
            ref={(el) => void (tabs.current[i] = el)}
            role="tab"
            id={`tab-${i}`}
            aria-selected={i === active}
            aria-controls={`role-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`group relative shrink-0 rounded-2xl border px-4 py-3 text-left transition lg:border-transparent lg:pl-8 ${
              i === active ? "border-accent bg-surface lg:border-line" : "border-line hover:bg-surface/60"
            }`}
          >
            <span
              aria-hidden
              className={`absolute left-3 top-1/2 hidden size-2 -translate-y-1/2 rounded-full transition lg:block ${
                i === active ? "scale-150 bg-accent shadow-[0_0_12px_var(--accent)]" : "bg-line group-hover:bg-muted"
              }`}
            />
            <span className="block text-sm font-semibold text-ink">{r.company}</span>
            <span className="block text-xs text-muted">{r.period}</span>
          </button>
        ))}
      </div>

      <div className="relative [perspective:1400px]">
        {[2, 1].map((d) => (
          <div
            key={d}
            aria-hidden
            className="absolute inset-0 rounded-3xl border border-line bg-surface/50"
            style={{ transform: `translate3d(${d * 14}px, ${d * -14}px, ${d * -60}px)`, opacity: 0.6 / d }}
          />
        ))}
        <TiltCard max={4} className="rounded-3xl">
          {/* Every role stays in the HTML (inactive ones `hidden`) so crawlers and AI bots index the full career, not just the open tab. */}
          {experience.map((role, i) => (
          <article
            key={role.company}
            id={`role-${i}`}
            role="tabpanel"
            aria-labelledby={`tab-${i}`}
            hidden={i !== active}
            className="animate-[cardIn_.6s_cubic-bezier(.2,.7,.2,1)] [transform-style:preserve-3d] rounded-3xl border border-line bg-surface p-6 shadow-[0_30px_80px_-30px_var(--glow)] sm:p-10"
          >
            <header className="[transform:translateZ(40px)]">
              <p className="text-xs uppercase tracking-[0.25em] text-accent">{role.period} · {role.place}</p>
              <h3 className="mt-3 font-display text-3xl leading-tight sm:text-5xl">{role.title}</h3>
              <p className="mt-1 text-lg text-muted">{role.company}</p>
              {role.context && <p className="mt-4 inline-block rounded-full border border-line px-3 py-1 text-xs text-muted">{role.context}</p>}
            </header>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 [transform:translateZ(20px)]">
              {role.tracks.map((t) => (
                <section key={t.name}>
                  <h4 className="text-sm font-semibold text-gold">{t.name}</h4>
                  <ul className="mt-2 space-y-2 text-sm leading-relaxed text-muted">
                    {t.points.map((p) => (
                      <li key={p} className="relative pl-4 before:absolute before:left-0 before:top-[0.6em] before:size-1.5 before:rounded-full before:bg-accent/60">
                        {p}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </article>
          ))}
        </TiltCard>
      </div>
    </div>
  );
}
