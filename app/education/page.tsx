import type { Metadata } from "next";
import { education } from "@/lib/foleide-ai";

export const metadata: Metadata = {
  alternates: { canonical: "/education" },
  title: "Education & Research",
  description:
    "7 Master's degrees, 2 Bachelor's degrees, 1,700+ ECTS credits, BI PhD coursework, UC Berkeley Visiting Scholar, and Boston University Gründerskolen.",
};

export default function EducationPage() {
  return (
    <div className="space-y-10 max-w-4xl">
      <header className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
          Multidisciplinary Foundation
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: "var(--text)" }}>
          Education &amp; Research
        </h1>
        <p className="text-base" style={{ color: "var(--text-muted)" }}>
          {education.summary}
        </p>
      </header>

      <section className="space-y-3" aria-labelledby="degrees-heading">
        <h2 id="degrees-heading" className="text-xl font-bold" style={{ color: "var(--text)" }}>
          Completed Degrees
        </h2>
        <div className="modern-accordion space-y-2.5">
          {education.degrees.map((d, idx) => (
            <details key={`${d.degree}-${d.year}`} open={idx < 3}>
              <summary>
                <span className="flex-1 flex flex-wrap items-baseline justify-between gap-2">
                  <span>{d.degree}</span>
                  <span className="text-xs font-normal font-mono" style={{ color: "var(--text-muted)" }}>
                    {d.institution} · {d.year}
                  </span>
                </span>
              </summary>
              <div className="px-5 pb-4 pt-1 text-sm space-y-1.5 border-t" style={{ borderColor: "var(--border)" }}>
                <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
                  {d.domain}
                </div>
                <p style={{ color: "var(--text-muted)" }}>{d.highlight}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold" style={{ color: "var(--text)" }}>
          Doctoral Research &amp; International Programs
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {education.researchAndInternational.map((r) => (
            <div
              key={r.title}
              className="p-5 rounded-2xl border space-y-2"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
            >
              <div className="text-xs font-mono" style={{ color: "var(--accent)" }}>
                {r.period}
              </div>
              <h3 className="font-bold text-sm" style={{ color: "var(--text)" }}>
                {r.title}
              </h3>
              <p className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>
                {r.institution}
              </p>
              <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {r.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        className="p-6 rounded-2xl border space-y-3"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
      >
        <h2 className="text-lg font-bold" style={{ color: "var(--text)" }}>
          Boards, Leadership &amp; Developer Community
        </h2>
        <ul className="list-disc pl-5 space-y-1.5 text-sm" style={{ color: "var(--text-muted)" }}>
          {education.leadershipAndCommunity.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
