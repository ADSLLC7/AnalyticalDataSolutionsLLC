"use client";
import Link from "next/link";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="mk min-h-screen">
      <div className="mk-container mk-section">
        <h1 className="mk-h2">This page couldn’t load.</h1>
        <div className="actions">
          <button className="mk-btn" onClick={reset}>Try again</button>
          <Link href="/">Return home</Link>
        </div>
      </div>
    </main>
  );
}
