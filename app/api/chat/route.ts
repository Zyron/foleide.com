import { NextRequest, NextResponse } from "next/server";
import { answerQuestion, analyzeJobFit } from "@/lib/foleide-ai";
import { logAiUsage } from "@/lib/ai-log";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const mode = body?.mode === "job-fit" ? "job-fit" : "chat";

    if (mode === "job-fit") {
      const jd = typeof body?.jobDescription === "string" ? body.jobDescription : "";
      if (jd.length > 15000) {
        return NextResponse.json({ error: "Job description too long (max 15,000 chars)." }, { status: 400 });
      }
      const fit = analyzeJobFit(jd);
      logAiUsage(req, { source: "job-fit", input: jd, outputSummary: `score ${fit.overallScore}: ${fit.summary}` });
      return NextResponse.json(fit);
    }

    const query = typeof body?.query === "string" ? body.query : "";
    if (query.length > 2000) {
      return NextResponse.json({ error: "Query too long (max 2,000 chars)." }, { status: 400 });
    }
    const answer = answerQuestion(query);
    if (query.trim()) logAiUsage(req, { source: "chat", input: query, outputSummary: answer.answer });
    return NextResponse.json(answer);
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }
}
