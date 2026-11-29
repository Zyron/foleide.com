import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles, Terminal, Layers, CheckCircle2 } from "lucide-react";
import { profile, projects, skills } from "@/lib/foleide-ai";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const featured = projects.filter((p) => p.featured);

  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="space-y-6 pt-4">
        <div
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "var(--accent-soft)",
            color: "var(--accent)",
          }}
        >
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "var(--success)" }} aria-hidden="true" />
          <span>Trondheim, Norway · Available for full-time roles from January 2027</span>
        </div>

        <div className="space-y-3 max-w-4xl">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ color: "var(--text)" }}>
            {profile.name}
          </h1>
          <p className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]" style={{ color: "var(--text)" }}>
            {profile.brandTitle}
          </p>
          <p className="text-lg sm:text-xl font-semibold" style={{ color: "var(--accent)" }}>
            {profile.roles}
          </p>
          <p className="text-base sm:text-lg max-w-2xl" style={{ color: "var(--text-muted)" }}>
            {profile.tagline} Hands-on production AI systems, Model Context Protocol (MCP) integrations,
            and technical leadership backed by 30 years of software engineering and 7 Master&apos;s degrees.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-opacity hover:opacity-90"
            style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
          >
            <span>Explore Case Studies</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            href="/chat"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border transition-colors"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
              color: "var(--text)",
            }}
          >
            <Sparkles className="w-4 h-4" style={{ color: "var(--accent)" }} aria-hidden="true" />
            <span>Ask Foleide AI / Job Fit Analyzer</span>
          </Link>
          <Link
            href="/cv"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border transition-colors"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
              color: "var(--text)",
            }}
          >
            <span>Interactive CV</span>
          </Link>
        </div>
      </section>

      {/* Metrics */}
      <section aria-label="Headline credentials" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {profile.metrics.map((m) => (
          <div
            key={m.label}
            className="p-5 rounded-2xl border space-y-1.5"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
          >
            <div className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: "var(--accent)" }}>
              {m.value}
            </div>
            <div className="text-sm font-semibold" style={{ color: "var(--text)" }}>
              {m.label}
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
              {m.detail}
            </p>
          </div>
        ))}
      </section>

      {/* Featured Production Systems */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight" style={{ color: "var(--text)" }}>
              Featured Systems &amp; AI Engineering
            </h2>
            <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
              Practical outcomes first: shipped products, agentic research pipelines, and operational LLM infrastructure.
            </p>
          </div>
          <Link href="/projects" className="text-sm font-semibold inline-flex items-center gap-1 hover:underline" style={{ color: "var(--accent)" }}>
            <span>View all {projects.length} case studies</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {featured.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group p-6 rounded-2xl border flex flex-col justify-between gap-4 transition-all hover:shadow-md"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
                    {project.category}
                  </span>
                  <span
                    className="px-2.5 py-0.5 rounded-full font-medium"
                    style={{ backgroundColor: "var(--surface-subtle)", color: "var(--text-muted)" }}
                  >
                    {project.status}
                  </span>
                </div>
                <h3 className="text-xl font-bold group-hover:underline" style={{ color: "var(--text)" }}>
                  {project.title}
                </h3>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                  {project.tagline}
                </p>
                <ul className="space-y-1.5 pt-1">
                  {project.highlights.map((h) => (
                    <li key={h} className="text-xs flex items-start gap-2" style={{ color: "var(--text)" }}>
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: "var(--success)" }} aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2 border-t" style={{ borderColor: "var(--border)" }}>
                {project.stack.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-2 py-0.5 rounded-md"
                    style={{ backgroundColor: "var(--surface-subtle)", color: "var(--text-muted)" }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5 Differentiation Pillars */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight" style={{ color: "var(--text)" }}>
            Why Engineering + Science + Business Matters in AI
          </h2>
          <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
            Most AI initiatives fail at the boundary between models, architecture, domain reality, and commercial value.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {profile.pillars.map((p) => (
            <div
              key={p.title}
              className="p-5 rounded-2xl border space-y-2"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
            >
              <h3 className="font-bold text-base" style={{ color: "var(--accent)" }}>
                {p.title}
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* AI Competency Snapshot + Interactive Assistant CTA */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div
          className="p-6 rounded-2xl border space-y-4"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
        >
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5" style={{ color: "var(--accent)" }} aria-hidden="true" />
            <h2 className="text-xl font-bold" style={{ color: "var(--text)" }}>
              AI Competency Framework
            </h2>
          </div>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            {skills.length} structured competency domains where every capability is tied to shipped systems,
            architecture choices, and transparent maturity levels.
          </p>
          <div className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <span
                key={s.id}
                className="text-xs font-medium px-2.5 py-1 rounded-lg border"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)", color: "var(--text)" }}
              >
                {s.domain}
              </span>
            ))}
          </div>
          <Link href="/ai" className="inline-flex items-center gap-1.5 text-sm font-semibold hover:underline" style={{ color: "var(--accent)" }}>
            <span>Inspect full AI Competency Matrix</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div
          className="p-6 rounded-2xl border space-y-4"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
        >
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5" style={{ color: "var(--accent)" }} aria-hidden="true" />
            <h2 className="text-xl font-bold" style={{ color: "var(--text)" }}>
              Foleide AI &amp; Read-Only MCP Endpoint
            </h2>
          </div>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            Query Lars&apos;s curated public evidence base directly, paste a job description into the{" "}
            <strong style={{ color: "var(--text)" }}>Job Fit Analyzer</strong> for an honest strength-and-gap
            report, or connect an AI agent to <code className="font-mono text-xs px-1.5 py-0.5 rounded" style={{ backgroundColor: "var(--surface-subtle)" }}>/api/mcp</code>.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/chat"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Launch Foleide AI</span>
            </Link>
            <Link
              href="/mcp"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold border"
              style={{ borderColor: "var(--border)", color: "var(--text)" }}
            >
              <Terminal className="w-4 h-4" aria-hidden="true" />
              <span>Connect your AI (MCP)</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
