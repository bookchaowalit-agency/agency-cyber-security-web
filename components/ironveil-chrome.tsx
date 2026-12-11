import Link from 'next/link';
import { pseoService } from '@/lib/pseo';
import { legalEntityName } from '@/lib/site';

// Header and footer from the approved IRONVEIL design, shared by the home page and the service pages.
// On the home page the section links are in-page anchors; elsewhere they point back to the home page.
// Standalone brand: no links to other sites.
// The footer names the provider only when lib/site.ts `legalEntityName` is set; while it is empty the line is hidden.
// The service is not open yet, so the header CTA points at the scope, not at a request.
export const servicePath = `/services/${pseoService.slug}`;

export function IronveilHeader({ onHome = false }: Readonly<{ onHome?: boolean }>) {
  const base = onHome ? '' : '/';
  return (
    <header className="wrap iv-header">
      <a href={onHome ? '#top' : '/'} className="iv-brand">
        <svg width="30" height="34" viewBox="0 0 30 34" aria-hidden="true"><path d="M15 2L27 6.5V16C27 24 21.5 29.5 15 32C8.5 29.5 3 24 3 16V6.5Z" fill="#0e3b43" stroke="#5fd4d0" strokeWidth="1.6" /><path d="M10 17L14 21L21 12" stroke="#5fd4d0" strokeWidth="2.2" fill="none" strokeLinecap="square" /></svg>
        <span className="mono">IRONVEIL</span>
      </a>
      <nav aria-label="หลัก" className="mono iv-nav">
        <a href={`${base}#method`} lang="en">/method</a>
        <a href={`${base}#report`} lang="en">/report</a>
        <a href={`${base}#boundary`} lang="en">/scope</a>
        <Link href={servicePath} lang="en">/service</Link>
        <a href={`${base}#boundary`} className="btn btn-cyan">ดูขอบเขตงาน</a>
      </nav>
    </header>
  );
}

// `legalName` defaults to the owner's constant; the prop only exists so tests can render the filled-in form.
export function IronveilFooter({ legalName = legalEntityName }: Readonly<{ legalName?: string }> = {}) {
  const provider = legalName.trim();
  return (
    <footer className="wrap iv-footer">
      <span>
        <strong className="mono">IRONVEIL</strong>
        {provider ? ` · ให้บริการโดย ${provider}` : null}
      </span>
      {/* Disclosure and terms links come back once those pages exist. The status line lives in the home page's status block. */}
      <nav aria-label="ท้ายหน้า"><Link href="/privacy">ความเป็นส่วนตัว</Link></nav>
    </footer>
  );
}
