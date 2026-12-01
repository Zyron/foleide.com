"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Send, Sparkles, FileSearch, ExternalLink, CheckCircle2, AlertTriangle } from "lucide-react";
import type { ChatResponse, JobFitResult } from "@/lib/foleide-ai";

interface Message {
  role: "user" | "assistant";
  content: string;
  grounded?: boolean;
  sources?: ChatResponse["sources"];
}

const SAMPLE_QUESTIONS = [
  "Does Lars have experience building multi-agent AI systems?",
  "What has Lars shipped in production with CalOne and MCP?",
  "What is Lars's technical leadership and commercial background?",
  "How does Lars approach AI evaluation, grounding, and reliability?",
];

const SAMPLE_JD = `Tech Lead / Lead AI Engineer
We are building an applied AI team to design target architecture, ship production LLM/agentic workflows and MCP integrations in Python and TypeScript, establish CI/CD and automated AI evaluation, and collaborate with engineering and business stakeholders on scalable cloud operations and responsible AI governance.`;

export function FoleideAIClient() {
  const [tab, setTab] = useState<"chat" | "fit">("chat");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      grounded: true,
      content:
        "Hello! I am Foleide AI — an evidence-grounded knowledge assistant indexing only curated public records of Lars Føleide's AI projects, engineering experience, and education. Ask a technical or leadership question, or switch to the Job Fit Analyzer tab to match a job description.",
      sources: [],
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [jobText, setJobText] = useState("");
  const [fitResult, setFitResult] = useState<JobFitResult | null>(null);
  const [fitLoading, setFitLoading] = useState(false);

  const listRef = useRef<HTMLDivElement>(null);
  const fitRef = useRef<HTMLDivElement>(null);

  // Keep the newest exchange in view: follow the question and the "thinking"
  // indicator to the bottom, then align a new answer's top with the top of the
  // list so long answers are read from the start.
  useEffect(() => {
    const list = listRef.current;
    if (!list || messages.length <= 1) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
    const last = list.lastElementChild as HTMLElement | null;
    const answered = !loading && messages[messages.length - 1].role === "assistant";
    if (answered && last) {
      list.scrollTo({ top: Math.max(0, last.offsetTop - 16), behavior });
    } else {
      list.scrollTo({ top: list.scrollHeight, behavior });
    }
    // On small screens the list itself may be partly off-screen.
    const rect = list.getBoundingClientRect();
    if (rect.bottom > window.innerHeight || rect.top < 0) {
      list.scrollIntoView({ block: "nearest", behavior });
    }
  }, [messages, loading]);

  useEffect(() => {
    if (!fitResult || !fitRef.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    fitRef.current.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
  }, [fitResult]);

  async function sendQuestion(text: string) {
    const q = text.trim();
    if (!q || loading) return;
    setMessages((prev) => [...prev, { role: "user", content: q }]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "chat", query: q }),
      });
      const data: ChatResponse = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.answer,
          grounded: data.grounded,
          sources: data.sources,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          grounded: false,
          content: "Something went wrong querying Foleide AI. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  async function runJobFit(jd: string) {
    const text = jd.trim();
    if (!text || fitLoading) return;
    setFitLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "job-fit", jobDescription: text }),
      });
      const data: JobFitResult = await res.json();
      setFitResult(data);
    } finally {
      setFitLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div
        className="inline-flex rounded-xl p-1 border"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
        role="tablist"
        aria-label="Foleide AI modes"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === "chat"}
          onClick={() => setTab("chat")}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer transition-colors"
          style={
            tab === "chat"
              ? { backgroundColor: "var(--accent)", color: "var(--accent-text)" }
              : { color: "var(--text-muted)" }
          }
        >
          <Sparkles className="w-4 h-4" aria-hidden="true" />
          <span>Knowledge Assistant</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "fit"}
          onClick={() => setTab("fit")}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer transition-colors"
          style={
            tab === "fit"
              ? { backgroundColor: "var(--accent)", color: "var(--accent-text)" }
              : { color: "var(--text-muted)" }
          }
        >
          <FileSearch className="w-4 h-4" aria-hidden="true" />
          <span>Job Fit Analyzer</span>
        </button>
      </div>

      {tab === "chat" ? (
        <div
          className="rounded-2xl border overflow-hidden flex flex-col"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
        >
          <div
            ref={listRef}
            role="log"
            aria-live="polite"
            className="relative p-4 sm:p-6 space-y-4 max-h-[540px] overflow-y-auto"
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className="max-w-2xl rounded-2xl px-4 py-3 text-sm whitespace-pre-line"
                  style={
                    msg.role === "user"
                      ? { backgroundColor: "var(--accent)", color: "var(--accent-text)" }
                      : {
                          backgroundColor: "var(--surface-subtle)",
                          color: "var(--text)",
                          border: "1px solid var(--border)",
                        }
                  }
                >
                  {msg.content}
                  {msg.sources && msg.sources.length > 0 && (
                    <div className="mt-3 pt-2.5 border-t space-y-1.5" style={{ borderColor: "var(--border)" }}>
                      <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                        Cited Public Evidence
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {msg.sources.map((src) => (
                          <Link
                            key={src.id}
                            href={src.url}
                            className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-md border hover:underline"
                            style={{
                              borderColor: "var(--border)",
                              backgroundColor: "var(--surface)",
                              color: "var(--accent)",
                            }}
                          >
                            <span>{src.title}</span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex flex-col items-start">
                <div
                  className="rounded-2xl px-4 py-3 text-sm animate-pulse"
                  style={{
                    backgroundColor: "var(--surface-subtle)",
                    color: "var(--text-muted)",
                    border: "1px solid var(--border)",
                  }}
                >
                  Thinking…
                </div>
              </div>
            )}
          </div>

          <div className="px-4 sm:px-6 py-3 border-t flex flex-wrap gap-2" style={{ borderColor: "var(--border)" }}>
            {SAMPLE_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendQuestion(q)}
                className="text-xs px-3 py-1.5 rounded-full border cursor-pointer transition-colors hover:opacity-85"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--bg)",
                  color: "var(--text-muted)",
                }}
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuestion(input);
            }}
            className="p-4 border-t flex gap-2"
            style={{ borderColor: "var(--border)" }}
          >
            <label htmlFor="foleide-ai-input" className="sr-only">
              Ask Foleide AI a question
            </label>
            <input
              id="foleide-ai-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about multi-agent systems, MCP, CalOne, leadership, or education..."
              className="flex-1 px-4 py-2.5 rounded-xl border text-sm"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--bg)",
                color: "var(--text)",
              }}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold cursor-pointer disabled:opacity-50"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>{loading ? "Thinking..." : "Ask"}</span>
            </button>
          </form>
        </div>
      ) : (
        <div
          className="rounded-2xl border p-6 space-y-5"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold" style={{ color: "var(--text)" }}>
                Evidence-Based Job Fit Analyzer
              </h2>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                Paste a job description (English or Norwegian) to see verified matches and honest gaps.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setJobText(SAMPLE_JD);
                runJobFit(SAMPLE_JD);
              }}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg border cursor-pointer self-start"
              style={{ borderColor: "var(--border)", color: "var(--accent)" }}
            >
              Load Sample Role
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              runJobFit(jobText);
            }}
            className="space-y-3"
          >
            <label htmlFor="job-fit-textarea" className="sr-only">
              Job description text
            </label>
            <textarea
              id="job-fit-textarea"
              rows={6}
              value={jobText}
              onChange={(e) => setJobText(e.target.value)}
              placeholder="Paste role responsibilities, required skills, and tech stack here..."
              className="w-full p-4 rounded-xl border text-sm"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--bg)",
                color: "var(--text)",
              }}
            />
            <button
              type="submit"
              disabled={fitLoading || !jobText.trim()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer disabled:opacity-50"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-text)" }}
            >
              <FileSearch className="w-4 h-4" aria-hidden="true" />
              <span>{fitLoading ? "Analyzing..." : "Analyze Job Fit"}</span>
            </button>
          </form>

          {fitResult && (
            <div ref={fitRef} className="pt-4 border-t space-y-5 scroll-mt-24" style={{ borderColor: "var(--border)" }}>
              <div className="flex flex-wrap items-center gap-4">
                <div
                  className="px-4 py-2 rounded-xl text-center"
                  style={{ backgroundColor: "var(--accent-soft)", color: "var(--accent)" }}
                >
                  <div className="text-2xl font-bold">{fitResult.overallScore}/100</div>
                  <div className="text-xs font-medium">Evidence Fit</div>
                </div>
                <p className="text-sm flex-1 min-w-[240px]" style={{ color: "var(--text)" }}>
                  {fitResult.summary}
                </p>
              </div>

              {fitResult.strengths.length > 0 && (
                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold uppercase tracking-wider" style={{ color: "var(--success)" }}>
                    Verified Strengths ({fitResult.strengths.length})
                  </h3>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {fitResult.strengths.map((s) => (
                      <div
                        key={s.requirement}
                        className="p-3.5 rounded-xl border text-sm space-y-1"
                        style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)" }}
                      >
                        <div className="font-semibold flex items-center gap-1.5" style={{ color: "var(--text)" }}>
                          <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: "var(--success)" }} aria-hidden="true" />
                          <span>{s.requirement}</span>
                        </div>
                        <p className="text-xs" style={{ color: "var(--text-muted)" }}>{s.evidence}</p>
                        <Link href={s.url} className="inline-block text-xs font-semibold hover:underline" style={{ color: "var(--accent)" }}>
                          View evidence →
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {fitResult.gaps.length > 0 && (
                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold uppercase tracking-wider" style={{ color: "var(--warn)" }}>
                    Transparent Gaps to Address ({fitResult.gaps.length})
                  </h3>
                  <div className="space-y-2">
                    {fitResult.gaps.map((g) => (
                      <div
                        key={g.area}
                        className="p-3.5 rounded-xl border text-sm flex items-start gap-2.5"
                        style={{ borderColor: "var(--border)", backgroundColor: "var(--warn-soft)" }}
                      >
                        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--warn)" }} aria-hidden="true" />
                        <div>
                          <div className="font-semibold" style={{ color: "var(--text)" }}>{g.area}</div>
                          <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{g.note}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div
                className="p-4 rounded-xl border text-sm"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--surface-subtle)" }}
              >
                <span className="font-semibold" style={{ color: "var(--text)" }}>Recommended interview angle: </span>
                <span style={{ color: "var(--text-muted)" }}>{fitResult.recommendedAngle}</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
