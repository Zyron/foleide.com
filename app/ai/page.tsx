import type { Metadata } from "next";
import Link from "next/link";
import { skills, getProjectBySlug } from "@/lib/foleide-ai";

export const metadata: Metadata = {
  title: "AI Competency Framework",
  description:
    "Seven-domain AI Competency Framework mapping Agentic AI, LLM Engineering, Evaluation, Infrastructure, Software Engineering, Responsible AI, and Strategy to concrete shipped evidence.",
};

export default function AIExpertisePage() {
  return (
    <div className="space-y-10">
      <header className="space-y-3 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
          Evidence-Backed Capabilities
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: "var(--text)" }}>
          AI Competency Framework
        </h1>
        <p className="text-base" style={{ color: "var(--text-muted)" }}>
          Rather than listing unverified buzzwords, every capability below is linked directly to shipped
          systems, documented R&amp;D, and an explicit maturity level.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        {skills.map((domain) => (
          <section
            key={domain.id}
            className="p-6 rounded-2xl border flex flex-col justify-between gap-4"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-bold" style={{ color: "var(--text)" }}>
                  {domain.domain}
                </h2>
                <span
                  className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                  style={{ backgroundColor: "var(--accent-soft)", color: "var(--accent)" }}
                >
                  {domain.maturity}
                </span>
              </div>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                {domain.summary}
              </p>
              <ul className="flex flex-wrap gap-1.5 pt-1">
                {domain.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="text-xs px-2.5 py-1 rounded-md border"
                    style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)", color: "var(--text)" }}
                  >
                    {cap}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t space-y-2" style={{ borderColor: "var(--border)" }}>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                <strong style={{ color: "var(--text)" }}>Evidence:</strong> {domain.evidenceNote}
              </p>
              <div className="flex flex-wrap gap-2">
                {domain.evidenceProjects.map((slug) => {
                  const p = getProjectBySlug(slug);
                  if (!p) return null;
                  return (
                    <Link
                      key={slug}
                      href={`/projects/${slug}`}
                      className="text-xs font-semibold hover:underline"
                      style={{ color: "var(--accent)" }}
                    >
                      {p.title} →
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        ))}
      </div>

      <section
        className="p-6 rounded-2xl border space-y-2"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--surface-subtle)" }}
      >
        <h2 className="text-base font-bold" style={{ color: "var(--text)" }}>
          Transparency Note on Enterprise Scope
        </h2>
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          All claims on foleide.com reflect actual hands-on work. Production cloud operations cover{" "}
          <strong style={{ color: "var(--text)" }}>DigitalOcean (Linux), Google Cloud, Vercel, and Supabase</strong>.
          No prior production claim is made for Microsoft Azure / Entra ID or large-scale SAP/ERP migrations;
          instead, strong software architecture, API, and cloud fundamentals provide a fast ramp-up alongside
          enterprise IT teams.
        </p>
      </section>
    </div>
  );
}
