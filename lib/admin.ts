import { NextResponse } from "next/server";

export function authenticated(headers: Headers | Pick<Headers, "get">) {
  const user = process.env.ADMIN_USER;
  const pass = process.env.ADMIN_PASS;
  if (!user?.trim() || !pass?.trim() || user.includes(":")) return false;
  const header = headers.get("authorization");
  if (!header?.startsWith("Basic ")) return false;
  try {
    return atob(header.slice(6)) === user + ":" + pass;
  } catch {
    return false;
  }
}

export function guard(request: Request) {
  if (!authenticated(request.headers)) {
    return new NextResponse("Authentication required", {
      status: 401,
      headers: { "WWW-Authenticate": 'Basic realm="ADS Admin"', "Cache-Control": "no-store" },
    });
  }
  if (!["GET", "HEAD"].includes(request.method) &&
      request.headers.get("origin") !== `${new URL(request.url).protocol}//${request.headers.get("host")}`) {
    return new NextResponse("Same-origin request required", { status: 403 });
  }
}
