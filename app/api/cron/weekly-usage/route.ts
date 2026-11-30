import { NextRequest, NextResponse } from "next/server";
import { fetchAiLogs, renderUsageReport, sendReportEmail } from "@/lib/usage-report";

/**
 * Weekly Foleide AI usage email, Sundays 07:00 Europe/Oslo.
 *
 * Vercel cron runs in UTC, so vercel.json schedules this at 05:00 and 06:00
 * UTC on Sundays; only the run that falls in the 07:00 Oslo hour sends
 * (05:00 UTC in summer time, 06:00 UTC in winter time).
 * No usage in the past 7 days means no email.
 *
 * Manual use (with the CRON_SECRET bearer token):
 *   ?preview=1  returns the HTML without sending
 *   ?force=1    sends now, ignoring the Sunday 07:00 check
 */
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const params = req.nextUrl.searchParams;
  const preview = params.get("preview") === "1";
  const force = params.get("force") === "1";

  const now = new Date();
  if (!preview && !force) {
    const oslo = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Oslo",
      weekday: "short",
      hour: "2-digit",
      hour12: false,
    }).formatToParts(now);
    const weekday = oslo.find((p) => p.type === "weekday")?.value;
    const hour = oslo.find((p) => p.type === "hour")?.value;
    if (weekday !== "Sun" || hour !== "07") {
      return NextResponse.json({ skipped: "not Sunday 07:00 in Oslo", weekday, hour });
    }
  }

  const from = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  try {
    const rows = await fetchAiLogs(from, now);
    if (rows.length === 0 && !preview) {
      return NextResponse.json({ skipped: "no usage", from, to: now });
    }
    const report = renderUsageReport(rows, from, now);
    if (preview) {
      return new NextResponse(report.html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
    }
    const id = await sendReportEmail(report.subject, report.html, report.text);
    return NextResponse.json({ sent: true, id, entries: rows.length });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("weekly usage report failed:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
