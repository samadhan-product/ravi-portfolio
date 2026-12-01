"use client";

import dynamic from "next/dynamic";

const loading = () => <div className="h-full w-full animate-pulse rounded-full bg-[radial-gradient(circle,var(--glow),transparent_60%)]" />;

export const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false, loading });
export const ReconScene = dynamic(() => import("./ReconScene"), { ssr: false, loading });
export const AIScene = dynamic(() => import("./AIScene"), { ssr: false, loading });
