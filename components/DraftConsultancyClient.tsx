"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Cpu,
  Workflow,
  Layers,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Building2,
  Briefcase,
  Handshake,
  Terminal,
  Globe,
} from "lucide-react";

type Lang = "en" | "no";
type DemoId = "calone" | "galea" | "infra" | "eval";

const COPY = {
  en: {
    eyebrow: "AI ENGINEERING & TECHNOLOGY CONSULTING",
    headline: "From artificial intelligence to real-world impact.",
    subline: "Strategy. Architecture. Engineering. Innovation.",
    lead: "I help ambitious organizations design, build, and deploy intelligent systems that solve complex problems and create measurable value — with direct access to the engineer doing the work.",
    ctaPrimary: "Book a free 30-min consultation",
    ctaSecondary: "Explore interactive demos",
    ctaWork: "Technical case studies",
    cardTitle: "Intelligence. Engineered.",
    cardSub: "From strategic vision to working production software.",
    pillars: [
      { title: "AI Engineering", desc: "Intelligent agents, MCP servers, and LLM applications" },
      { title: "AI Automation", desc: "Connected business workflows across APIs and data" },
      { title: "Software Architecture", desc: "Scalable, testable, reliable production systems" },
      { title: "Technology Advisory", desc: "AI strategy, evaluation, and technical leadership" },
    ],
    demosEyebrow: "EXPLORE THE TECHNOLOGY",
    demosTitle: "Demonstrate instead of merely describing",
    demosLead: "Click through four concrete engineering scenarios illustrating how production AI connects to real tools, deterministic checks, and human oversight.",
    servicesEyebrow: "CONSULTING SERVICES",
    servicesTitle: "Focused engagements backed by shipped systems",
    servicesLead: "Independent specialist model: no layers of account managers — you work directly with the architect and engineer building your system.",
    primaryServices: [
      {
        title: "AI Engineering & Agentic Systems",
        desc: "Design and build LLM-powered applications, multi-agent architectures, tool-calling pipelines, and bounded autonomous workflows.",
        proof: "Backed by CalOne & Galea Intelligence",
      },
      {
        title: "MCP & Enterprise AI Integration",
        desc: "Connect AI assistants safely to organizational knowledge, APIs, databases, calendars, and internal business tools via Model Context Protocol.",
        proof: "Live MCP servers on CalOne & foleide.com",
      },
      {
        title: "Business Process Automation",
        desc: "Identify repetitive knowledge work and automate end-to-end workflows with human-in-the-loop verification where accuracy matters.",
        proof: "Multimodal ingestion & workflow automation",
      },
      {
        title: "AI Evaluation & Reliability",
        desc: "Benchmark models, validate citations, prevent data leakage/hindsight bias, and establish automated regression tests for AI outputs.",
        proof: "Systematic LLM evaluation frameworks",
      },
      {
        title: "AI Infrastructure & Architecture",
        desc: "Build cost-efficient, provider-agnostic AI infrastructure with request queuing, rate-limit coordination, and hybrid cloud/local models.",
        proof: "100M+ tokens across multi-provider setups",
      },
    ],
    secondaryServices: [
      { title: "AI Research & Intelligence", desc: "Automated monitoring, financial intelligence, and evidence-grounded decision support." },
      { title: "Technology Strategy & Advisory", desc: "Evaluate AI investments, build-vs-buy decisions, and pragmatic 90-day roadmaps." },
      { title: "AI Training & Workshops", desc: "Hands-on workshops helping leadership and engineering teams adopt modern AI workflows." },
    ],
    engagementsEyebrow: "CLEAR FIRST STEP",
    engagementsTitle: "Start with a conversation, scale with proof",
    engagements: [
      { name: "30-Minute Introductory Consultation", tag: "Free · No obligation", desc: "Discuss your business processes, technical constraints, and highest-leverage AI opportunities." },
      { name: "AI Opportunity Assessment", tag: "Fixed scope · 1–2 weeks", desc: "Map high-friction workflows, data readiness, security boundaries, and ROI-ranked pilot candidates." },
      { name: "AI Proof of Concept (PoC)", tag: "Fixed scope · 2–4 weeks", desc: "Ship a working prototype connected to real data with measurable accuracy and cost benchmarks." },
      { name: "Custom AI & Fractional Lead", tag: "Retainer or project", desc: "End-to-end production engineering, MCP integrations, or Fractional AI Architect / Technical Lead." },
    ],
    audiencesEyebrow: "WHO I WORK WITH",
    audiencesTitle: "Built for three audiences",
    audiences: [
      { title: "Businesses", desc: "Hire an independent AI engineer and architect for consulting, prototypes, and production delivery." },
      { title: "Employers", desc: "Recruit for senior Tech Lead, Lead AI Engineer, or AI Architect roles with full transparency." },
      { title: "Partners", desc: "Collaborate on deeptech ventures, commercialization, and new AI products." },
    ],
    statement:
      "I am open to selected consulting engagements, strategic collaborations, and long-term full-time opportunities where AI engineering, technical leadership, and innovation can create meaningful impact. Based in Trondheim, Norway — available for local and international opportunities from January 2027.",
    bookTitle: "Book a free 30-minute consultation",
    bookDesc: "Let's discuss your technology challenges, evaluate an AI use case, or explore a senior leadership role. Direct email or CalOne scheduling.",
  },
  no: {
    eyebrow: "KI-UTVIKLING OG TEKNOLOGIRÅDGIVNING",
    headline: "Fra kunstig intelligens til målbar forretningsverdi.",
    subline: "Strategi. Arkitektur. Utvikling. Innovasjon.",
    lead: "Jeg hjelper ambisiøse virksomheter med å designe, bygge og produksjonssette intelligente systemer som løser komplekse problemer og skaper målbar verdi – med direkte tilgang til arkitekten og utvikleren som gjør jobben.",
    ctaPrimary: "Book gratis 30-min samtale",
    ctaSecondary: "Utforsk interaktive demoer",
    ctaWork: "Tekniske case studies",
    cardTitle: "Intelligens. Satt i system.",
    cardSub: "Fra strategisk retning til fungerende programvare i produksjon.",
    pillars: [
      { title: "KI-utvikling", desc: "Intelligente agenter, MCP-servere og språkmodelløsninger" },
      { title: "KI-automatisering", desc: "Sammenkoblede arbeidsflyter mot API-er og virksomhetsdata" },
      { title: "Programvarearkitektur", desc: "Skalerbare, testbare og driftssikre systemer" },
      { title: "Teknologirådgivning", desc: "KI-strategi, evaluering og teknisk ledelse" },
    ],
    demosEyebrow: "UTFORSK TEKNOLOGIEN",
    demosTitle: "Vis teknologien i praksis, ikke bare i ord",
    demosLead: "Klikk gjennom fire konkrete scenarioer som viser hvordan produksjons-KI kobles til ekte verktøy, deterministiske kontroller og menneskelig styring.",
    servicesEyebrow: "RÅDGIVNING OG TJENESTER",
    servicesTitle: "Spissede leveranser forankret i faktiske systemer",
    servicesLead: "Uavhengig spesialistmodell uten mellomledd – du samarbeider direkte med teknologilederen og utvikleren som bygger løsningen.",
    primaryServices: [
      {
        title: "KI-utvikling og agentsystemer",
        desc: "Design og utvikling av språkmodelløsninger, multiagent-arkitektur, verktøykall og styrte automatiserte arbeidsflyter.",
        proof: "Dokumentert gjennom CalOne og Galea Intelligence",
      },
      {
        title: "MCP og virksomhetsintegrasjon",
        desc: "Koble KI-assistenter trygt til intern kunnskap, API-er, databaser, kalendere og fagsystemer via Model Context Protocol.",
        proof: "Live MCP-servere på CalOne og foleide.com",
      },
      {
        title: "Automatisering av arbeidsprosesser",
        desc: "Identifisere tidkrevende kunnskapsarbeid og automatisere prosesser med menneskelig godkjenning (human-in-the-loop) der presisjon er kritisk.",
        proof: "Multimodal datainnhenting og arbeidsflyt",
      },
      {
        title: "KI-evaluering og pålitelighet",
        desc: "Benchmarking av modeller, kildevalidering, forebygging av hallusinasjoner og automatiserte regresjonstester for KI i drift.",
        proof: "Systematiske evalueringsrammeverk",
      },
      {
        title: "KI-infrastruktur og arkitektur",
        desc: "Skalerbar og kostnadseffektiv KI-infrastruktur med køsystemer, hastighetsbegrensning og kombinasjon av sky- og lokale modeller.",
        proof: "100M+ tokens på tvers av leverandører",
      },
    ],
    secondaryServices: [
      { title: "KI-research og beslutningsstøtte", desc: "Automatisert overvåking, markedsinnsikt og kildebasert analyse." },
      { title: "Teknologistrategi og rådgivning", desc: "Vurdering av KI-investeringer, arkitekturvalg og pragmatiske 90-dagersplaner." },
      { title: "KI-opplæring og workshops", desc: "Praktiske workshops for ledergrupper og utviklingsteam." },
    ],
    engagementsEyebrow: "TYDELIG FØRSTE STEG",
    engagementsTitle: "Start med en uforpliktende samtale",
    engagements: [
      { name: "30-minutters introduksjonssamtale", tag: "Gratis · Uforpliktende", desc: "Vi går gjennom arbeidsprosesser, tekniske rammer og de mest lønnsomme KI-mulighetene." },
      { name: "KI-mulighetskartlegging", tag: "Fast omfang · 1–2 uker", desc: "Kartlegger friksjon, datagrunnlag, sikkerhetsgrenser og prioriterte piloter med målbar gevinst." },
      { name: "KI Proof of Concept (PoC)", tag: "Fast omfang · 2–4 uker", desc: "Leverer en fungerende prototype på ekte data med dokumenterte tall for presisjon og kostnad." },
      { name: "Skreddersydd KI / Innleid Tech Lead", tag: "Prosjekt eller avtale", desc: "Produksjonsutvikling, MCP-integrasjoner eller rollen som Fractional AI Architect / Tech Lead." },
    ],
    audiencesEyebrow: "HVEM JEG SAMARBEIDER MED",
    audiencesTitle: "Bygget for tre målgrupper",
    audiences: [
      { title: "Bedrifter", desc: "Engasjer en uavhengig KI-arkitekt og utvikler til rådgivning, piloter og produksjonsleveranser." },
      { title: "Arbeidsgivere", desc: "Rekrutter til senior Tech Lead-, Lead AI Engineer- eller AI Architect-roller med full åpenhet." },
      { title: "Partnere", desc: "Samarbeid om deeptech-satsinger, kommersialisering og nye KI-produkter." },
    ],
    statement:
      "Jeg er åpen for utvalgte rådgivningsoppdrag, strategiske samarbeid og langsiktige heltidsroller der KI-utvikling, teknisk ledelse og innovasjon skaper reell verdi. Bosatt i Trondheim – tilgjengelig for lokale og internasjonale muligheter fra januar 2027.",
    bookTitle: "Book en gratis 30-minutters samtale",
    bookDesc: "La oss diskutere deres teknologiutfordringer, vurdere et konkret KI-case, eller snakke om en langsiktig lederrolle.",
  },
} as const;

const DEMOS: Record<
  DemoId,
  {
    label: string;
    system: string;
    prompt: string;
    trace: string[];
    outputTitle: string;
    outputBody: string;
    metrics: { label: string; value: string }[];
    caseUrl: string;
    liveDemoUrl?: string;
  }
> = {
  calone: {
    label: "Intelligent Scheduling",
    system: "CalOne · MCP Integration",
    prompt: "Find a 45-minute slot next Tuesday for 3 participants and draft the invite from this event poster.",
    trace: [
      "1. Multimodal parser extracts event title, duration (45m), and location from image/text.",
      "2. MCP call → calone.find_free_slots({ participants: 3, window: 'next_tuesday' })",
      "3. Policy gate → Human-in-the-loop review required before writing calendar state.",
    ],
    outputTitle: "Proposed Event (Awaiting User Approval)",
    outputBody: "Tuesday 13:15–14:00 CET · All 3 participants free · Zero conflicts detected. User can edit title/time or confirm with 1 click.",
    metrics: [
      { label: "NTNU Users", value: "1,500+" },
      { label: "Write Safety", value: "Human-in-the-loop" },
      { label: "Protocol", value: "Live MCP Server" },
    ],
    caseUrl: "/projects/calone-calendar",
    liveDemoUrl: "https://mobile.calone.com/demo#chat",
  },
  galea: {
    label: "Market Intelligence",
    system: "Galea · Agentic Research",
    prompt: "Explain Q3 factor divergence using strictly point-in-time filings with zero look-ahead leakage.",
    trace: [
      "1. Deterministic factor engine computes returns & exposures (cutoff: T0).",
      "2. Research agent retrieves only documents timestamped ≤ T0.",
      "3. Citation verifier checks every claim against source passages; unverified claims rejected.",
    ],
    outputTitle: "Verified Research Brief (Point-in-Time Grounded)",
    outputBody: "Factor spread driven by 2 earnings revisions and sector margin compression. 100% of numeric values sourced from deterministic engine; 0 post-cutoff sources.",
    metrics: [
      { label: "Hindsight Leakage", value: "0 (Strict T0 cutoff)" },
      { label: "Math Engine", value: "Deterministic Python" },
      { label: "Auditability", value: "Source-linked" },
    ],
    caseUrl: "/projects/galea-intelligence",
  },
  infra: {
    label: "Agent Orchestration",
    system: "Multi-Model Infrastructure",
    prompt: "Run 6 concurrent extraction & synthesis agents under strict provider RPM/TPM limits.",
    trace: [
      "1. Async queue throttles burst requests to stay under provider rate limits.",
      "2. Router sends extraction to fast/local model and final synthesis to frontier model.",
      "3. Telemetry logs token spend, latency, and retry outcomes per job.",
    ],
    outputTitle: "Coordinated Multi-Agent Execution Complete",
    outputBody: "6/6 tasks completed with 0 rate-limit failures. Model routing reduced total token cost by shifting 72% of preprocessing to fast/local tier.",
    metrics: [
      { label: "Documented Volume", value: "100M+ tokens" },
      { label: "Rate-Limit Errors", value: "Bounded Queue" },
      { label: "Architecture", value: "Multi-Provider" },
    ],
    caseUrl: "/projects/llm-agent-infrastructure",
  },
  eval: {
    label: "AI Evaluation",
    system: "Benchmarking & Grounding",
    prompt: "Compare ungrounded prompt-only baseline vs. context-grounded MCP architecture (illustrative rubric).",
    trace: [
      "1. Run 50 representative domain + adversarial out-of-scope test cases.",
      "2. Score factual grounding, schema compliance, and refusal discipline.",
      "3. Block deployment in CI/CD if grounding or regression threshold drops.",
    ],
    outputTitle: "Illustrative Evaluation Rubric (Context-Grounded vs. Baseline)",
    outputBody: "Structured context + deterministic tools + explicit refusal rules dramatically cut hallucinations compared to raw prompt-only wrappers.",
    metrics: [
      { label: "Citation Grounding", value: "Required" },
      { label: "Refusal Policy", value: "Explicit 'No evidence'" },
      { label: "CI/CD Gate", value: "GitHub Actions" },
    ],
    caseUrl: "/chat",
  },
};

export function DraftConsultancyClient() {
  const [lang, setLang] = useState<Lang>("en");
  const [activeDemo, setActiveDemo] = useState<DemoId>("calone");
  const t = COPY[lang];
  const demo = DEMOS[activeDemo];

  return (
    <div className="space-y-20">
      {/* Draft Banner + Language Switcher */}
      <div
        className="rounded-2xl border px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--accent-soft)" }}
      >
        <div className="flex items-center gap-2 font-medium" style={{ color: "var(--text)" }}>
          <span
            className="px-2 py-0.5 rounded font-mono font-bold"
            style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
          >
            /draft
          </span>
          <span>Consulting-First Positioning Preview (Mercatur-inspired) · Compare with</span>
          <Link href="/" className="underline font-semibold" style={{ color: "var(--accent)" }}>
            current homepage (/)
          </Link>
        </div>

        <div className="inline-flex items-center gap-1 rounded-lg p-0.5 border" style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}>
          <Globe className="w-3.5 h-3.5 ml-1.5 mr-0.5" style={{ color: "var(--text-muted)" }} aria-hidden="true" />
          <button
            type="button"
            onClick={() => setLang("en")}
            aria-pressed={lang === "en"}
            className="px-2.5 py-1 rounded-md font-semibold cursor-pointer"
            style={lang === "en" ? { backgroundColor: "var(--accent)", color: "var(--accent-text)" } : { color: "var(--text-muted)" }}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLang("no")}
            aria-pressed={lang === "no"}
            className="px-2.5 py-1 rounded-md font-semibold cursor-pointer"
            style={lang === "no" ? { backgroundColor: "var(--accent)", color: "var(--accent-text)" } : { color: "var(--text-muted)" }}
          >
            Norsk
          </button>
        </div>
      </div>

      {/* Hero Split */}
      <section className="grid gap-10 lg:grid-cols-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-black tracking-tight" style={{ color: "var(--text)" }}>
              foleide<span style={{ color: "var(--accent)" }}>.</span>
            </span>
            <span
              className="text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border"
              style={{ borderColor: "var(--border)", color: "var(--accent)", backgroundColor: "var(--surface)" }}
            >
              {t.eyebrow}
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.06]" style={{ color: "var(--text)" }}>
              {t.headline}
            </h1>
            <p className="text-sm font-mono uppercase tracking-wider" style={{ color: "var(--accent)" }}>
              {t.subline}
            </p>
            <p className="text-base sm:text-lg leading-relaxed max-w-2xl" style={{ color: "var(--text-muted)" }}>
              {t.lead}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="#consultation"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-opacity hover:opacity-90"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>{t.ctaPrimary}</span>
            </a>
            <a
              href="#demos"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)", color: "var(--text)" }}
            >
              <Sparkles className="w-4 h-4" style={{ color: "var(--accent)" }} aria-hidden="true" />
              <span>{t.ctaSecondary}</span>
            </a>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-sm font-semibold hover:underline"
              style={{ color: "var(--accent)" }}
            >
              <span>{t.ctaWork}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-3 border-t max-w-lg" style={{ borderColor: "var(--border)" }}>
            <div>
              <div className="text-2xl font-bold" style={{ color: "var(--accent)" }}>7</div>
              <div className="text-xs" style={{ color: "var(--text-muted)" }}>Master&apos;s degrees</div>
            </div>
            <div>
              <div className="text-2xl font-bold" style={{ color: "var(--accent)" }}>1,700+</div>
              <div className="text-xs" style={{ color: "var(--text-muted)" }}>ECTS credits</div>
            </div>
            <div>
              <div className="text-2xl font-bold" style={{ color: "var(--accent)" }}>1,500+</div>
              <div className="text-xs" style={{ color: "var(--text-muted)" }}>CalOne NTNU users</div>
            </div>
          </div>
        </div>

        {/* Right Executive Capability Card */}
        <div
          className="lg:col-span-5 p-6 sm:p-7 rounded-2xl border space-y-5 shadow-sm"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
        >
          <div className="space-y-1 border-b pb-4" style={{ borderColor: "var(--border)" }}>
            <h2 className="text-xl font-bold" style={{ color: "var(--text)" }}>
              {t.cardTitle}
            </h2>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
              {t.cardSub}
            </p>
          </div>
          <div className="space-y-3.5">
            {[Cpu, Workflow, Layers, ShieldCheck].map((Icon, idx) => (
              <div key={t.pillars[idx].title} className="flex items-start gap-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                  style={{ backgroundColor: "var(--accent-soft)", color: "var(--accent)" }}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-semibold text-sm" style={{ color: "var(--text)" }}>
                    {t.pillars[idx].title}
                  </div>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {t.pillars[idx].desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Scenario Demos */}
      <section id="demos" className="space-y-6 scroll-mt-24">
        <div className="space-y-2 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
            {t.demosEyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ color: "var(--text)" }}>
            {t.demosTitle}
          </h2>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            {t.demosLead}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4 flex flex-col gap-2" role="tablist" aria-label="Interactive AI scenarios">
            {(Object.keys(DEMOS) as DemoId[]).map((id) => {
              const item = DEMOS[id];
              const selected = activeDemo === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveDemo(id)}
                  className="text-left p-4 rounded-xl border cursor-pointer transition-all"
                  style={
                    selected
                      ? {
                          borderColor: "var(--accent)",
                          backgroundColor: "var(--accent-soft)",
                        }
                      : {
                          borderColor: "var(--border)",
                          backgroundColor: "var(--surface)",
                        }
                  }
                >
                  <div className="font-bold text-sm" style={{ color: "var(--text)" }}>
                    {item.label}
                  </div>
                  <div className="text-xs font-mono mt-0.5" style={{ color: "var(--accent)" }}>
                    {item.system}
                  </div>
                </button>
              );
            })}
          </div>

          <div
            className="lg:col-span-8 p-6 rounded-2xl border space-y-5"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
          >
            <div className="space-y-1.5">
              <div className="text-xs font-mono uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                Scenario Input
              </div>
              <div
                className="p-3.5 rounded-xl border text-sm font-medium"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)", color: "var(--text)" }}
              >
                &ldquo;{demo.prompt}&rdquo;
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider flex items-center gap-1.5" style={{ color: "var(--accent)" }}>
                <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Execution &amp; Guardrail Trace</span>
              </div>
              <ul className="space-y-1.5 font-mono text-xs p-4 rounded-xl" style={{ backgroundColor: "var(--surface-subtle)", color: "var(--text)" }}>
                {demo.trace.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </div>

            <div
              className="p-4 rounded-xl border space-y-1"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--success-soft)" }}
            >
              <div className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5" style={{ color: "var(--success)" }}>
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{demo.outputTitle}</span>
              </div>
              <p className="text-sm" style={{ color: "var(--text)" }}>
                {demo.outputBody}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t" style={{ borderColor: "var(--border)" }}>
              <div className="flex flex-wrap gap-4">
                {demo.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="text-xs" style={{ color: "var(--text-muted)" }}>{m.label}</div>
                    <div className="text-sm font-bold" style={{ color: "var(--text)" }}>{m.value}</div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {demo.liveDemoUrl && (
                  <a
                    href={demo.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg inline-flex items-center gap-1"
                    style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
                  >
                    <span>Try Live Demo</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
                <Link href={demo.caseUrl} className="text-xs font-semibold inline-flex items-center gap-1 hover:underline" style={{ color: "var(--accent)" }}>
                  <span>Inspect full documentation</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Consulting Services */}
      <section className="space-y-6">
        <div className="space-y-2 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
            {t.servicesEyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ color: "var(--text)" }}>
            {t.servicesTitle}
          </h2>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            {t.servicesLead}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {t.primaryServices.map((s) => (
            <div
              key={s.title}
              className="p-5 rounded-2xl border flex flex-col justify-between gap-3"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
            >
              <div className="space-y-2">
                <h3 className="font-bold text-base" style={{ color: "var(--text)" }}>
                  {s.title}
                </h3>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                  {s.desc}
                </p>
              </div>
              <div className="text-xs font-mono pt-2 border-t" style={{ borderColor: "var(--border)", color: "var(--accent)" }}>
                {s.proof}
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {t.secondaryServices.map((s) => (
            <div
              key={s.title}
              className="p-4 rounded-xl border space-y-1"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--surface-subtle)" }}
            >
              <h3 className="font-semibold text-sm" style={{ color: "var(--text)" }}>{s.title}</h3>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Engagement Models */}
      <section className="space-y-6">
        <div className="space-y-2 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
            {t.engagementsEyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ color: "var(--text)" }}>
            {t.engagementsTitle}
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.engagements.map((e, i) => (
            <div
              key={e.name}
              className="p-5 rounded-2xl border space-y-2.5"
              style={{
                borderColor: i === 0 ? "var(--accent)" : "var(--border)",
                backgroundColor: i === 0 ? "var(--accent-soft)" : "var(--surface)",
              }}
            >
              <div className="text-xs font-mono font-semibold" style={{ color: "var(--accent)" }}>
                {e.tag}
              </div>
              <h3 className="font-bold text-sm" style={{ color: "var(--text)" }}>
                {e.name}
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {e.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Three Audiences + Statement */}
      <section className="space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
            {t.audiencesEyebrow}
          </p>
          <h2 className="text-2xl font-bold tracking-tight" style={{ color: "var(--text)" }}>
            {t.audiencesTitle}
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {[Building2, Briefcase, Handshake].map((Icon, i) => (
            <div
              key={t.audiences[i].title}
              className="p-5 rounded-2xl border space-y-2"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
            >
              <Icon className="w-5 h-5" style={{ color: "var(--accent)" }} aria-hidden="true" />
              <h3 className="font-bold text-base" style={{ color: "var(--text)" }}>{t.audiences[i].title}</h3>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>{t.audiences[i].desc}</p>
            </div>
          ))}
        </div>

        <blockquote
          className="p-6 rounded-2xl border text-sm leading-relaxed"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--surface-subtle)", color: "var(--text)" }}
        >
          {t.statement}
        </blockquote>
      </section>

      {/* Consultation CTA */}
      <section
        id="consultation"
        className="p-8 rounded-2xl border flex flex-col md:flex-row items-start md:items-center justify-between gap-6 scroll-mt-24"
        style={{ borderColor: "var(--accent)", backgroundColor: "var(--surface)" }}
      >
        <div className="space-y-2 max-w-2xl">
          <h2 className="text-2xl font-bold" style={{ color: "var(--text)" }}>
            {t.bookTitle}
          </h2>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            {t.bookDesc}
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href="mailto:lars.foleide@gmail.com?subject=30-minute%20AI%20Consultation%20%E2%80%94%20foleide.com"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold"
            style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>Email to Book</span>
          </a>
          <Link
            href="/chat"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)", color: "var(--text)" }}
          >
            <Sparkles className="w-4 h-4" style={{ color: "var(--accent)" }} aria-hidden="true" />
            <span>Try Foleide AI</span>
          </Link>
          <Link
            href="/cv"
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold border"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)", color: "var(--text)" }}
          >
            <span>View CV</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
