import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Fragment } from "react";
import { projects, getProjectBySlug } from "@/lib/foleide-ai";
import { CalOneArchitectureDiagram } from "@/components/CalOneArchitectureDiagram";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Case Study`,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

const URL_PATTERN = /(https?:\/\/[^\s]+?)(?=[.,;:)]?(?:\s|$))/g;

function Linkified({ text }: { text: string }) {
  const parts = text.split(URL_PATTERN);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <a
            key={i}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:opacity-80"
            style={{ color: "var(--accent)" }}
          >
            {part.replace(/^https?:\/\//, "")}
          </a>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

const SECTION_LABELS:{ key: keyof (typeof projects)[number]["sections"]; label: string }[] = [
  { key: "problem", label: "1. Problem" },
  { key: "solution", label: "2. Solution" },
  { key: "architecture", label: "3. Architecture" },
  { key: "technicalChallenges", label: "4. Technical Challenges" },
  { key: "myContribution", label: "5. My Personal Contribution" },
  { key: "technologyStack", label: "6. Technology Stack" },
  { key: "evaluation", label: "7. Evaluation" },
  { key: "results", label: "8. Documented Results" },
  { key: "lessonsLearned", label: "9. Lessons Learned" },
  { key: "liveDemo", label: "10. Live Demo & Verification" },
];

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className="space-y-8 max-w-4xl">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
        style={{ color: "var(--accent)" }}
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Back to all projects</span>
      </Link>

      <header className="space-y-3 border-b pb-6" style={{ borderColor: "var(--border)" }}>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-semibold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
            {project.category}
          </span>
          <span style={{ color: "var(--text-muted)" }}>· {project.period} · {project.status}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: "var(--text)" }}>
          {project.title}
        </h1>
        <p className="text-base" style={{ color: "var(--text-muted)" }}>
          {project.tagline}
        </p>
        <div className="flex flex-wrap items-center gap-2 pt-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="text-xs font-mono px-2.5 py-1 rounded-md"
              style={{ backgroundColor: "var(--surface-subtle)", color: "var(--text-muted)" }}
            >
              {tech}
            </span>
          ))}
          {project.liveUrl && (
            <Link
              href={project.liveUrl}
              target={project.liveUrl.startsWith("http") ? "_blank" : undefined}
              rel={project.liveUrl.startsWith("http") ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-md ml-auto"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
            >
              <span>Open Live</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>
      </header>

      <div className="grid gap-4">
        {SECTION_LABELS.map(({ key, label }) => (
          <Fragment key={key}>
            <section
              className="p-5 sm:p-6 rounded-2xl border space-y-2"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
            >
              <h2 className="text-sm font-bold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
                {label}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: "var(--text)" }}>
                <Linkified text={project.sections[key]} />
              </p>
            </section>
            {key === "architecture" && project.slug === "calone-calendar" && <CalOneArchitectureDiagram />}
            {key === "architecture" &&
              project.deepDives?.map((dive) => (
                <section
                  key={dive.title}
                  className="p-5 sm:p-6 rounded-2xl border space-y-3"
                  style={{ borderColor: "var(--accent)", backgroundColor: "var(--surface)" }}
                >
                  <h2 className="text-sm font-bold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
                    Deep dive · {dive.title}
                  </h2>
                  {dive.paragraphs.map((text) => (
                    <p key={text} className="text-sm sm:text-base leading-relaxed" style={{ color: "var(--text)" }}>
                      {text}
                    </p>
                  ))}
                  <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base leading-relaxed" style={{ color: "var(--text)" }}>
                    {dive.bullets.map((text) => (
                      <li key={text}>{text}</li>
                    ))}
                  </ul>
                </section>
              ))}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
