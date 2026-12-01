import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-[100svh] place-items-center px-4 text-center">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-accent">404 · Transaction declined</p>
        <h1 className="mt-4 font-display text-6xl">This page didn&apos;t settle.</h1>
        <Link href="/" className="mt-8 inline-block rounded-full bg-ink px-6 py-3 text-sm font-medium text-bg">
          Back home
        </Link>
      </div>
    </main>
  );
}
