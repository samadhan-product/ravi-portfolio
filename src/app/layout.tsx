import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import { aiFocus, education, experience, faqs, profile, skills } from "@/lib/content";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument", display: "swap" });

const title = `${profile.name} — Payments & Fintech Product Leader | Principal TPM, Bajaj Finserv Health`;
const description =
  "Ravi Sinha is a Pune-based product & technology leader in payments, intelligent automation and applied AI. 12+ years across Bajaj Finserv Health, PhonePe, PayU and Paytm — UPI, card tokenization, payouts and 99.5% accurate reconciliation.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "RaviSinhaHub",
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  keywords: [
    "Ravi Sinha",
    "Ravi Sinha product manager",
    "Ravi Sinha Bajaj Finserv Health",
    "Ravi Sinha PhonePe",
    "payments product manager India",
    "fintech product leader Pune",
    "UPI AutoPay",
    "card tokenization",
    "payment reconciliation",
    "Recon 360",
    "applied AI payments",
    "RPA",
  ],
  alternates: { canonical: "/", types: { "text/plain": "/llms.txt" } },
  openGraph: {
    type: "profile",
    title,
    description,
    url: "/",
    siteName: "RaviSinhaHub",
    locale: "en_IN",
    firstName: "Ravi",
    lastName: "Sinha",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${profile.name} — ${profile.role}` }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" } },
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION, other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ?? [] } },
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

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const isoMonth = (s: string) => {
  const [m, y] = s.trim().split(" ");
  return `${y}-${String(MONTHS.indexOf(m) + 1).padStart(2, "0")}`;
};

const personId = `${siteUrl}/#person`;
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "RaviSinhaHub",
      inLanguage: "en-IN",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profile`,
      url: siteUrl,
      name: title,
      description,
      isPartOf: { "@id": `${siteUrl}/#website` },
      mainEntity: { "@id": personId },
      dateModified: new Date().toISOString(),
    },
    {
      "@type": "Person",
      "@id": personId,
      name: profile.name,
      givenName: "Ravi",
      familyName: "Sinha",
      url: siteUrl,
      image: `${siteUrl}/og.png`,
      email: `mailto:${profile.email}`,
      jobTitle: "Principal Technical Product Manager",
      description: profile.summary,
      worksFor: { "@type": "Organization", name: "Bajaj Finserv Health", url: "https://www.bajajfinservhealth.in" },
      address: { "@type": "PostalAddress", addressLocality: "Pune", addressRegion: "Maharashtra", addressCountry: "IN" },
      sameAs: [profile.linkedin],
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: education.school },
        ...experience.slice(1).map((r) => ({ "@type": "Organization", name: r.company })),
      ],
      hasOccupation: experience.map((r) => ({
        "@type": "Role",
        roleName: r.title,
        startDate: isoMonth(r.period.split(" — ")[0]),
        ...(r.period.endsWith("Present") ? {} : { endDate: isoMonth(r.period.split(" — ")[1]) }),
        description: `${r.title} at ${r.company}, ${r.place}`,
      })),
      knowsAbout: [...skills.Payments, ...skills.Management.slice(0, 6), "Applied AI", "Robotic Process Automation", ...aiFocus.useCases],
      award: education.recognition[0],
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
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
