import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Layers, Compass, Building2, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  alternates: { canonical: "/ventures" },
  title: "Ventures & Products",
  description:
    "Products, startups, and innovation initiatives built by Lars Føleide across AI, FinTech, Sports Technology, Civic Tech, HealthTech, and travel marketplaces.",
};

interface VentureItem {
  name: string;
  domain: string;
  status: string;
  cadence: string;
  summary: string;
  url: string;
  urlLabel: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
  caseSlug?: string;
}

const VENTURES: VentureItem[] = [
  {
    name: "CalOne Calendar",
    domain: "Productivity & Applied AI",
    status: "Production (1,700+ NTNU users)",
    cadence: "Live product · Automated semester sync",
    summary:
      "Student scheduling platform combining automated university timetables, multimodal AI event import, and a live MCP server.",
    url: "https://www.calone.com",
    urlLabel: "calone.com",
    secondaryUrl: "https://mobile.calone.com/demo#chat",
    secondaryLabel: "Interactive Demo",
    caseSlug: "calone-calendar",
  },
  {
    name: "NetDashboard",
    domain: "Quantitative FinTech",
    status: "Active Research Platform",
    cadence: "Automated model runs & analytics",
    summary:
      "Multifactor equity research, systematic portfolio construction, historical backtesting to 2000, and risk analytics within the Galea ecosystem.",
    url: "https://www.netdashboard.com",
    urlLabel: "netdashboard.com",
    caseSlug: "netdashboard",
  },
  {
    name: "NetQuants",
    domain: "FinTech SaaS",
    status: "Developing Venture",
    cadence: "Commercial research concept",
    summary:
      "Subscription-oriented quantitative financial intelligence layer built to make multifactor equity research and model methodology accessible to independent investors.",
    url: "https://www.netquants.com",
    urlLabel: "netquants.com",
  },
  {
    name: "Galea Games",
    domain: "Financial Education & Simulation",
    status: "Live Web App",
    cadence: "Modernized web version + OsloMet report",
    summary:
      "Interactive financial simulation and gamification platform — backed by externally documented project leadership of a four-student OsloMet development team.",
    url: "https://game.galea.com",
    urlLabel: "game.galea.com",
    secondaryUrl: "https://s333933.github.io/GaleaGames/",
    secondaryLabel: "OsloMet Final Report",
  },
  {
    name: "Mexicano & Americano",
    domain: "Sports Technology",
    status: "Live Production (2026)",
    cadence: "Self-serve · Low-maintenance",
    summary:
      "Algorithmic padel tournament scheduling, Elo ratings, live TV scoreboards, and QR score reporting — built for NTNUI Padel and generalized free of charge without registration.",
    url: "https://mexicano.ntnuipadel.no",
    urlLabel: "mexicano.ntnuipadel.no",
    secondaryUrl: "https://americano.ntnuipadel.no",
    secondaryLabel: "americano.ntnuipadel.no",
    caseSlug: "mexicano-americano",
  },
  {
    name: "Valg.info",
    domain: "Civic Technology & Data",
    status: "Live Public Platform",
    cadence: "Structured public datasets",
    summary:
      "Independent, politically neutral election information platform uniting official historical municipal results across Norway with international election calendars.",
    url: "https://www.valg.info",
    urlLabel: "valg.info",
    caseSlug: "valg-info",
  },
  {
    name: "Nutrival",
    domain: "HealthTech & Scientific Method",
    status: "Early Access",
    cadence: "Experimental prototype",
    summary:
      "Nutrition protocol and personal experimentation platform translating molecular medicine and biotechnology methodology into daily behavioral scoring.",
    url: "https://www.nutrival.com",
    urlLabel: "nutrival.com",
  },
  {
    name: "NetStay",
    domain: "Travel & Marketplace Engineering",
    status: "Early-stage Marketplace",
    cadence: "Curated demo listings · Host onboarding open",
    summary:
      "Marketplace for flexible furnished stays and coliving: Google sign-in and traveler accounts, filterable search by budget, workspace and household style, structured listings, booking requests, and a host application flow. netStayCouch adds a non-commercial hospitality layer in beta.",
    url: "https://www.netstay.com",
    urlLabel: "netstay.com",
  },
  {
    name: "Enry AS",
    domain: "AI Engineering & Innovation",
    status: "Established 2018 (Trondheim)",
    cadence: "Corporate innovation entity",
    summary:
      "Norwegian technology company (org. nr. 921 229 151) founded in 2018, evolving from sports-motivation technology into applied AI engineering and intelligent software systems.",
    url: "https://www.enry.com",
    urlLabel: "enry.com",
  },
  {
    name: "SuccessMentors",
    domain: "EdTech & Mentoring",
    status: "Emerging Concept",
    cadence: "Early-stage marketplace prototype",
    summary:
      "Knowledge-sharing and mentoring concept exploring structured follow-up and matching for students, entrepreneurs, and professionals.",
    url: "https://www.successmentors.com",
    urlLabel: "successmentors.com",
  },
];

const DISCIPLINE_MAP = [
  { discipline: "Informatics & Computer Science", appliedIn: "CalOne Calendar, LLM Agent Infrastructure, Mexicano & Americano, Valg.info" },
  { discipline: "Financial Economics & Business (NHH)", appliedIn: "NetDashboard, NetQuants, Galea Intelligence, Galea Games" },
  { discipline: "Molecular Medicine & Biotechnology", appliedIn: "Nutrival (experimental protocols, measurement, scientific rigor)" },
  { discipline: "Innovation & Entrepreneurship", appliedIn: "End-to-end product design, user adoption, and commercialization across ventures, including NetStay's marketplace and service-fee model" },
];

export default function VenturesPage() {
  return (
    <div className="space-y-12">
      <header className="space-y-3 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
          Multidisciplinary Product Ecosystem
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: "var(--text)" }}>
          Ventures &amp; Products
        </h1>
        <p className="text-base" style={{ color: "var(--text-muted)" }}>
          Software products, research platforms, and entrepreneurial initiatives built across AI, FinTech,
          Sports Technology, Civic Tech, HealthTech, and travel marketplaces. For deep architecture case studies, see{" "}
          <Link href="/projects" className="font-semibold underline" style={{ color: "var(--accent)" }}>
            /projects
          </Link>
          .
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        {VENTURES.map((v) => (
          <article
            key={v.name}
            className="p-6 rounded-2xl border flex flex-col justify-between gap-4"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
          >
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
                  {v.domain}
                </span>
                <span
                  className="font-mono px-2.5 py-0.5 rounded-full border"
                  style={{ borderColor: "var(--border)", backgroundColor: "var(--surface-subtle)", color: "var(--text)" }}
                >
                  {v.status}
                </span>
              </div>
              <h2 className="text-xl font-bold" style={{ color: "var(--text)" }}>
                {v.name}
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {v.summary}
              </p>
            </div>

            <div className="space-y-3 pt-3 border-t" style={{ borderColor: "var(--border)" }}>
              <div className="text-xs font-mono flex items-center gap-1.5" style={{ color: "var(--text-muted)" }}>
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: "var(--success)" }} aria-hidden="true" />
                <span>{v.cadence}</span>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <a
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold px-3 py-1.5 rounded-lg inline-flex items-center gap-1"
                  style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
                >
                  <span>{v.urlLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                {v.secondaryUrl && (
                  <a
                    href={v.secondaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold px-3 py-1.5 rounded-lg border inline-flex items-center gap-1"
                    style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)", color: "var(--text)" }}
                  >
                    <span>{v.secondaryLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" style={{ color: "var(--accent)" }} aria-hidden="true" />
                  </a>
                )}
                {v.caseSlug && (
                  <Link
                    href={`/projects/${v.caseSlug}`}
                    className="font-semibold hover:underline"
                    style={{ color: "var(--accent)" }}
                  >
                    Case Study →
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Multidisciplinary Education -> Practical Application */}
      <section
        className="p-6 sm:p-7 rounded-2xl border space-y-5"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
      >
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5" style={{ color: "var(--accent)" }} aria-hidden="true" />
          <h2 className="text-xl font-bold" style={{ color: "var(--text)" }}>
            From Multidisciplinary Education to Shipped Software
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {DISCIPLINE_MAP.map((row) => (
            <div
              key={row.discipline}
              className="p-4 rounded-xl border space-y-1"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)" }}
            >
              <div className="font-bold text-sm" style={{ color: "var(--text)" }}>
                {row.discipline}
              </div>
              <div className="text-xs" style={{ color: "var(--text-muted)" }}>
                {row.appliedIn}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Operational Focus & Full-Time Commitment */}
      <section
        className="p-6 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--surface-subtle)" }}
      >
        <div className="space-y-1.5 max-w-3xl">
          <div className="flex items-center gap-2 font-bold text-base" style={{ color: "var(--text)" }}>
            <Compass className="w-4 h-4" style={{ color: "var(--accent)" }} aria-hidden="true" />
            <h2>Operational Focus &amp; Availability</h2>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
            Most platforms above are automated, self-serve, or experimental research systems built over
            several years rather than concurrent full-time businesses. I am available for a dedicated
            full-time leadership or engineering role starting January 2027.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold shrink-0"
          style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
        >
          <Building2 className="w-4 h-4" aria-hidden="true" />
          <span>Get in Touch</span>
        </Link>
      </section>
    </div>
  );
}
