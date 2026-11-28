import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { profile } from "@/lib/foleide-ai";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://foleide.com"),
  title: {
    default: `${profile.name} — AI Engineer, Software Architect & Technology Entrepreneur`,
    template: `%s | ${profile.name}`,
  },
  description:
    "Building intelligent systems at the intersection of technology, science, and business. Production AI, MCP servers, multi-agent systems, and technical leadership.",
  openGraph: {
    title: `${profile.name} — Engineering intelligence. Creating impact.`,
    description:
      "AI Engineer, Software Architect & Technology Entrepreneur. Explore production AI case studies, Competency Framework, interactive CV, and Foleide AI.",
    url: "https://foleide.com",
    siteName: "foleide.com",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — AI Engineer & Software Architect`,
    description:
      "Building intelligent systems at the intersection of technology, science, and business.",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  alternateName: profile.name,
  url: profile.website,
  jobTitle: "AI Engineer & Software Architect",
  description: profile.tagline,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Trondheim",
    addressCountry: "NO",
  },
  worksFor: {
    "@type": "Organization",
    name: "Enry AS",
    url: "https://www.enry.com",
  },
  sameAs: [profile.links.linkedin, profile.links.github],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var s=localStorage.getItem("color-scheme");if(s==="light"||s==="dark"){document.querySelector('meta[name="color-scheme"]').content=s;}}catch(e){}`,
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} min-h-screen flex flex-col`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md"
          style={{ background: "var(--accent)", color: "var(--accent-text)" }}
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        <Navbar />
        <main id="main-content" className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
