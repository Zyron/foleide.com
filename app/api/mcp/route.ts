import { NextRequest, NextResponse } from "next/server";
import {
  profile,
  skills,
  projects,
  getProjectBySlug,
  searchEvidence,
  analyzeJobFit,
} from "@/lib/foleide-ai";

const MCP_TOOLS = [
  {
    name: "get_profile",
    description: "Get Lars Rune Føleide's public executive profile, headline metrics, and availability.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "list_projects",
    description: "List all documented AI and software engineering case studies.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "get_project",
    description: "Retrieve a full 10-section engineering case study by slug.",
    inputSchema: {
      type: "object",
      properties: { slug: { type: "string" } },
      required: ["slug"],
    },
  },
  {
    name: "search_evidence",
    description: "Search Lars's curated public professional evidence base.",
    inputSchema: {
      type: "object",
      properties: { query: { type: "string" } },
      required: ["query"],
    },
  },
  {
    name: "analyze_job_fit",
    description: "Analyze how a job description matches Lars's documented public competencies and transparent gaps.",
    inputSchema: {
      type: "object",
      properties: { jobDescription: { type: "string" } },
      required: ["jobDescription"],
    },
  },
];

export async function GET() {
  return NextResponse.json({
    server: "foleide-ai-mcp",
    version: "1.0.0",
    mode: "read-only",
    protocol: "JSON-RPC 2.0 (MCP-compatible)",
    description: "Public read-only Model Context Protocol endpoint for foleide.com.",
    tools: MCP_TOOLS,
  });
}

export async function POST(req: NextRequest) {
  try {
    const rpc = await req.json();
    const id = rpc?.id ?? null;
    const method = rpc?.method;

    if (method === "initialize") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: "2024-11-05",
          serverInfo: { name: "foleide-ai-mcp", version: "1.0.0" },
          capabilities: { tools: {} },
        },
      });
    }

    if (method === "tools/list") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: { tools: MCP_TOOLS },
      });
    }

    if (method === "tools/call") {
      const name = rpc?.params?.name;
      const args = rpc?.params?.arguments ?? {};
      let payload: unknown;

      switch (name) {
        case "get_profile":
          payload = { profile, competencyDomains: skills.map((s) => s.domain) };
          break;
        case "list_projects":
          payload = projects.map(({ slug, title, category, status, tagline, stack }) => ({
            slug,
            title,
            category,
            status,
            tagline,
            stack,
          }));
          break;
        case "get_project":
          payload = getProjectBySlug(String(args.slug ?? "")) ?? { error: "Project not found" };
          break;
        case "search_evidence":
          payload = searchEvidence(String(args.query ?? ""), 4).map((h) => h.chunk);
          break;
        case "analyze_job_fit":
          payload = analyzeJobFit(String(args.jobDescription ?? ""));
          break;
        default:
          return NextResponse.json(
            { jsonrpc: "2.0", id, error: { code: -32601, message: `Unknown tool: ${name}` } },
            { status: 400 }
          );
      }

      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: JSON.stringify(payload, null, 2) }],
        },
      });
    }

    return NextResponse.json(
      { jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } },
      { status: 400 }
    );
  } catch {
    return NextResponse.json(
      { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } },
      { status: 400 }
    );
  }
}
