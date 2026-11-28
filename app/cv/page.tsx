import type { Metadata } from "next";
import { CVViewClient } from "@/components/CVViewClient";
import { profile, skills, experience, education } from "@/lib/foleide-ai";

export const metadata: Metadata = {
  alternates: { canonical: "/cv" },
  title: "Interactive CV",
  description:
    "Interactive ATS-friendly CV for Lars Rune Føleide with role-specific emphasis views (AI Engineer, AI Solutions Architect, AI Engineering Lead) and print-to-PDF.",
};

export default function CVPage() {
  return (
    <div className="space-y-6">
      <header className="no-print space-y-2 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
          Structured Curriculum Vitae
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: "var(--text)" }}>
          Interactive CV
        </h1>
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          Switch emphasis between AI Engineer, AI Solutions Architect, and AI Engineering Lead — same verified
          facts, tailored signal. Use Print / Save ATS PDF for a clean printable version.
        </p>
      </header>

      <CVViewClient
        profile={profile}
        skills={skills}
        experience={experience}
        education={education}
      />
    </div>
  );
}
