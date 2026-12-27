'use client';


import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '@/components/site/Logo';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/careers', label: 'Careers' },
  { href: '/contact', label: 'Contact' },
];

export default function SiteNav({ current }: { current?: string }) {
  const location = usePathname();
  const pathname = current ?? location ?? "/";

  const isCurrent = (href: string) =>
    pathname === href || pathname.startsWith(href + '/');

  return (
    <header className="mk-nav">
      <a href="#main" className="skip">Skip to content</a>
      <div className="mk-progress" aria-hidden />
      <div className="mk-container mk-nav-inner">
        <Link prefetch={false} href="/" style={{ textDecoration: 'none' }} aria-label="Analytical Data Solutions home">
          <Logo size={40} onDark />
        </Link>

        <nav className="mk-nav-links" aria-label="Main">
          {LINKS.map((l) => (
            <Link prefetch={false}
              key={l.href}
              href={l.href}
              className="mk-nav-link"
              aria-current={isCurrent(l.href) ? 'page' : undefined}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <details className="mobile-menu">
          <summary className="mk-nav-burger" aria-label="Navigation menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path stroke="currentColor" strokeWidth="1.75" d="M2 8H22 M2 16H22" />
            </svg>
          </summary>
          <nav className="mk-nav-mobile" aria-label="Mobile">
            {LINKS.map(({href,label}) => (
              <Link prefetch={false} key={href} href={href}
                onClick={event => event.currentTarget.closest("details")?.removeAttribute("open")}
                aria-current={isCurrent(href) ? "page" : undefined}>{label}</Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
