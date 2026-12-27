import { guard } from "@/lib/admin";
export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { getPostBySlug, savePost, deletePost } from "@/lib/cms";

type Params = { params: Promise<{ slug: string }> };

export async function GET(req: NextRequest, { params }: Params) {
  const post = await getPostBySlug((await params).slug);
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(post);
}

export async function PATCH(req: NextRequest, { params }: Params) {
  const denied = guard(req);
  if (denied) return denied;
  const post = await getPostBySlug((await params).slug);
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const patch = await req.json();
  if (typeof patch.body === "string") {
    patch.body = patch.body.split(/\n\s*\n/).map((p: string) => p.trim()).filter(Boolean);
  }
  const updated = { ...post, ...patch, slug: post.slug };
  await savePost(updated);
  return NextResponse.json(updated);
}

export async function DELETE(req: NextRequest, { params }: Params) {
  const denied = guard(req);
  if (denied) return denied;
  await deletePost((await params).slug);
  return NextResponse.json({ ok: true });
}
