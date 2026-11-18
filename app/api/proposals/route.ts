import { NextResponse } from "next/server";
import { api } from "@/convex/_generated/api";
import { getConvexClient } from "@/lib/convex-server";

// Static, CDN-cached list used by search and the sidebar. Replaces a per-visitor Convex websocket query.
// Each refresh scans the whole proposals table, and the list only changes with the daily ingestion.
export const dynamic = "force-static";
export const revalidate = 86400;

export async function GET() {
  const proposals = await getConvexClient().query(api.proposals.listAllProposals, {});
  return NextResponse.json({ data: proposals });
}
