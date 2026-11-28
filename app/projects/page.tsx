import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { projects } from "@/lib/foleide-ai";

export const metadata: Metadata = {
  alternates: { canonical: "/projects" },
  title: "Projects & Case Studies",
  description:
    "Standardized 10-section technical case studies covering CalOne Calendar, Galea Intelligence, LLM Agent Infrastructure, Neptus, and Foleide AI.",
};

export default function ProjectsPage() {
  return (
    <div className="space-y-10">
      <header className="space-y-3 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
          Documented Engineering Portfolio
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: "var(--text)" }}>
          Projects &amp; Case Studies
        </h1>
        <p className="text-base" style={{ color: "var(--text-muted)" }}>
          Every project follows a standardized 10-section engineering template separating architecture decisions,
          personal contribution, evaluation methodology, and measurable results.
        </p>
      </header>

      <div className="space-y-5">
        {projects.map((p) => (
          <article
            key={p.slug}
            className="p-6 rounded-2xl border space-y-4"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
                {p.category}
              </span>
              <span className="font-mono" style={{ color: "var(--text-muted)" }}>
                {p.period} · {p.status}
              </span>
            </div>

            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="space-y-2 max-w-3xl">
                <h2 className="text-2xl font-bold" style={{ color: "var(--text)" }}>
                  <Link href={`/projects/${p.slug}`} className="hover:underline">
                    {p.title}
                  </Link>
                </h2>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                  {p.tagline}
                </p>
              </div>
              <Link
                href={`/projects/${p.slug}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold shrink-0 self-start"
                style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
              >
                <span>Read Case Study</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <ul className="grid gap-2 sm:grid-cols-3 pt-1">
              {p.highlights.map((h) => (
                <li
                  key={h}
                  className="text-xs p-3 rounded-xl border flex items-start gap-2"
                  style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)", color: "var(--text)" }}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: "var(--success)" }} aria-hidden="true" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5 pt-2">
              {p.stack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono px-2.5 py-0.5 rounded-md"
                  style={{ backgroundColor: "var(--surface-subtle)", color: "var(--text-muted)" }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
