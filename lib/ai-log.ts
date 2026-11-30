import { after } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Logs Foleide AI usage (website chat, Job Fit Analyzer and MCP tool calls)
 * to Supabase through the locked-down RPC function public.foleide_log_ai,
 * which writes to foleide.ai_logs. Only the service-role key may call it.
 *
 * Logging is skipped when the env vars are missing, and it never delays or
 * breaks a response: it runs after the response is sent and swallows errors.
 * IP addresses are not stored; only the Vercel country code.
 */
export type AiLogEntry = {
  source: "chat" | "job-fit" | "mcp";
  tool?: string | null;
  input: string;
  outputSummary?: string | null;
};

export function logAiUsage(req: NextRequest, entry: AiLogEntry): void {
  const url = process.env.FOLEIDE_LOG_SUPABASE_URL;
  const key = process.env.FOLEIDE_LOG_SUPABASE_KEY;
  if (!url || !key) return;

  const body = {
    p_source: entry.source,
    p_tool: entry.tool ?? null,
    p_input: entry.input,
    p_output_summary: entry.outputSummary ?? null,
    p_country: req.headers.get("x-vercel-ip-country"),
    p_user_agent: req.headers.get("user-agent"),
    p_referer: req.headers.get("referer"),
  };

  after(async () => {
    try {
      const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/rpc/foleide_log_ai`, {
        method: "POST",
        headers: {
          apikey: key,
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(5000),
      });
      if (!res.ok) console.error(`foleide ai-log failed: HTTP ${res.status}`);
    } catch (err) {
      console.error("foleide ai-log failed:", err instanceof Error ? err.message : err);
    }
  });
}
