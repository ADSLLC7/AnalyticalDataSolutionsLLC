import { NextRequest, NextResponse } from "next/server";
import { saveMessage, type ContactMessage } from "@/lib/cms";

export async function POST(req: NextRequest) {
  if (process.env.ADS_FIXTURES === "1" && process.env.VERCEL === "1") {
    return NextResponse.json({ error: "Submissions are disabled on staging." }, { status: 503 });
  }
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const company = String(body.company || "").trim();
  const message = String(body.message || "").trim();

  if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !message) {
    return NextResponse.json(
      { error: "Name, email, and a message are required." },
      { status: 400 }
    );
  }

  const msg: ContactMessage = {
    id: `msg-${Date.now().toString(36)}`,
    name,
    email,
    company: company || undefined,
    message,
    submittedAt: new Date().toISOString(),
  };
  await saveMessage(msg);
  return NextResponse.json({ ok: true }, { status: 201 });
}
