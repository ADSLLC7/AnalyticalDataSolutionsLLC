import Head from "next/head";
import Link from 'next/link';
import SiteNav from '@/components/site/SiteNav';
import SiteFooter from '@/components/site/SiteFooter';
import { getOpenJobs } from '@/lib/cms';

// This overview uses native navigation. Keep application forms on the App Router.
export const config = { runtime: "nodejs", unstable_runtimeJS: false };

const metadata = {
  title: 'Careers | Analytical Data Solutions',
  description:
    'Open roles at Analytical Data Solutions: cloud engineering, data engineering, DevOps, integration, and technical recruiting.',
};


export async function getServerSideProps() {
  return { props: { jobs: await getOpenJobs() } };
}

export default function CareersPage({jobs}: Awaited<ReturnType<typeof getServerSideProps>>["props"]) {

  return (
    <div className="mk">
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
      </Head>
      <SiteNav current="/careers" />

      <main id="main">
        <section style={{ paddingBlock: 'clamp(2.5rem, 5vw, 4rem)' }}>
          <div className="mk-container mk-split" style={{ alignItems: 'center' }}>
            <div>
              <h1 className="mk-h1 hero-line" style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.5rem)' }}>
                Careers
              </h1>
              <p className="mk-lead hero-line" style={{ marginTop: '1.25rem' }}>
                Explore open positions by location and specialty. Select a role to review the requirements and apply.
              </p>
            </div>
            <p className="count">{String(jobs.length).padStart(2, '0')} <span>open {jobs.length === 1 ? 'role' : 'roles'}</span></p>
          </div>
        </section>

        <section className="openings mk-section">
          <div className="mk-container">
            {jobs.length === 0 ? (
              <div
                style={{
                  border: '1px dashed var(--mk-border)',
                  borderRadius: '10px',
                  padding: 'clamp(2.5rem, 5vw, 4rem)',
                  textAlign: 'center',
                }}
              >
                <h2 className="mk-h3" style={{ marginBottom: '0.7rem' }}>No open roles right now</h2>
                <p className="mk-body" style={{ margin: '0 auto' }}>
                  Check back for openings or <Link prefetch={false} href="/contact" className="mk-link">contact the team</Link>.
                </p>
              </div>
            ) : (
              <div style={{ borderTop: '1px solid var(--mk-border)' }}>
                {jobs.map((job) => (
                  <div key={job.id}>
                    <Link prefetch={false}
                      href={`/careers/${job.id}`}
                      style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
                    >
                      <div
                        className="mk-row"
                        style={{ alignItems: 'center', gridTemplateColumns: '1fr auto' }}
                      >
                        <div>
                          <h2 className="mk-h3" style={{ marginBottom: '0.35rem' }}>{job.title}</h2>
                          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--mk-ink-muted)', fontWeight: 500 }}>
                            {job.practice} · {job.location} · {job.type}
                          </p>
                          <p className="mk-body" style={{ margin: '0.6rem 0 0', fontSize: '0.9rem' }}>
                            {job.summary}
                          </p>
                        </div>
                        <span className="mk-link" style={{ whiteSpace: 'nowrap' }}>
                          View role
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                            <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
