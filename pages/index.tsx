import Orbit from "@/components/site/Orbit";
import { Layers } from "@/components/site/Illustrations";
import Head from "next/head";
import Link from "next/link";
import SiteNav from "@/components/site/SiteNav";
import SiteFooter from "@/components/site/SiteFooter";
import { getPosts } from "@/lib/cms";

// This overview uses native navigation. Keep application forms on the App Router.
export const config = { runtime: "nodejs", unstable_runtimeJS: false };

const metadata = {
  title: "IT Consulting & Technical Staffing | Analytical Data Solutions",
  description: "Plano, Texas IT consultants helping teams build data pipelines, modernize cloud infrastructure and hire technical specialists.",
};

const engagements = [
  ["data", "Connect your data", "Replace manual exports with pipelines that feed your reports."],
  ["cloud", "Move to the cloud", "Plan a migration around the systems your business relies on."],
  ["staffing", "Find a specialist", "Define the skills and experience you need for a technical role."],
];

export async function getServerSideProps() {
  const [article] = await getPosts();
  return { props: { article: article ? { title: article.title, slug: article.slug, excerpt: article.excerpt } : null } };
}

export default function Home({article}: Awaited<ReturnType<typeof getServerSideProps>>["props"]) {
  return (
    <div className="mk">
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
      </Head>
      <SiteNav current="/" />
      <main id="main">
        <section className="space">
          <div className="mk-container">
            <p className="overline">Analytical Data Solutions　 /　 Plano, TX</p>
            <h1>IT consulting and staffing</h1>
            <Orbit />
            <p className="mk-lead">Connect your data, move applications to the cloud and hire the engineers to run them.</p>
            <div className="actions">
              <Link prefetch={false} className="mk-btn" href="/contact">Discuss a project ↗</Link>
              <Link prefetch={false} className="mk-link" href="/services">Explore services →</Link>
            </div>
          </div>
        </section>
        <section className="paper">
          <div className="mk-container mk-section">
            <h2>Where do you need help?</h2>
            {engagements.map(([id, title, description], i) => (
              <Link prefetch={false} className="entry" key={id} href={`/services#${id}`}>
                <small>0{i+1}</small><strong>{title}</strong><span>{description}</span><b aria-hidden>↗</b>
              </Link>
            ))}
            <Link prefetch={false} className="text-action" href="/services">Browse all eight practices →</Link>
          </div>
        </section>
        <section className="mk-container mk-section spread">
          <div>
            <p className="overline">Project walkthrough / Data engineering</p>
            <h2 className="display">One report. <em>Three decisions.</em></h2>
            <p className="copy">A finance team combines exports from two systems every Monday. Before replacing that spreadsheet, here’s what to settle.</p>
            <ol className="steps">
              <li><strong>Source</strong>Which system owns each field, and when is it updated?</li>
              <li><strong>Checks</strong>Which totals should reconcile before the report goes out?</li>
              <li><strong>Ownership</strong>Who gets the alert if a file is late or a check fails?</li>
            </ol>
            <Link prefetch={false} href="/services#data" className="mk-link">Explore data engineering →</Link>
          </div>
          <div><Layers /><p className="figure-label">01　Source systems　 /　02　Validation　 /　03　Report</p></div>
        </section>
        <section className="sea">
          <div className="mk-container mk-section spread">
            <div>
              <p className="overline">Working with ADS</p>
              <h2 className="display">A project brief or <em>a role brief?</em></h2>
            </div>
            <div>
              <p className="copy">If you need a system delivered, start with what users should be able to do. If you need another engineer, tell us which decisions they’ll own and who they’ll work with.</p>
              <Link prefetch={false} href="/about" className="text-action">How we scope the work →</Link>
            </div>
          </div>
        </section>
        <section className="mk-container mk-section spread">
          <div>
          <p className="overline">Careers</p>
          <h2 className="mk-h2"><Link prefetch={false} href="/careers">Find your next role →</Link></h2>
          <p className="copy">Review open positions by specialty and location, then apply directly to the role.</p>
          </div>
          {article && <div><p className="overline">From the blog</p>
            <Link prefetch={false} className="mk-h3" href={`/blog/${article.slug}`}>{article.title} ↗</Link><p className="copy">{article.excerpt}</p></div>}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
