import Link from "next/link";

export default function CmsShell({ title, children }: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <main className="max-w-5xl mx-auto px-4 py-6">
      <nav aria-label="Administration" className="flex flex-wrap gap-6 mb-8 underline">
        <Link href="/">ADS</Link>
        <Link href="/dashboard/jobs">Jobs</Link>
        <Link href="/dashboard/applicants">Applicants</Link>
        <Link href="/dashboard/posts">Posts</Link>
      </nav>
      <h1 className="text-xl font-bold mb-4">{title}</h1>
      {children}
    </main>
  );
}
