"use client";

import { useState } from "react";
import { Printer } from "lucide-react";
import type { Profile, SkillDomain, ExperienceItem, EducationData } from "@/lib/foleide-ai";

type RoleVariant = "ai-engineer" | "ai-architect" | "ai-lead";

const VARIANT_META: Record<
  RoleVariant,
  { label: string; headline: string; summary: string; focusSkills: string[] }
> = {
  "ai-engineer": {
    label: "AI Engineer",
    headline: "AI Engineer | Production LLMs, Multi-Agent Systems & MCP",
    summary:
      "Hands-on software and AI engineer with 30 years of programming experience. Ships production multimodal LLM workflows, live MCP servers, multi-agent orchestration, and systematic evaluation pipelines across Python, React, TypeScript, and Linux/cloud infrastructure.",
    focusSkills: ["agentic-ai", "llm-engineering", "ai-evaluation", "software-engineering", "ai-infrastructure"],
  },
  "ai-architect": {
    label: "AI Solutions Architect",
    headline: "AI Solutions Architect | Hybrid AI, APIs & Cloud Infrastructure",
    summary:
      "Systems-minded AI architect combining full-stack engineering, deterministic + generative hybrid designs, MCP tool contracts, and multi-provider operations with industrial process engineering and business economics.",
    focusSkills: ["llm-engineering", "ai-infrastructure", "responsible-ai", "software-engineering", "ai-strategy-leadership"],
  },
  "ai-lead": {
    label: "AI Engineering Lead",
    headline: "Tech Lead / Lead AI Engineer | Product, Architecture & Commercial Impact",
    summary:
      "Technology entrepreneur and technical lead with 30 years of coding experience and 7 Master's degrees spanning Informatics, Industrial Chemistry, Financial Economics, and Entrepreneurship. Leads CalOne (1,700+ NTNU users) from strategy and architecture through production AI delivery.",
    focusSkills: ["ai-strategy-leadership", "llm-engineering", "agentic-ai", "responsible-ai", "software-engineering"],
  },
};

export function CVViewClient({
  profile,
  skills,
  experience,
  education,
}: {
  profile: Profile;
  skills: SkillDomain[];
  experience: ExperienceItem[];
  education: EducationData;
}) {
  const [variant, setVariant] = useState<RoleVariant>("ai-lead");
  const active = VARIANT_META[variant];
  const orderedSkills = [
    ...active.focusSkills.map((id) => skills.find((s) => s.id === id)).filter((x): x is SkillDomain => Boolean(x)),
    ...skills.filter((s) => !active.focusSkills.includes(s.id)),
  ];

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl border" style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Select CV emphasis">
          <span className="text-xs font-semibold uppercase tracking-wider mr-1" style={{ color: "var(--text-muted)" }}>
            CV Emphasis:
          </span>
          {(Object.keys(VARIANT_META) as RoleVariant[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setVariant(key)}
              aria-pressed={variant === key}
              className="px-3 py-1.5 rounded-lg text-sm font-semibold cursor-pointer transition-colors"
              style={
                variant === key
                  ? { backgroundColor: "var(--accent)", color: "var(--accent-text)" }
                  : { backgroundColor: "var(--surface-subtle)", color: "var(--text-muted)" }
              }
            >
              {VARIANT_META[key].label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border cursor-pointer"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)", color: "var(--text)" }}
        >
          <Printer className="w-4 h-4" aria-hidden="true" />
          <span>Print / Save ATS PDF</span>
        </button>
      </div>

      <article
        className="rounded-2xl border p-6 sm:p-10 space-y-8"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
      >
        <header className="border-b pb-5" style={{ borderColor: "var(--border)" }}>
          <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--text)" }}>
            {profile.fullName}
          </h1>
          <p className="text-base font-semibold mt-1" style={{ color: "var(--accent)" }}>
            {active.headline}
          </p>
          <p className="text-sm mt-2" style={{ color: "var(--text-muted)" }}>
            {profile.location} · {profile.phone} · {profile.email} · foleide.com · calone.com
          </p>
        </header>

        <section className="space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
            Profile
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: "var(--text)" }}>
            {active.summary} {profile.availability}
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
            Selected Experience & Founding
          </h2>
          <div className="space-y-5">
            {experience.slice(0, 6).map((item) => (
              <div key={item.id} className="space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-bold text-sm" style={{ color: "var(--text)" }}>
                    {item.organization} — {item.role}
                  </h3>
                  <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
                    {item.period} · {item.location}
                  </span>
                </div>
                <ul className="list-disc pl-5 space-y-1 text-sm" style={{ color: "var(--text-muted)" }}>
                  {item.achievements.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
            Technical & AI Competency Matrix
          </h2>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {orderedSkills.slice(0, 6).map((s) => (
              <div key={s.id} className="p-3 rounded-xl border text-xs space-y-1" style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)" }}>
                <div className="font-bold" style={{ color: "var(--text)" }}>{s.domain}</div>
                <div style={{ color: "var(--text-muted)" }}>{s.capabilities.join(" · ")}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
            Education & Research (1,700+ ECTS)
          </h2>
          <div className="space-y-1.5 text-sm">
            {education.degrees.map((d) => (
              <div key={`${d.degree}-${d.year}`} className="flex flex-wrap justify-between gap-2">
                <span className="font-semibold" style={{ color: "var(--text)" }}>{d.degree}</span>
                <span style={{ color: "var(--text-muted)" }}>{d.institution}, {d.year}</span>
              </div>
            ))}
          </div>
          <p className="text-xs pt-2" style={{ color: "var(--text-muted)" }}>
            <strong>Research & International:</strong> PhD coursework in Innovation & Entrepreneurship (BI, 64 ECTS, 2010–2014) · Visiting Scholar, UC Berkeley (2011–2014) · Gründerskolen, Boston University (2006, Avg A).
          </p>
        </section>
      </article>
    </div>
  );
}
