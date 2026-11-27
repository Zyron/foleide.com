import Link from "next/link";
import { profile } from "@/lib/foleide-ai";

export function Footer() {
  return (
    <footer
      className="site-footer border-t mt-16"
      style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm">
        <div>
          <p className="font-semibold" style={{ color: "var(--text)" }}>
            {profile.name}
          </p>
          <p style={{ color: "var(--text-muted)" }}>
            {profile.location} · Available for full-time roles from January 2027
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4" style={{ color: "var(--text-muted)" }}>
          <Link href="/ai" className="hover:underline">AI Framework</Link>
          <Link href="/projects" className="hover:underline">Projects</Link>
          <Link href="/cv" className="hover:underline">CV</Link>
          <Link href="/chat" className="hover:underline">Foleide AI</Link>
          <a href="/api/mcp" className="font-mono text-xs px-2 py-0.5 rounded border hover:underline" style={{ borderColor: "var(--border)" }}>
            MCP /api/mcp
          </a>
        </div>
      </div>
    </footer>
  );
}
