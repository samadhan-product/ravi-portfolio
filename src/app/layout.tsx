import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import { profile } from "@/lib/content";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument", display: "swap" });

const title = `${profile.name} — ${profile.role}`;
const description = `${profile.focus}. 12+ years building regulated payment platforms at Bajaj Finserv Health, PhonePe, PayU and Paytm.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  authors: [{ name: profile.name, url: profile.linkedin }],
  keywords: ["Ravi Sinha", "Product Manager", "Payments", "Fintech", "UPI", "Tokenization", "Reconciliation", "Applied AI", "Pune"],
  alternates: { canonical: "/" },
  openGraph: { type: "profile", title, description, url: "/", siteName: profile.name, locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f4ee" },
    { media: "(prefers-color-scheme: dark)", color: "#06070d" },
  ],
  width: "device-width",
  initialScale: 1,
};

// Runs before paint so the stored/system theme applies without a flash.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){document.documentElement.classList.add("dark")}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Principal Technical Product Manager",
  worksFor: { "@type": "Organization", name: "Bajaj Finserv Health" },
  address: { "@type": "PostalAddress", addressLocality: "Pune", addressCountry: "IN" },
  url: siteUrl,
  sameAs: [profile.linkedin],
  knowsAbout: ["Payments", "UPI", "Card tokenization", "Reconciliation", "Robotic process automation", "Applied AI"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geist.variable} ${instrument.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="grain">{children}</body>
    </html>
  );
}
