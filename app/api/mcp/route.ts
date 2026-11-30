import { NextRequest, NextResponse } from "next/server";
import {
  profile,
  skills,
  projects,
  getProjectBySlug,
  searchEvidence,
  analyzeJobFit,
} from "@/lib/foleide-ai";
import { logAiUsage } from "@/lib/ai-log";

const READ_ONLY = { readOnlyHint: true, destructiveHint: false, openWorldHint: false };

const MCP_TOOLS = [
  {
    name: "get_profile",
    description: "Get Lars Føleide's public executive profile, headline metrics, and availability.",
    inputSchema: { type: "object", properties: {} },
    annotations: READ_ONLY,
  },
  {
    name: "list_projects",
    description: "List all documented AI and software engineering case studies.",
    inputSchema: { type: "object", properties: {} },
    annotations: READ_ONLY,
  },
  {
    name: "get_project",
    description: "Retrieve a full 10-section engineering case study by slug.",
    inputSchema: {
      type: "object",
      properties: { slug: { type: "string" } },
      required: ["slug"],
    },
    annotations: READ_ONLY,
  },
  {
    name: "search_evidence",
    description: "Search Lars's curated public professional evidence base.",
    inputSchema: {
      type: "object",
      properties: { query: { type: "string" } },
      required: ["query"],
    },
    annotations: READ_ONLY,
  },
  {
    name: "analyze_job_fit",
    description: "Analyze how a job description matches Lars's documented public competencies and transparent gaps.",
    inputSchema: {
      type: "object",
      properties: { jobDescription: { type: "string" } },
      required: ["jobDescription"],
    },
    annotations: READ_ONLY,
  },
];

const SUPPORTED_PROTOCOL_VERSIONS = ["2025-06-18", "2025-03-26", "2024-11-05"];
const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version, Authorization",
  "Access-Control-Expose-Headers": "Mcp-Session-Id",
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET(req: NextRequest) {
  // Streamable HTTP: this server offers no server-initiated SSE stream.
  if ((req.headers.get("accept") ?? "").includes("text/event-stream")) {
    return new NextResponse(null, { status: 405, headers: { ...CORS_HEADERS, Allow: "POST, OPTIONS" } });
  }
  return NextResponse.json(
    {
      server: "foleide-ai-mcp",
      version: "1.0.0",
      mode: "read-only",
      protocol: "MCP over Streamable HTTP (JSON-RPC 2.0)",
      description: "Public read-only Model Context Protocol endpoint for foleide.com.",
      tools: MCP_TOOLS,
    },
    { headers: CORS_HEADERS }
  );
}

export async function DELETE() {
  return new NextResponse(null, { status: 405, headers: { ...CORS_HEADERS, Allow: "POST, OPTIONS" } });
}

export async function POST(req: NextRequest) {
  let rpc: { id?: unknown; method?: string; params?: Record<string, unknown> };
  try {
    rpc = await req.json();
  } catch {
    return NextResponse.json(
      { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } },
      { status: 400, headers: CORS_HEADERS }
    );
  }
  // Notifications and responses carry no id and get 202 Accepted with no body.
  if (rpc?.id === undefined || rpc?.id === null) {
    return new NextResponse(null, { status: 202, headers: CORS_HEADERS });
  }
  const res = handle(rpc);
  if (rpc.method === "tools/call") {
    logAiUsage(req, {
      source: "mcp",
      tool: String(rpc.params?.name ?? ""),
      input: JSON.stringify(rpc.params?.arguments ?? {}),
      outputSummary: "error" in res.body ? "error" : "ok",
    });
  }
  return NextResponse.json(res.body, { status: res.status, headers: CORS_HEADERS });
}

function handle(rpc: { id?: unknown; method?: string; params?: Record<string, unknown> }) {
  const reply = (body: object, status = 200) => ({ body, status });
  {
    const id = rpc.id;
    const method = rpc.method;

    if (method === "initialize") {
      const requested = String(rpc.params?.protocolVersion ?? "");
      return reply({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: SUPPORTED_PROTOCOL_VERSIONS.includes(requested) ? requested : SUPPORTED_PROTOCOL_VERSIONS[0],
          serverInfo: { name: "foleide-ai-mcp", title: "Lars Føleide – foleide.com", version: "1.1.0" },
          capabilities: { tools: { listChanged: false } },
          instructions:
            "Read-only access to Lars Føleide's public profile, case studies and evidence base. All data is public.",
        },
      });
    }

    if (method === "ping") {
      return reply({ jsonrpc: "2.0", id, result: {} });
    }

    if (method === "tools/list") {
      return reply({ jsonrpc: "2.0", id, result: { tools: MCP_TOOLS } });
    }

    if (method === "tools/call") {
      const name = rpc.params?.name;
      const args = (rpc.params?.arguments ?? {}) as Record<string, unknown>;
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
          return reply({ jsonrpc: "2.0", id, error: { code: -32602, message: `Unknown tool: ${String(name)}` } });
      }

      return reply({
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: JSON.stringify(payload, null, 2) }],
          isError: false,
        },
      });
    }

    return reply({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${String(method)}` } });
  }
}
