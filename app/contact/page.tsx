import type { Metadata } from 'next';
import SiteNav from '@/components/site/SiteNav';
import SiteFooter from '@/components/site/SiteFooter';
import ContactForm from '@/components/site/ContactForm';

export const metadata: Metadata = {
  title: 'Contact us | Analytical Data Solutions',
  description:
    'Talk to Analytical Data Solutions about cloud, data, DevOps, integration, or technical staffing.',
};

export default function ContactPage() {
  return (
    <div className="mk">
      <SiteNav />

      <main id="main">
        <section style={{ paddingBlock: 'clamp(2.5rem, 5vw, 4rem)' }}>
          <div className="mk-container mk-split-narrow" style={{ alignItems: 'start' }}>
            <div>
              <h1 className="mk-h1 hero-line" style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.5rem)' }}>
                Contact us
              </h1>
              <p className="mk-lead hero-line" style={{ marginTop: '1.25rem' }}>
                What needs to change? Describe the system, the role or the deadline you have in mind.
              </p>
              <p className="mk-body my-8">Please leave out confidential project details and personal documents.</p>
            </div>

            <div
              className="hero-line"
              style={{
                border: '1px solid var(--mk-border)',
                borderRadius: '12px',
                padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                background: 'var(--mk-surface)',
              }}
            >
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
