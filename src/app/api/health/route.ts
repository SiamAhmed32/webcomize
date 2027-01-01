import { db } from "@/server/db";
import { enquiries } from "@/server/schema";

export const dynamic = "force-dynamic";

/** Reads a real table, so a database without its migrations also counts as unwell. */
export async function GET() {
  const headers = { "Cache-Control": "no-store" };
  try {
    await db().select({ id: enquiries.id }).from(enquiries).limit(1);
    return Response.json({ ok: true }, { headers });
  } catch (error) {
    console.error("Health check failed.", error);
    return Response.json({ ok: false }, { status: 503, headers });
  }
}
