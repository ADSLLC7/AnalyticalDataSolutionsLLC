import { Intersections } from "@/components/site/Illustrations";
import Head from "next/head";
import Link from "next/link";
import SiteNav from "@/components/site/SiteNav";
import SiteFooter from "@/components/site/SiteFooter";

// This overview uses native navigation. Keep application forms on the App Router.
export const config = { runtime: "nodejs", unstable_runtimeJS: false };

const metadata = {
  title: "About us | Analytical Data Solutions",
  description: "Meet the Plano IT consulting and staffing company behind ADS and explore how to scope a project or a technical hire.",
};

export default function About() {
  return (
    <div className="mk">
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
      </Head>
      <SiteNav current="/about" />
      <main id="main">
        <section className="sea">
          <div className="mk-container mk-section spread">
            <div>
              <p className="overline">About ADS / Plano, Texas</p>
              <h1 className="display">The systems you run. <em>The people who run them.</em></h1>
              <p className="copy">Analytical Data Solutions LLC is a Texas IT consulting and technical staffing company. We help teams build software, connect business systems and hire the specialists those systems need.</p>
            </div>
            <Intersections />
          </div>
        </section>
        <section className="mk-container mk-section spread">
          <div>
            <p className="overline">Our perspective</p>
            <h2 className="display">Start with the <em>handoff.</em></h2>
          </div>
          <div className="copy">
            <p>Think about the morning after a cloud migration. A scheduled job fails. Who can trace it, decide whether to roll back and explain the impact to the business?</p>
            <p>That question connects our two practices. A consulting brief can cover monitoring, recovery steps and documentation. A staffing brief can define the experience an engineer needs to take over those responsibilities.</p>
            <Link prefetch={false} href="/services#cloud" className="mk-link">Explore cloud infrastructure →</Link>
          </div>
        </section>
        <section className="paper">
          <div className="mk-container mk-section">
            <p className="overline">Preparing for a conversation</p>
            <h2>What to bring to the table</h2>
            <div className="brief">
              <div>
                <h3>For a project</h3>
                <p>Describe one task that takes too long or breaks too often. Include the systems involved and what a successful run looks like.</p>
                <p className="example"><small>Example brief</small>“Our order totals differ between the storefront and the warehouse. We need to catch the difference before dispatch.”</p>
                <Link prefetch={false} className="text-action" href="/services#integration">See integration services →</Link>
              </div>
              <div>
                <h3>For a hire</h3>
                <p>Outline the first assignment, the skills someone needs on day one and how they’ll collaborate with the rest of the team.</p>
                <p className="example"><small>Example brief</small>“Our next engineer will own deployments for a .NET application and help the team automate release checks.”</p>
                <Link prefetch={false} className="text-action" href="/services#staffing">See staffing options →</Link>
              </div>
            </div>
          </div>
        </section>
        <section className="mk-container closing">
          <h2 className="display">Tell us what <em>needs to change.</em></h2>
          <Link prefetch={false} className="mk-btn" href="/contact">Talk to ADS ↗</Link>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
