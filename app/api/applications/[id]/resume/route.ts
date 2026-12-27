import { guard } from "@/lib/admin";
export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import path from "path";
import { getApplications, readResumeFile } from "@/lib/cms";

const MIME: Record<string, string> = {
  ".pdf": "application/pdf",
  ".doc": "application/msword",
  ".docx":
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".txt": "text/plain",
  ".rtf": "application/rtf",
};

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const denied = guard(req);
  if (denied) return denied;
  const apps = await getApplications();
  const { id } = await params;
  const app = apps.find((a) => a.id === id);
  if (!app) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const data = await readResumeFile(app.resumeFile);
  if (!data) return NextResponse.json({ error: "File missing" }, { status: 404 });

  const ext = path.extname(app.resumeOriginalName).toLowerCase();
  return new NextResponse(new Uint8Array(data), {
    headers: {
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      "Content-Type": MIME[ext] || "application/octet-stream",
      "Content-Disposition": `attachment; filename="${app.resumeOriginalName.replace(/[^a-zA-Z0-9._-]/g, "_")}"`,
    },
  });
}
