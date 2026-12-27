import { guard } from "@/lib/admin";
export function proxy(request: Request) {
  return guard(request);
}
export const config = {
  matcher: ["/dashboard/jobs/:path*", "/dashboard/posts/:path*", "/dashboard/applicants/:path*"],
};
