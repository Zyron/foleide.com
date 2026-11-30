import type { Metadata } from "next";
import { FoleideAIClient } from "@/components/FoleideAIClient";

export const metadata: Metadata = {
  alternates: { canonical: "/chat" },
  title: "Foleide AI — Knowledge Assistant & Job Fit Analyzer",
  description:
    "Ask evidence-grounded questions about Lars Føleide's AI engineering work or paste a job description into the Job Fit Analyzer.",
};

export default function ChatPage() {
  return (
    <div className="space-y-8 max-w-4xl">
      <header className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
          Interactive AI Proof
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: "var(--text)" }}>
          Foleide AI
        </h1>
        <p className="text-base" style={{ color: "var(--text-muted)" }}>
          Evidence-grounded professional knowledge assistant and Job Fit Analyzer. Indexes only curated public
          records — refuses out-of-scope or private queries rather than fabricating credentials.
        </p>
        <p className="text-xs" style={{ color: "var(--text-muted)" }}>
          Questions and pasted job descriptions are logged, with country and browser type but no IP address, so
          Lars can see how the assistant is used. Please don&apos;t include personal or confidential information.
        </p>
      </header>

      <FoleideAIClient />

      <section
        className="p-5 rounded-2xl border space-y-2 text-sm"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
      >
        <h2 className="font-bold" style={{ color: "var(--text)" }}>
          Connect via Model Context Protocol (Read-Only MCP)
        </h2>
        <p style={{ color: "var(--text-muted)" }}>
          External AI agents can discover and invoke public read-only tools (<code className="font-mono text-xs">get_profile</code>,{" "}
          <code className="font-mono text-xs">list_projects</code>, <code className="font-mono text-xs">get_project</code>,{" "}
          <code className="font-mono text-xs">search_evidence</code>, <code className="font-mono text-xs">analyze_job_fit</code>) via JSON-RPC 2.0 at{" "}
          <code className="font-mono text-xs">/api/mcp</code>.{" "}
          <a href="/mcp" className="underline" style={{ color: "var(--accent)" }}>
            Setup guide for ChatGPT, Claude, Cursor and VS Code
          </a>.
        </p>
      </section>
    </div>
  );
}
