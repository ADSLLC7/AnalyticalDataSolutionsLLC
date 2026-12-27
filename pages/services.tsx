import { Layers } from "@/components/site/Illustrations";
import Head from "next/head";
import Link from 'next/link';
import SiteNav from '@/components/site/SiteNav';
import SiteFooter from '@/components/site/SiteFooter';

// This overview uses native navigation. Keep application forms on the App Router.
export const config = { runtime: "nodejs", unstable_runtimeJS: false };

const metadata = {
  title: 'Services | Analytical Data Solutions',
  description:
    'Cloud infrastructure, data engineering, DevOps and platform engineering, system integration, and technical staffing for mid-market companies.',
};

const PRACTICES = [
  {
    id: 'platforms',
    name: 'Enterprise Platforms',
    items: [
      'Salesforce implementation, customization, and admin',
      'Workday HCM and Financials configuration and support',
      'Platform integration with ERPs, data warehouses, and custom apps',
      'ServiceNow and SAP consulting through our staffing practice',
    ],
  },
  {
    id: 'cloud',
    name: 'Cloud Infrastructure',
    items: [
      'Cloud architecture and landing-zone design',
      'On-prem and colo migration planning and execution',
      'Cost review and rightsizing (FinOps)',
      'Reliability engineering: monitoring, alerting, incident readiness',
    ],
  },
  {
    id: 'data',
    name: 'Data Engineering',
    items: [
      'Warehouse design on Snowflake, BigQuery, Redshift, or Databricks',
      'ELT pipelines with dbt, Airflow, or Dagster',
      'Data quality, testing, and documentation',
      'RAG and AI-readiness: corpus pipelines, embeddings, evaluation',
    ],
  },
  {
    id: 'devops',
    name: 'DevOps & Platform Engineering',
    items: [
      'CI/CD in GitHub Actions, GitLab, or Azure DevOps',
      'Kubernetes design and operations (EKS, AKS, GKE)',
      'Infrastructure as code with Terraform',
      'Secrets management, environment parity, progressive delivery',
    ],
  },
  {
    id: 'integration',
    name: 'System Integration',
    items: [
      'Integration architecture and API strategy',
      'Legacy interface modernization',
      'Event-driven design and messaging',
      'iPaaS evaluation and implementation',
    ],
  },
  {
    id: 'ai-ml',
    name: 'AI & Machine Learning',
    items: [
      'RAG systems: corpus pipelines, embeddings, retrieval evaluation',
      'LLM integration with OpenAI, Claude, and open-weight models',
      'Agent workflows with permissions, audit logs, and human approval gates',
      'Model cost engineering: caching, batching, routing',
    ],
  },
  {
    id: 'appdev',
    name: 'Application Development',
    items: [
      'Web applications in TypeScript, React, and Next.js',
      'Back-end services in Python, .NET, and Node.js',
      'Internal tools, admin panels, and workflow automation',
      'Legacy application modernization and replatforming',
    ],
  },
  {
    id: 'staffing',
    name: 'Technical Staffing',
    items: [
      'Contract and contract-to-hire placement',
      'Direct-hire recruiting for technical roles',
      'Team augmentation on active ADS engagements',
      'Technical screening as a service',
    ],
  },
];

const groups = [
  {title: "Connect the business", caption: "Move information between systems and turn it into reports people can check.", ids: ["data", "integration", "platforms"]},
  {title: "Build and operate", caption: "Plan the infrastructure, application and release process together.", ids: ["cloud", "appdev", "devops"]},
  {title: "Add specialist skills", caption: "Evaluate an AI use case or find the right technical hire.", ids: ["ai-ml", "staffing"]},
];

export default function ServicesPage() {
  return (
    <div className="mk">
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
      </Head>
      <SiteNav current="/services" />

      <main id="main">
        <section className="mk-container spread service-intro">
          <div>
            <p className="overline">Services / Eight practices</p>
            <h1 className="display">What are you <em>working on?</em></h1>
            <nav className="jump" aria-label="Service groups">
              {groups.map((g,i) => <a key={g.title} href={`#group-${i}`}>0{i+1}　{g.title} ↓</a>)}
            </nav>
          </div>
          <Layers />
        </section>
        {groups.map((group,i) => (
          <section key={group.title} id={`group-${i}`} className={["paper","sea","paper"][i]}>
            <div className="mk-container practice-group">
              <div>
                <p className="overline">0{i+1} / Services</p>
                <h2>{group.title}</h2>
                <p>{group.caption}</p>
              </div>
              <div>
                {group.ids.map(id => {
                  const practice = PRACTICES.find(p => p.id===id)!;
                  return (
                    <article className="practice" key={id} id={id}>
                      <h3>{practice.name}</h3>
                      <ul>{practice.items.map(item => <li key={item}>{item}</li>)}</ul>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        ))}
        <section className="mk-container closing">
          <h2 className="display">Where should <em>we start?</em></h2>
          <Link prefetch={false} href="/contact" className="mk-btn">Describe your project ↗</Link>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
