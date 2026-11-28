import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { experience } from "@/lib/foleide-ai";

export const metadata: Metadata = {
  alternates: { canonical: "/experience" },
  title: "Experience & Entrepreneurship",
  description:
    "Founding, product leadership, technical project management, international research, and commercial experience.",
};

export default function ExperiencePage() {
  return (
    <div className="space-y-10 max-w-4xl">
      <header className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
          Track Record
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: "var(--text)" }}>
          Experience &amp; Entrepreneurship
        </h1>
        <p className="text-base" style={{ color: "var(--text-muted)" }}>
          Hands-on software engineering since 1996 combined with venture founding, product leadership,
          B2B commercialization, and international research at UC Berkeley and Boston.
        </p>
      </header>

      <div className="space-y-5">
        {experience.map((item) => (
          <article
            key={item.id}
            className="p-6 rounded-2xl border space-y-3"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold" style={{ color: "var(--text)" }}>
                  {item.organization}
                </h2>
                <p className="text-sm font-semibold" style={{ color: "var(--accent)" }}>
                  {item.role}
                </p>
              </div>
              <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
                {item.period} · {item.location}
              </span>
            </div>

            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              {item.summary}
            </p>

            <ul className="list-disc pl-5 space-y-1.5 text-sm" style={{ color: "var(--text)" }}>
              {item.achievements.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>

            {item.url && (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold hover:underline pt-1"
                style={{ color: "var(--accent)" }}
              >
                <span>{item.url.replace("https://", "")}</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
