import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { authenticated } from "@/lib/admin";

export const metadata = { robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!authenticated(await headers())) notFound();
  return children;
}
