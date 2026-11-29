import profileData from "@/data/profile.json";
import skillsData from "@/data/skills.json";
import projectsData from "@/data/projects.json";
import experienceData from "@/data/experience.json";
import educationData from "@/data/education.json";
import evidenceData from "@/data/evidence.json";

export type Profile = typeof profileData;
export type SkillDomain = (typeof skillsData)[number];
export type Project = (typeof projectsData)[number];
export type ExperienceItem = (typeof experienceData)[number];
export type EducationData = typeof educationData;
export type EvidenceChunk = (typeof evidenceData)[number];

export const profile: Profile = profileData;
export const skills: SkillDomain[] = skillsData;
export const projects: Project[] = projectsData;
export const experience: ExperienceItem[] = experienceData;
export const education: EducationData = educationData;
export const evidence: EvidenceChunk[] = evidenceData;

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export interface ChatResponse {
  answer: string;
  grounded: boolean;
  sources: { id: string; title: string; source: string; url: string }[];
}

const STOPWORDS = new Set([
  "the", "and", "for", "with", "that", "this", "from", "have", "has", "does", "what",
  "how", "why", "who", "when", "where", "about", "lars", "foleide", "his", "him", "your",
  "you", "are", "can", "could", "would", "should", "into", "over", "more", "than", "any",
  "som", "med", "for", "har", "kan", "vil", "til", "fra", "det", "den", "hva", "hvordan",
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9æøå+\-\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !STOPWORDS.has(w));
}

export function searchEvidence(query: string, topK = 3): { chunk: EvidenceChunk; score: number }[] {
  const qLower = query.toLowerCase();
  const tokens = tokenize(query);
  if (tokens.length === 0) return [];

  const scored = evidence.map((chunk) => {
    let score = 0;
    const contentLower = `${chunk.title} ${chunk.content}`.toLowerCase();

    for (const tag of chunk.tags) {
      if (qLower.includes(tag)) {
        score += tag.includes(" ") ? 5 : 3;
      }
    }
    for (const tok of tokens) {
      if (chunk.tags.some((t) => t === tok || t.includes(tok))) {
        score += 2.5;
      } else if (contentLower.includes(tok)) {
        score += 1;
      }
    }
    return { chunk, score };
  });

  return scored
    .filter((item) => item.score >= 2.5)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}

export function answerQuestion(query: string): ChatResponse {
  const trimmed = query.trim();
  if (!trimmed) {
    return {
      answer: "Ask a question about Lars's AI engineering projects, architecture experience, technical leadership, education, or availability.",
      grounded: true,
      sources: [],
    };
  }

  // Explicitly guard private / out-of-scope queries using word boundaries
  const privatePattern = /\b(salary|lønn|medical history|family|home address|married|marital|age|birthday|ssn|password|private)\b/i;
  if (privatePattern.test(trimmed)) {
    return {
      answer: "I don't have sufficient evidence to answer that. Foleide AI only indexes curated, public professional information — not private, personal, or confidential records.",
      grounded: false,
      sources: [],
    };
  }

  const hits = searchEvidence(trimmed, 3);
  if (hits.length === 0) {
    return {
      answer: "I don't have sufficient evidence to answer that based on the curated public portfolio. Try asking about CalOne Calendar, MCP servers, multi-agent systems, LLM evaluation, cloud infrastructure, technical leadership, or education.",
      grounded: false,
      sources: [],
    };
  }

  const primary = hits[0].chunk;
  const secondary = hits.slice(1).map((h) => h.chunk);

  const paragraphs = [primary.content];
  if (secondary.length > 0) {
    paragraphs.push(
      `Additional relevant context: ${secondary.map((s) => s.content).join(" ")}`
    );
  }

  return {
    answer: paragraphs.join("\n\n"),
    grounded: true,
    sources: hits.map((h) => ({
      id: h.chunk.id,
      title: h.chunk.title,
      source: h.chunk.source,
      url: h.chunk.url,
    })),
  };
}

export interface JobFitResult {
  overallScore: number;
  summary: string;
  strengths: { requirement: string; evidence: string; url: string }[];
  gaps: { area: string; note: string }[];
  recommendedAngle: string;
}

interface RequirementRule {
  label: string;
  patterns: string[];
  type: "strength" | "gap";
  evidenceText: string;
  url?: string;
  weight: number;
}

const JOB_FIT_RULES: RequirementRule[] = [
  {
    label: "Production AI / LLM & Multimodal Systems",
    patterns: ["llm", "language model", "språkmodell", "generative ai", "genai", "ai-løsning", "ki-løsning", "multimodal", "ai engineer", "kunstig intelligens"],
    type: "strength",
    evidenceText: "Shipped production multimodal AI calendar import (human-in-the-loop) and voice/text pilot assistant in CalOne (1,500+ NTNU users).",
    url: "/projects/calone-calendar",
    weight: 18,
  },
  {
    label: "Agentic AI, Orchestration & MCP",
    patterns: ["agent", "multi-agent", "mcp", "model context protocol", "tool calling", "workflow", "arbeidsflyt", "orchestrat"],
    type: "strength",
    evidenceText: "Built a live MCP server in CalOne, multi-agent research workflows in Galea Intelligence, and queued multi-agent runners across 100M+ tokens.",
    url: "/projects/llm-agent-infrastructure",
    weight: 16,
  },
  {
    label: "Python, Full-Stack & API Integrations",
    patterns: ["python", "react", "typescript", "api", "integrasjon", "full-stack", "fullstack", "backend", "postgres", "supabase", "database"],
    type: "strength",
    evidenceText: "30 years of programming experience; hands-on Python, React, TypeScript, REST APIs, databases, GitHub Actions CI/CD, and automated testing.",
    url: "/ai",
    weight: 15,
  },
  {
    label: "AI Evaluation, Benchmarking & Scientific Rigor",
    patterns: ["evaluat", "evaluering", "benchmark", "testing", "hindsight", "causal", "research", "forskning", "hallucination", "rag"],
    type: "strength",
    evidenceText: "Systematic LLM evaluation, hindsight-bias prevention in financial/crypto research, and automated GitHub Actions regression testing.",
    url: "/projects/galea-intelligence",
    weight: 12,
  },
  {
    label: "Technical Leadership, Product & Entrepreneurship",
    patterns: ["tech lead", "lead", "leder", "ledelse", "product", "produkt", "startup", "entreprenør", "founder", "gründer", "kommersialis", "strategy", "strategi", "architecture", "arkitektur"],
    type: "strength",
    evidenceText: "Co-founder & product lead of CalOne (1,500+ NTNU users), Chairman/project lead for OsloMet dev team (Galea AS), and former Managing Director of netSite DA.",
    url: "/experience",
    weight: 15,
  },
  {
    label: "Business, Finance, Industrial & Life-Science Domain Breadth",
    patterns: ["business", "forretning", "industri", "chemistry", "kjemi", "biotech", "helse", "health", "medisin", "finance", "finans", "økonomi", "b2b", "sales", "salg", "tto", "deeptech"],
    type: "strength",
    evidenceText: "7 Master's degrees including Molecular Medicine, Industrial Chemistry & Biotech, Financial Economics, Siviløkonom (NHH), and 2x Entrepreneurship + UC Berkeley.",
    url: "/education",
    weight: 12,
  },
  {
    label: "Cloud & Linux Operations (DigitalOcean, GCP, Vercel, Supabase)",
    patterns: ["cloud", "sky", "linux", "devops", "ci/cd", "github actions", "vercel", "gcp", "google cloud", "digitalocean", "docker"],
    type: "strength",
    evidenceText: "Hands-on production operations across DigitalOcean (Linux backend), Google Cloud, Vercel, Supabase, and GitHub Actions CI/CD.",
    url: "/projects/calone-calendar",
    weight: 10,
  },
  {
    label: "Microsoft Azure / Entra ID",
    patterns: ["azure", "entra id", "azure ad", "microsoft fabric"],
    type: "gap",
    evidenceText: "No prior production experience claimed on Microsoft Azure / Entra ID; strong transferable cloud & Linux background (DigitalOcean, GCP, Vercel, Supabase).",
    weight: 8,
  },
  {
    label: "Enterprise ERP / CRM (SAP, Salesforce, Dynamics)",
    patterns: ["erp", "sap", "dynamics", "salesforce", "crm"],
    type: "gap",
    evidenceText: "Strong general API and system-integration background, but no prior hands-on enterprise SAP/ERP/CRM migration experience claimed.",
    weight: 6,
  },
  {
    label: "Formal Large-Org Line Management & Enterprise Compliance",
    patterns: ["personalansvar", "eu ai act", "iso 27001", "soc2", "sikkerhetsloven", "offentlig sektor", "konsern-it"],
    type: "gap",
    evidenceText: "Leadership comes primarily from startups, project teams (e.g. OsloMet/Galea), and boards rather than multi-year formal line management in a large enterprise.",
    weight: 6,
  },
];

export function analyzeJobFit(jobDescription: string): JobFitResult {
  const lower = jobDescription.toLowerCase();
  const strengths: JobFitResult["strengths"] = [];
  const gaps: JobFitResult["gaps"] = [];

  let matchedStrengthWeight = 0;
  let totalRelevantWeight = 0;

  for (const rule of JOB_FIT_RULES) {
    const matched = rule.patterns.some((p) => lower.includes(p));
    if (!matched) continue;
    totalRelevantWeight += rule.weight;
    if (rule.type === "strength") {
      matchedStrengthWeight += rule.weight;
      strengths.push({
        requirement: rule.label,
        evidence: rule.evidenceText,
        url: rule.url ?? "/ai",
      });
    } else {
      gaps.push({
        area: rule.label,
        note: rule.evidenceText,
      });
    }
  }

  if (strengths.length === 0 && gaps.length === 0) {
    return {
      overallScore: 0,
      summary: "Paste a fuller job description (e.g. responsibilities, required skills, and domain) to generate an evidence-grounded fit analysis.",
      strengths: [],
      gaps: [],
      recommendedAngle: "Include technical stack, leadership scope, and business domain keywords.",
    };
  }

  const ratio = totalRelevantWeight > 0 ? matchedStrengthWeight / totalRelevantWeight : 0;
  const coverageBonus = Math.min(12, strengths.length * 2.5);
  const overallScore = Math.max(45, Math.min(96, Math.round(ratio * 84 + coverageBonus)));

  const summary =
    overallScore >= 85
      ? "Strong evidence-backed match. Lars brings hands-on production AI, architectural depth, and commercial/entrepreneurial breadth well aligned with this role."
      : overallScore >= 70
      ? "Solid match with clear strengths in practical AI engineering and cross-disciplinary leadership, alongside transparent enterprise/platform gaps to address directly."
      : "Partial match. Consider whether the role prioritizes specialized enterprise/platform prerequisites over hands-on AI building and entrepreneurial breadth.";

  const recommendedAngle =
    gaps.length > 0
      ? `Lead with shipped production AI (CalOne 1,500+ NTNU users, MCP, multi-agent evaluation) and proactively address ${gaps.map((g) => g.area).join(", ")} by showing how transferable cloud/engineering fundamentals bridge the gap quickly.`
      : "Lead with end-to-end ownership: shipped production AI, MCP/agentic architecture, and turning technical capabilities into measurable business value.";

  return { overallScore, summary, strengths, gaps, recommendedAngle };
}
