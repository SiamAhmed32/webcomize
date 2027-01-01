import { NextResponse, type NextRequest } from "next/server";
import { dhakaDate, slotLabel } from "@/lib/enquiry";
import { toCsv } from "@/server/csv";
import { exportEnquiries } from "@/server/enquiries";
import { isOwner, ownerConfig } from "@/server/session";
import { readFilter } from "../read";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  if (!ownerConfig()) return new NextResponse("Not found", { status: 404 });
  if (!(await isOwner())) return new NextResponse("Please sign in at /admin first.", { status: 401 });
  const { status, search } = readFilter(Object.fromEntries(request.nextUrl.searchParams));
  const items = await exportEnquiries({ status, search });
  const csv = toCsv([
    ["Number", "Received (UTC)", "Name", "Email", "It is mostly", "A bad day", "Asked to talk", "Status", "Notes"],
    ...items.map((item) => [
      String(item.id), item.createdAt.toISOString(), item.name, item.email, item.pains.join(", "), item.message, slotLabel(item.day, item.time), item.status, item.notes.join("\n\n"),
    ]),
  ]);
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="webcomize-enquiries-${dhakaDate(Date.now())}.csv"`,
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
