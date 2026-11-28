const box = {
  fill: "var(--surface-subtle)",
  stroke: "var(--border)",
  strokeWidth: 1.5,
  rx: 10,
} as const;

const accentBox = { ...box, stroke: "var(--accent)" } as const;

function Label({ x, y, title, sub }: { x: number; y: number; title: string; sub?: string }) {
  return (
    <>
      <text x={x} y={sub ? y - 7 : y + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text)">
        {title}
      </text>
      {sub && (
        <text x={x} y={y + 13} textAnchor="middle" fontSize="11.5" fill="var(--text-muted)">
          {sub}
        </text>
      )}
    </>
  );
}

function Arrow({ d }: { d: string }) {
  return <path d={d} fill="none" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#calone-arrow)" />;
}

export function CalOneArchitectureDiagram() {
  return (
    <figure className="p-5 sm:p-6 rounded-2xl border space-y-3" style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}>
      <h2 className="text-sm font-bold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
        Architecture at a glance
      </h2>
      <svg
        viewBox="0 0 820 400"
        role="img"
        aria-labelledby="calone-arch-title calone-arch-desc"
        className="w-full h-auto"
      >
        <title id="calone-arch-title">CalOne architecture</title>
        <desc id="calone-arch-desc">
          Students use React web and mobile apps and calendar subscriptions; AI agents connect through MCP. Requests pass
          nginx to the Python backend, which runs the AI import, the calendar generator and the MCP service, backed by
          calendar files, Supabase and several LLM providers. CI, watchdogs and alerts surround the system.
        </desc>
        <defs>
          <marker id="calone-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--text-muted)" />
          </marker>
        </defs>

        {/* Clients */}
        <text x="20" y="28" fontSize="11" fontWeight="700" letterSpacing="1.5" fill="var(--text-muted)">USERS &amp; AGENTS</text>
        <rect x="20" y="44" width="170" height="56" {...box} />
        <Label x={105} y={72} title="Web & mobile apps" sub="React · TypeScript" />
        <rect x="20" y="120" width="170" height="56" {...box} />
        <Label x={105} y={148} title="Phone calendars" sub="ICS subscriptions" />
        <rect x="20" y="196" width="170" height="56" {...accentBox} />
        <Label x={105} y={224} title="AI agents" sub="ChatGPT · Claude via MCP" />

        {/* Edge */}
        <rect x="245" y="110" width="110" height="76" {...box} />
        <Label x={300} y={148} title="nginx" sub="TLS · routing" />
        <Arrow d="M190,72 C220,72 220,130 243,135" />
        <Arrow d="M190,148 L243,148" />
        <Arrow d="M190,224 C220,224 220,166 243,161" />

        {/* Backend */}
        <text x="410" y="28" fontSize="11" fontWeight="700" letterSpacing="1.5" fill="var(--text-muted)">PYTHON BACKEND · DIGITALOCEAN LINUX</text>
        <rect x="400" y="40" width="230" height="230" rx="14" fill="none" stroke="var(--border)" strokeWidth="1.5" strokeDasharray="5 4" />
        <rect x="415" y="56" width="200" height="56" {...accentBox} />
        <Label x={515} y={84} title="AI event import" sub="parse → validate → user confirms" />
        <rect x="415" y="126" width="200" height="56" {...box} />
        <Label x={515} y={154} title="Calendar generator" sub="Flask · uWSGI · JSON + ICS" />
        <rect x="415" y="196" width="200" height="56" {...accentBox} />
        <Label x={515} y={224} title="MCP service" sub="public read · private write" />
        <Arrow d="M355,148 L398,148" />

        {/* Data & providers */}
        <rect x="660" y="56" width="150" height="56" {...box} />
        <Label x={735} y={84} title="LLM providers" sub="Groq · Gemini · DeepSeek" />
        <rect x="660" y="126" width="150" height="56" {...box} />
        <Label x={735} y={154} title="Calendar files" sub="JSON · ICS" />
        <rect x="660" y="196" width="150" height="56" {...box} />
        <Label x={735} y={224} title="Supabase" sub="PostgreSQL · RLS" />
        <Arrow d="M615,84 L658,84" />
        <Arrow d="M615,154 L658,154" />
        <Arrow d="M615,224 L658,224" />

        {/* Ops band */}
        <rect x="20" y="300" width="790" height="80" rx="14" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1.5" />
        <text x="40" y="326" fontSize="11" fontWeight="700" letterSpacing="1.5" fill="var(--text-muted)">QUALITY &amp; OPERATIONS</text>
        <text x="40" y="352" fontSize="13" fill="var(--text)">
          GitHub Actions smoke test · 228 test files · MCP health checks · watchdogs · alerts: email → SMS → phone call
        </text>
        <Arrow d="M515,298 L515,272" />
      </svg>
    </figure>
  );
}
