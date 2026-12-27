import type { Metadata } from 'next';
import Link from 'next/link';
import SiteNav from '@/components/site/SiteNav';
import SiteFooter from '@/components/site/SiteFooter';
import { getPosts } from '@/lib/cms';
import { Signal } from "@/components/site/Illustrations";

export const metadata: Metadata = {
  title: 'Blog | Analytical Data Solutions',
  description:
    'Practical writing on AI, data engineering, cloud infrastructure, and the tech hiring market from the ADS team.',
};

export const dynamic = 'force-dynamic';

export default async function BlogPage() {
  const posts = await getPosts();
  const featured = posts[0];
  const rest = posts.filter((p) => p.slug !== featured?.slug);

  return (
    <div className="mk">
      <SiteNav />

      <main id="main" className="journal">
        <header className="mk-container masthead">
          <h1 className="display">ADS <em>Blog</em></h1>
          <p>Notes on engineering, infrastructure and the people behind the work.</p>
        </header>
        {featured ? (
          <section className="sea">
            <Link prefetch={false} className="mk-container spread feature" href={`/blog/${featured.slug}`}>
              <div>
                <p className="overline">{featured.tag} / {featured.readMinutes} min read</p>
                <h2>{featured.title}</h2>
                <p>{featured.excerpt}</p>
                <span className="text-action">Read the article ↗</span>
              </div>
              <Signal />
            </Link>
          </section>
        ) : <p className="mk-container py-12">There are no articles to show yet.</p>}
        {rest.length > 0 && <section className="paper">
          <div className="mk-container mk-section">
            <h2>More from ADS</h2>
            {rest.map((post,i) => (
              <Link prefetch={false} key={post.slug} className="article-link" href={`/blog/${post.slug}`}>
                <Signal variant={i+1} />
                <div>
                  <p className="overline">{post.tag} / {post.readMinutes} min read</p>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                </div>
                <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('en-US', {month: 'short', day:'numeric', year:'numeric',timeZone:'UTC'})}</time>
              </Link>
            ))}
          </div>
        </section>}
      </main>
      <SiteFooter />
    </div>
  );
}
