import { NextRequest, NextResponse } from "next/server";
import { answerQuestion, analyzeJobFit } from "@/lib/foleide-ai";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const mode = body?.mode === "job-fit" ? "job-fit" : "chat";

    if (mode === "job-fit") {
      const jd = typeof body?.jobDescription === "string" ? body.jobDescription : "";
      if (jd.length > 15000) {
        return NextResponse.json({ error: "Job description too long (max 15,000 chars)." }, { status: 400 });
      }
      return NextResponse.json(analyzeJobFit(jd));
    }

    const query = typeof body?.query === "string" ? body.query : "";
    if (query.length > 2000) {
      return NextResponse.json({ error: "Query too long (max 2,000 chars)." }, { status: 400 });
    }
    return NextResponse.json(answerQuestion(query));
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }
}
