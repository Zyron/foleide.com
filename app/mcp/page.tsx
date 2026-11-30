import type { Metadata } from "next";
import Link from "next/link";
import { CopyButton } from "@/components/CopyButton";

const MCP_URL = "https://foleide.com/api/mcp";

export const metadata: Metadata = {
  alternates: { canonical: "/mcp" },
  title: "Connect Your AI to foleide.com — Read-Only MCP Server",
  description:
    "Add Lars Føleide's public, read-only MCP server to ChatGPT, Claude, Claude Code, Cursor or VS Code and ask about his work or check a job description against his documented experience.",
};

const card = { borderColor: "var(--border)", backgroundColor: "var(--surface)" };
const muted = { color: "var(--text-muted)" };
const strong = { color: "var(--text)" };

function Code({ children }: { children: React.ReactNode }) {
  return <code className="font-mono text-xs">{children}</code>;
}

function Block({ code }: { code: string }) {
  return (
    <div className="relative">
      <pre
        className="font-mono text-xs p-4 pr-20 rounded-xl overflow-x-auto border"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--surface-subtle)", color: "var(--text)" }}
      >
        {code}
      </pre>
      <div className="absolute top-2 right-2">
        <CopyButton text={code} />
      </div>
    </div>
  );
}

const CLIENTS: { name: string; steps: React.ReactNode[]; note?: React.ReactNode; code?: string }[] = [
  {
    name: "ChatGPT",
    steps: [
      <>Open <strong style={strong}>Settings → Apps → Advanced settings</strong> and turn on <strong style={strong}>Developer mode</strong>.</>,
      <>Back in <strong style={strong}>Apps</strong>, click <strong style={strong}>Create</strong>.</>,
      <>Give it a name (e.g. <em>Lars Føleide</em>), paste the URL above, and choose <strong style={strong}>No authentication</strong>.</>,
      <>In a new chat, turn on Developer mode and the connector from the tools menu, then ask away.</>,
    ],
    note: (
      <>
        Availability of Developer mode depends on your ChatGPT plan and workspace settings. ChatGPT caches the tool
        list when the connector is added; use <strong style={strong}>Refresh</strong> in the connector settings if tools change.
      </>
    ),
  },
  {
    name: "Claude (claude.ai and desktop app)",
    steps: [
      <>Open <strong style={strong}>Settings → Connectors</strong> (or <strong style={strong}>Customize → Connectors</strong>).</>,
      <>Click <strong style={strong}>Add custom connector</strong>.</>,
      <>Paste the URL above, leave sign-in off, and click <strong style={strong}>Add</strong>.</>,
      <>Enable the connector in a chat from the tools menu and ask away.</>,
    ],
    note: <>On Team and Enterprise plans an owner may need to add the connector first.</>,
  },
  {
    name: "Claude Code",
    steps: [<>Run this in your terminal, then start <Code>claude</Code> and check with <Code>/mcp</Code>:</>],
    code: `claude mcp add --transport http foleide ${MCP_URL}`,
  },
  {
    name: "Cursor",
    steps: [<>Add this to <Code>~/.cursor/mcp.json</Code> (or <Code>.cursor/mcp.json</Code> in a project):</>],
    code: `{
  "mcpServers": {
    "foleide": { "url": "${MCP_URL}" }
  }
}`,
  },
  {
    name: "VS Code (GitHub Copilot agent mode)",
    steps: [<>Add this to <Code>.vscode/mcp.json</Code>, then start the server from the file or the MCP view:</>],
    code: `{
  "servers": {
    "foleide": { "type": "http", "url": "${MCP_URL}" }
  }
}`,
  },
];

const TOOLS: [string, string][] = [
  ["get_profile", "Public profile, headline metrics and availability."],
  ["list_projects", "All documented case studies with stack and status."],
  ["get_project", "One full case study by slug, e.g. calone-calendar."],
  ["search_evidence", "Search the curated public evidence base."],
  ["analyze_job_fit", "Paste a job description: get documented strengths and honest gaps."],
];

const PROMPTS = [
  "Using the foleide connector, summarise Lars Føleide's experience with AI in production.",
  "What has Lars built with MCP and AI agents? Cite the case studies.",
  "Here is a job description: [paste]. Use analyze_job_fit and tell me where Lars fits and where the gaps are.",
];

export default function McpPage() {
  return (
    <div className="space-y-8 max-w-4xl">
      <header className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
          Model Context Protocol
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight" style={strong}>
          Connect your AI assistant to foleide.com
        </h1>
        <p className="text-base" style={muted}>
          foleide.com runs a public MCP server. Add it to ChatGPT, Claude or your code editor and your assistant can
          look up Lars&apos;s profile, case studies and evidence directly, or check a job description against his
          documented experience. It is read-only, needs no login, and serves only the same public data as this site.
        </p>
      </header>

      <section className="p-5 rounded-2xl border space-y-3" style={card}>
        <h2 className="font-bold" style={strong}>Server URL</h2>
        <div
          className="flex items-center justify-between gap-3 p-3 rounded-xl border"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--surface-subtle)" }}
        >
          <code className="font-mono text-sm break-all" style={strong}>{MCP_URL}</code>
          <CopyButton text={MCP_URL} label="Copy URL" />
        </div>
        <p className="text-sm" style={muted}>
          Transport: Streamable HTTP (JSON-RPC 2.0). Authentication: none.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold" style={strong}>Set it up</h2>
        {CLIENTS.map((c) => (
          <div key={c.name} className="p-5 rounded-2xl border space-y-3 text-sm" style={card}>
            <h3 className="font-bold" style={strong}>{c.name}</h3>
            <ol className="list-decimal pl-5 space-y-1.5" style={muted}>
              {c.steps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
            {c.code && <Block code={c.code} />}
            {c.note && <p className="text-xs" style={muted}>{c.note}</p>}
          </div>
        ))}
        <p className="text-xs" style={muted}>
          Menu names change often. If a label above doesn&apos;t match your screen, look for &ldquo;connectors&rdquo;,
          &ldquo;apps&rdquo; or &ldquo;MCP&rdquo; in your client&apos;s settings.
        </p>
      </section>

      <section className="p-5 rounded-2xl border space-y-3 text-sm" style={card}>
        <h2 className="font-bold" style={strong}>Available tools</h2>
        <ul className="space-y-2">
          {TOOLS.map(([name, desc]) => (
            <li key={name} style={muted}>
              <Code>{name}</Code> — {desc}
            </li>
          ))}
        </ul>
        <p className="text-xs" style={muted}>
          All tools are marked read-only and cannot act on your behalf. Tool calls and their arguments are logged,
          with country and client type but no IP address, so Lars can see how the server is used. Don&apos;t send
          personal or confidential information.
        </p>
      </section>

      <section className="p-5 rounded-2xl border space-y-3 text-sm" style={card}>
        <h2 className="font-bold" style={strong}>Try asking</h2>
        <ul className="space-y-2">
          {PROMPTS.map((p) => (
            <li key={p} className="flex items-start justify-between gap-3">
              <span style={muted}>&ldquo;{p}&rdquo;</span>
              <CopyButton text={p} />
            </li>
          ))}
        </ul>
      </section>

      <p className="text-sm" style={muted}>
        No AI client at hand? Use{" "}
        <Link href="/chat" className="underline" style={{ color: "var(--accent)" }}>Foleide AI</Link>{" "}
        in the browser, or inspect the raw server description at{" "}
        <a href="/api/mcp" className="font-mono underline" style={{ color: "var(--accent)" }}>/api/mcp</a>.
      </p>
    </div>
  );
}
