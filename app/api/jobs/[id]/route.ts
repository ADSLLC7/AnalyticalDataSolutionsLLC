import { guard, authenticated } from "@/lib/admin";
export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { getJob, saveJob, deleteJob } from "@/lib/cms";

type Params = { params: Promise<{ id: string }> };

export async function GET(req: NextRequest, { params }: Params) {
  const job = await getJob((await params).id);
  if (!job || (job.status !== "open" && !authenticated(req.headers))) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(job);
}

export async function PATCH(req: NextRequest, { params }: Params) {
  const denied = guard(req);
  if (denied) return denied;
  const job = await getJob((await params).id);
  if (!job) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const patch = await req.json();
  const updated = { ...job, ...patch, id: job.id };
  await saveJob(updated);
  return NextResponse.json(updated);
}

export async function DELETE(req: NextRequest, { params }: Params) {
  const denied = guard(req);
  if (denied) return denied;
  await deleteJob((await params).id);
  return NextResponse.json({ ok: true });
}
