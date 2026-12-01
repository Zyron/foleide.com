/**
 * Weekly Foleide AI usage report: reads foleide.ai_logs through the
 * service-role-only RPC public.foleide_ai_logs_between and renders an
 * email-safe HTML summary (inline styles, table layout).
 */

export type AiLogRow = {
  id: number;
  created_at: string;
  source: "chat" | "job-fit" | "mcp";
  tool: string | null;
  input: string;
  output_summary: string | null;
  country: string | null;
  user_agent: string | null;
  referer: string | null;
};

export async function fetchAiLogs(from: Date, to: Date): Promise<AiLogRow[]> {
  const url = process.env.FOLEIDE_LOG_SUPABASE_URL;
  const key = process.env.FOLEIDE_LOG_SUPABASE_KEY;
  if (!url || !key) throw new Error("FOLEIDE_LOG_SUPABASE_URL / FOLEIDE_LOG_SUPABASE_KEY not set");
  const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/rpc/foleide_ai_logs_between`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ p_from: from.toISOString(), p_to: to.toISOString() }),
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`Supabase RPC failed: HTTP ${res.status}`);
  return (await res.json()) as AiLogRow[];
}

const TZ = "Europe/Oslo";

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function clip(s: string, n: number): string {
  const t = s.replace(/\s+/g, " ").trim();
  return t.length > n ? `${t.slice(0, n - 1)}…` : t;
}

function fmtDate(d: Date, withTime = false): string {
  return new Intl.DateTimeFormat("nb-NO", {
    timeZone: TZ,
    weekday: withTime ? "short" : undefined,
    day: "numeric",
    month: "short",
    year: withTime ? undefined : "numeric",
    hour: withTime ? "2-digit" : undefined,
    minute: withTime ? "2-digit" : undefined,
  }).format(d);
}

function clientName(ua: string | null): string {
  if (!ua) return "Unknown";
  const u = ua.toLowerCase();
  if (/bot|crawler|spider|curl|python|node|axios|go-http/.test(u)) return "Script / bot";
  if (u.includes("claude")) return "Claude";
  if (u.includes("openai") || u.includes("chatgpt")) return "ChatGPT";
  if (u.includes("cursor")) return "Cursor";
  if (u.includes("vscode") || u.includes("copilot")) return "VS Code";
  if (u.includes("edg/")) return "Edge";
  if (u.includes("firefox")) return "Firefox";
  if (u.includes("chrome")) return /mobile|android/.test(u) ? "Chrome (mobile)" : "Chrome";
  if (u.includes("safari")) return /iphone|ipad|mobile/.test(u) ? "Safari (iOS)" : "Safari";
  return "Other";
}

function countBy<T>(items: T[], key: (t: T) => string): [string, number][] {
  const m = new Map<string, number>();
  for (const it of items) m.set(key(it), (m.get(key(it)) ?? 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
}

const C = {
  bg: "#f4f4f5",
  card: "#ffffff",
  text: "#18181b",
  muted: "#71717a",
  border: "#e4e4e7",
  accent: "#2563eb",
};

function statCell(label: string, value: number): string {
  return `<td style="padding:12px 8px;text-align:center;border:1px solid ${C.border};border-radius:8px;background:${C.card};">
    <div style="font-size:24px;font-weight:700;color:${C.text};">${value}</div>
    <div style="font-size:12px;color:${C.muted};text-transform:uppercase;letter-spacing:.04em;">${label}</div></td>`;
}

function section(title: string, body: string): string {
  return `<tr><td style="padding:20px 24px 4px;"><h2 style="margin:0 0 8px;font-size:16px;color:${C.text};">${esc(title)}</h2>${body}</td></tr>`;
}

function pairsTable(rows: [string, number][]): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:14px;">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:4px 0;border-bottom:1px solid ${C.border};color:${C.text};">${esc(k)}</td><td style="padding:4px 0;border-bottom:1px solid ${C.border};text-align:right;color:${C.muted};">${v}</td></tr>`
    )
    .join("")}</table>`;
}

function entryList(rows: AiLogRow[], render: (r: AiLogRow) => string, limit: number): string {
  const shown = rows.slice(-limit).reverse();
  const more = rows.length - shown.length;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:14px;">${shown
    .map(
      (r) =>
        `<tr><td style="padding:8px 0;border-bottom:1px solid ${C.border};vertical-align:top;">
          <div style="font-size:12px;color:${C.muted};">${esc(fmtDate(new Date(r.created_at), true))} · ${esc(r.country ?? "??")} · ${esc(clientName(r.user_agent))}</div>
          ${render(r)}</td></tr>`
    )
    .join("")}</table>${more > 0 ? `<p style="margin:8px 0 0;font-size:12px;color:${C.muted};">+ ${more} older entries not shown.</p>` : ""}`;
}

export function renderUsageReport(rows: AiLogRow[], from: Date, to: Date): { subject: string; html: string; text: string } {
  const chat = rows.filter((r) => r.source === "chat");
  const fit = rows.filter((r) => r.source === "job-fit");
  const mcp = rows.filter((r) => r.source === "mcp");
  const range = `${fmtDate(from)} – ${fmtDate(new Date(to.getTime() - 1))}`;
  const subject = `Foleide AI weekly: ${rows.length} ${rows.length === 1 ? "request" : "requests"} (${range})`;

  const parts: string[] = [];
  parts.push(
    section(
      "Overview",
      `<table role="presentation" width="100%" cellpadding="0" cellspacing="6" style="border-collapse:separate;"><tr>${statCell("Chat", chat.length)}${statCell("Job Fit", fit.length)}${statCell("MCP", mcp.length)}</tr></table>`
    )
  );
  parts.push(section("Countries", pairsTable(countBy(rows, (r) => r.country ?? "Unknown").slice(0, 10))));
  parts.push(section("Clients", pairsTable(countBy(rows, (r) => clientName(r.user_agent)).slice(0, 10))));

  if (chat.length) {
    parts.push(
      section(
        `Chat questions (${chat.length})`,
        entryList(
          chat,
          (r) =>
            `<div style="color:${C.text};font-weight:600;">${esc(clip(r.input, 300))}</div>${
              r.output_summary ? `<div style="color:${C.muted};margin-top:2px;">${esc(clip(r.output_summary, 200))}</div>` : ""
            }`,
          40
        )
      )
    );
  }
  if (fit.length) {
    parts.push(
      section(
        `Job Fit analyses (${fit.length})`,
        entryList(
          fit,
          (r) =>
            `<div style="color:${C.text};font-weight:600;">${esc(r.output_summary ? clip(r.output_summary, 160) : "—")}</div><div style="color:${C.muted};margin-top:2px;">${esc(clip(r.input, 400))}</div>`,
          20
        )
      )
    );
  }
  if (mcp.length) {
    parts.push(section("MCP tools", pairsTable(countBy(mcp, (r) => r.tool || "unknown"))));
    parts.push(
      section(
        `MCP calls (${mcp.length})`,
        entryList(
          mcp,
          (r) =>
            `<div style="color:${C.text};"><code style="font-family:Menlo,Consolas,monospace;font-size:13px;">${esc(r.tool || "unknown")}</code> <span style="color:${C.muted};">${esc(r.output_summary ?? "")}</span></div>${
              r.input && r.input !== "{}" ? `<div style="color:${C.muted};margin-top:2px;font-family:Menlo,Consolas,monospace;font-size:12px;">${esc(clip(r.input, 300))}</div>` : ""
            }`,
          30
        )
      )
    );
  }

  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background:${C.bg};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.bg};"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:${C.card};border:1px solid ${C.border};border-radius:12px;">
<tr><td style="padding:24px 24px 0;">
  <div style="font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${C.accent};">Foleide AI · weekly usage</div>
  <h1 style="margin:6px 0 0;font-size:22px;color:${C.text};">${rows.length} ${rows.length === 1 ? "request" : "requests"} this week</h1>
  <div style="font-size:14px;color:${C.muted};margin-top:4px;">${esc(range)}</div>
</td></tr>
${parts.join("\n")}
<tr><td style="padding:20px 24px 24px;font-size:12px;color:${C.muted};">
  Sent automatically every Sunday at 07:00 when there was usage. Full log: Supabase → SuccessMentors → schema <code>foleide</code> → <code>ai_logs</code>.
</td></tr>
</table></td></tr></table></body></html>`;

  const text = [
    subject,
    "",
    `Chat: ${chat.length}  Job Fit: ${fit.length}  MCP: ${mcp.length}`,
    "",
    ...chat.slice(-40).reverse().map((r) => `- [chat] ${clip(r.input, 200)}`),
    ...fit.slice(-20).reverse().map((r) => `- [job-fit] ${r.output_summary ? clip(r.output_summary, 160) : clip(r.input, 160)}`),
    ...mcp.slice(-30).reverse().map((r) => `- [mcp] ${r.tool || "unknown"} ${clip(r.input, 120)}`),
  ].join("\n");

  return { subject, html, text };
}

/**
 * Sends through CalOne's mail endpoint (www.calone.com, local Postfix), so no
 * third-party email service is needed. Sender: "Foleide AI <calone-noreply@calone.com>".
 * Without USAGE_REPORT_TO the endpoint falls back to its default admin inbox.
 */
export async function sendReportEmail(subject: string, html: string, text: string): Promise<void> {
  const endpoint = process.env.USAGE_REPORT_EMAIL_ENDPOINT ?? "https://www.calone.com/api/eventplanner-send-email";
  const to = (process.env.USAGE_REPORT_TO ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ subject, content: text, html, from_name: "Foleide AI", ...(to.length ? { recipients: to } : {}) }),
    signal: AbortSignal.timeout(20000),
  });
  const body = (await res.json().catch(() => ({}))) as { success?: boolean; error?: string };
  if (!res.ok || !body.success) throw new Error(`CalOne email failed: HTTP ${res.status} ${body.error ?? ""}`.trim());
}
