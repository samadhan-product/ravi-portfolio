import Experience from "@/components/Experience";
import { Counter, Reveal, ThemeToggle, TiltCard } from "@/components/interactive";
import SkillSphere from "@/components/SkillSphere";
import { AIScene, HeroScene, ReconScene } from "@/components/three";
import { aiFocus, education, faqs, profile, stack, stats } from "@/lib/content";

const nav = [
  ["Impact", "#impact"],
  ["Recon 360", "#recon"],
  ["Work", "#work"],
  ["AI", "#ai"],
  ["Skills", "#skills"],
] as const;

function SectionHead({ kicker, title, children }: { kicker: string; title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <Reveal className="mb-12 max-w-3xl sm:mb-16">
      <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">{kicker}</p>
      <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-tight sm:text-6xl">{title}</h2>
      {children && <p className="mt-5 text-lg leading-relaxed text-muted">{children}</p>}
    </Reveal>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg">
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
        <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-line bg-bg/60 py-2 pl-5 pr-2 backdrop-blur-xl" aria-label="Primary">
          <a href="#top" aria-label="Ravi Sinha hub — home" className="flex items-center gap-1 text-lg font-extrabold tracking-tight">
            <span>RaviSinha</span>
            <span className="rounded-md bg-gold px-1.5 py-0.5 leading-none text-bg">hub</span>
          </a>
          <ul className="hidden items-center gap-7 text-sm text-muted md:flex">
            {nav.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="transition hover:text-ink">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a href="#contact" className="hidden rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg transition hover:opacity-85 sm:block">
              Let&apos;s talk
            </a>
          </div>
        </nav>
      </header>

      <main id="main">
        <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-28 lg:justify-center lg:pt-0">
          <div aria-hidden className="pointer-events-none absolute -left-40 top-20 size-[520px] rounded-full bg-accent/15 blur-[120px]" />
          <div aria-hidden className="pointer-events-none absolute -right-20 bottom-0 size-[460px] rounded-full bg-accent-2/15 blur-[120px]" />

          <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl lg:max-w-[46%]">
              <Reveal>
                <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/50 px-3 py-1 text-xs text-muted backdrop-blur">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                    <span className="relative inline-flex size-2 rounded-full bg-accent" />
                  </span>
                  Principal TPM · Bajaj Finserv Health
                </p>
              </Reveal>
              <Reveal delay={100}>
                <h1 className="mt-6">
                  <span className="block text-xs font-medium uppercase tracking-[0.18em] text-muted">
                    Ravi Sinha · Payments &amp; Fintech Product Leader
                  </span>{" "}
                  <span className="mt-4 block font-display text-[clamp(3.2rem,9vw,7.5rem)] leading-[0.92] tracking-tight">
                    Building the rails <em className="text-gradient pr-[0.08em]">money</em> moves on.
                  </span>
                </h1>
              </Reveal>
              <Reveal delay={200}>
                <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
                  I&apos;m {profile.name} — a product &amp; technology leader in payments, intelligent automation and applied AI. 12+ years
                  shipping UPI, tokenization, payouts and reconciliation at India&apos;s largest fintechs.
                </p>
              </Reveal>
              <Reveal delay={300} className="mt-9 flex flex-wrap gap-3">
                <a href="#work" className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-bg transition hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-10px_var(--accent)]">
                  Explore my work
                </a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-6 py-3 text-sm font-medium transition hover:border-ink">
                  LinkedIn ↗
                </a>
              </Reveal>
            </div>
          </div>

          <div className="relative h-[420px] w-full sm:h-[500px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[60%]">
            <HeroScene className="h-full w-full" />
            <p className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs uppercase tracking-[0.25em] text-muted lg:bottom-10">
              Drag to tilt · Click to flip
            </p>
          </div>
        </section>

        <div className="relative overflow-hidden border-y border-line py-5" aria-label="Payment capabilities">
          <div className="flex w-max animate-marquee gap-10 pr-10">
            {[...stack, ...stack].map((s, i) => (
              <span key={i} aria-hidden={i >= stack.length} className="flex items-center gap-10 whitespace-nowrap font-display text-2xl italic text-muted sm:text-3xl">
                {s}
                <span className="text-accent not-italic">✦</span>
              </span>
            ))}
          </div>
        </div>

        <section id="impact" className="mx-auto max-w-6xl px-4 py-28 sm:px-6 sm:py-36">
          <SectionHead kicker="Impact" title={<>Outcomes, <em>measured.</em></>}>{profile.summary}</SectionHead>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 90} className="h-full [&>div]:h-full">
                <TiltCard className="h-full rounded-3xl">
                  <div className="flex h-full flex-col justify-between rounded-3xl border border-line bg-surface p-7 [transform-style:preserve-3d]">
                    <p className="font-display text-6xl tracking-tight [transform:translateZ(50px)]">
                      <Counter value={s.value} decimals={"decimals" in s ? s.decimals : 0} suffix={s.suffix} />
                    </p>
                    <div className="mt-10 [transform:translateZ(25px)]">
                      <p className="font-medium">{s.label}</p>
                      <p className="mt-1 text-sm text-muted">{s.note}</p>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="recon" className="mx-auto max-w-6xl px-4 pb-28 sm:px-6 sm:pb-36">
          <SectionHead kicker="Recon 360 · Live system view" title={<>Every rupee in. <em>Every rupee out.</em></>}>
            The centralised engine I own end-to-end — reconciling HealthPay and BFHL pay-ins against four payout categories at 99.5% accuracy on
            ₹25 Cr of reported monthly throughput.
          </SectionHead>
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface/40">
              <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,var(--glow),transparent_60%)]" />
              <div aria-hidden className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(circle,black,transparent_75%)]" />
              <div className="absolute left-6 top-6 text-xs uppercase tracking-[0.2em] text-accent-2">Pay-ins</div>
              <div className="absolute right-6 top-6 text-xs uppercase tracking-[0.2em] text-gold">Payouts</div>
              <ReconScene className="h-[480px] sm:h-[560px]" />
            </div>
          </Reveal>
        </section>

        <section id="work" className="mx-auto max-w-6xl px-4 pb-28 sm:px-6 sm:pb-36">
          <SectionHead kicker="Experience · 2011 — now" title={<>From RPA bots to <em>regulated payment platforms.</em></>} />
          <Reveal>
            <Experience />
          </Reveal>
        </section>

        <section id="ai" className="relative overflow-hidden border-y border-line py-28 sm:py-36">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
            <div>
              <SectionHead kicker="Applied AI · Future focus" title={<>Intelligence, <em>with guardrails.</em></>}>
                Pairing hands-on RPA and chatbot roots with payments operations depth to bring AI into regulated workflows — where accuracy,
                oversight and auditability aren&apos;t optional.
              </SectionHead>
              <ul className="space-y-3">
                {aiFocus.useCases.map((u, i) => (
                  <Reveal key={u} delay={i * 90}>
                    <li className="flex items-center gap-4 rounded-2xl border border-line bg-surface/60 px-5 py-4 backdrop-blur">
                      <span className="font-display text-2xl italic text-accent">0{i + 1}</span>
                      <span className="font-medium">{u}</span>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
            <AIScene className="h-[420px] sm:h-[560px]" />
          </div>
        </section>

        <section id="skills" className="mx-auto max-w-6xl px-4 py-28 sm:px-6 sm:py-36">
          <SectionHead kicker="Capabilities" title={<>A full stack, <em>product to protocol.</em></>}>
            Drag the sphere. Filter by discipline.
          </SectionHead>
          <Reveal>
            <SkillSphere />
          </Reveal>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-28 sm:px-6 sm:pb-36">
          <div className="grid gap-5 md:grid-cols-2">
            <Reveal>
              <TiltCard max={5} className="h-full rounded-3xl">
                <div className="h-full rounded-3xl border border-line bg-surface p-8">
                  <p className="text-xs uppercase tracking-[0.25em] text-accent">Education</p>
                  <h3 className="mt-4 font-display text-3xl">{education.degree}</h3>
                  <p className="mt-2 text-muted">
                    {education.school} · {education.period}
                  </p>
                </div>
              </TiltCard>
            </Reveal>
            <Reveal delay={100}>
              <TiltCard max={5} className="h-full rounded-3xl">
                <div className="h-full rounded-3xl border border-line bg-surface p-8">
                  <p className="text-xs uppercase tracking-[0.25em] text-gold">Recognition</p>
                  <ul className="mt-4 space-y-3">
                    {education.recognition.map((r) => (
                      <li key={r} className="font-display text-2xl leading-snug">
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </Reveal>
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-4xl px-4 pb-28 sm:px-6 sm:pb-36">
          <SectionHead kicker="FAQ" title={<>Quick facts, <em>straight answers.</em></>} />
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((f, i) => (
              <details key={f.q} open={i === 0} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
                  <h3>{f.q}</h3>
                  <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-accent transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 max-w-3xl leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contact" className="relative overflow-hidden border-t border-line px-4 py-32 text-center sm:py-44">
          <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 size-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[140px]" />
          <Reveal className="relative">
            <p className="text-xs uppercase tracking-[0.3em] text-accent">Open to conversations</p>
            <h2 className="mx-auto mt-6 max-w-4xl font-display text-[clamp(2.8rem,8vw,6.5rem)] leading-[0.95] tracking-tight">
              Let&apos;s build what <em className="text-gradient">moves next.</em>
            </h2>
            <div className="mt-12 flex flex-wrap justify-center gap-3">
              <a href={`mailto:${profile.email}`} className="rounded-full bg-ink px-7 py-4 font-medium text-bg transition hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-10px_var(--accent)]">
                {profile.email}
              </a>
              <a href={profile.linkedin} target="_blank" rel="me noopener noreferrer" className="rounded-full border border-line px-7 py-4 font-medium transition hover:border-ink">
                Connect on LinkedIn ↗
              </a>
            </div>
            <p className="mt-8 text-sm text-muted">{profile.location}</p>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-line px-4 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p>Public metrics as reported; platform figures are company-wide.</p>
        </div>
      </footer>
    </>
  );
}
