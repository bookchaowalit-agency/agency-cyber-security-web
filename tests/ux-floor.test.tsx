import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Home from '@/app/page';
import ServicePage from '@/app/services/[slug]/page';
import { IronveilFooter } from '@/components/ironveil-chrome';
import { LangText } from '@/components/lang-text';
import { pseoService } from '@/lib/pseo';
import { type AgencyStatus, readinessCopy } from '@/lib/readiness';
import { legalEntityName, site } from '@/lib/site';
import { socialImage } from '@/lib/site-config';

// 2026-11-30 IRONVEIL rebrand: standalone brand, no cross-site links, design nav, honest readiness copy.
describe('UX floor', () => {
  it('is a standalone brand: no links to other sites or the old group on any page', async () => {
    const home = renderToString(<Home />);
    const service = renderToString(await ServicePage({ params: Promise.resolve({ slug: pseoService.slug }) }));
    for (const html of [home, service]) {
      expect(html).not.toMatch(/href="(https?:|mailto:)/);
      expect(html).not.toMatch(/solo empire|bookchaowalit|agency hub/i);
      const footer = html.slice(html.lastIndexOf('<footer'));
      expect(footer).toContain('IRONVEIL');
      expect(footer).not.toMatch(/\[(LEGAL ENTITY|CONTACT EMAIL)\]/);
      expect(footer).not.toContain('ให้บริการโดย');
    }
  });

  it('shows the provider line only once the owner has set the legal name, and never a placeholder', () => {
    // The shipped constant is empty, so the footer has no provider line until the owner fills it in.
    expect(legalEntityName).toBe('');
    const empty = renderToString(<IronveilFooter />);
    expect(empty).not.toContain('ให้บริการโดย');
    // Rendering with a name (a test fixture, not a real company) proves the line appears when it is set.
    const filled = renderToString(<IronveilFooter legalName="Test Provider Co." />);
    expect(filled).toContain('ให้บริการโดย Test Provider Co.');
    expect(filled).not.toMatch(/\[(LEGAL ENTITY|CONTACT EMAIL)\]/);
  });

  it('uses the design nav labels on every page and points service pages back to the home sections', async () => {
    const home = renderToString(<Home />);
    const service = renderToString(await ServicePage({ params: Promise.resolve({ slug: pseoService.slug }) }));
    // Looked up in the header only: the home page's buttons repeat some of these words.
    const header = home.match(/<header[\s\S]*?<\/header>/)?.[0] ?? '';
    for (const label of ['ขั้นตอน', 'ตัวอย่างรายงาน', 'ขอบเขต', 'บริการ']) expect(header).toContain(`>${label}</`);
    expect(home).toContain('href="#method"');
    expect(service).toContain('href="/#method"');
    expect(service).toContain('href="/#boundary"');
  });

  it('keeps the readiness state honest on the service page', async () => {
    const service = renderToString(await ServicePage({ params: Promise.resolve({ slug: pseoService.slug }) }));
    expect(service).toContain(readinessCopy(site.status as AgencyStatus).label);
    expect(service).not.toContain('portfolio');
  });

  it('shares the Open Graph image on service pages too', async () => {
    const { generateMetadata } = await import('@/app/services/[slug]/page');
    const meta = await generateMetadata({ params: Promise.resolve({ slug: pseoService.slug }) });
    // Whatever base URL this build uses (NEXT_PUBLIC_SITE_URL or the production fallback), the service page shares it.
    expect(JSON.stringify(meta.openGraph)).toContain(JSON.stringify(socialImage.url));
    expect(meta.twitter).toMatchObject({ card: 'summary_large_image' });
  });

  it('marks English runs in Thai copy with lang="en"', () => {
    expect(renderToString(<LangText text="ลดความเสี่ยงของ cyber-physical systems ด้วยหลักฐาน" />)).toContain('<span lang="en">cyber-physical systems</span>');
    expect(renderToString(<LangText text="ภาษาไทยล้วน" />)).toBe('ภาษาไทยล้วน');
  });

  it('draws the focus ring at 3:1 or more on the page background', () => {
    // Light :root tokens in cascade order: design-floor defaults, the site theme (if any), then globals.css.
    const tokens = new Map<string, string>();
    for (const file of ['design-floor/tokens.css', 'app-theme.css', 'globals.css']) {
      const path = join(process.cwd(), 'app', file);
      if (!existsSync(path)) continue;
      const root = readFileSync(path, 'utf8').match(/:root\s*\{([^}]*)\}/)?.[1] ?? '';
      for (const [, name, value] of root.matchAll(/--([a-z0-9-]+):\s*([^;]+);/g)) tokens.set(name, value.trim());
    }
    const resolve = (name: string, depth = 0): string | undefined => {
      const value = tokens.get(name);
      const ref = value?.match(/^var\(--([a-z0-9-]+)\)$/);
      return ref && depth < 8 ? resolve(ref[1], depth + 1) : value;
    };
    const fallback = readFileSync(join(process.cwd(), 'app', 'ux-floor.css'), 'utf8').match(/:focus-visible, a:focus-visible \{[^}]*var\(--focus, var\(--([a-z-]+)\)\)/)![1];
    const ring = resolve('focus') ?? resolve(fallback)!;
    const bg = resolve('bg')!;
    expect(ring).toMatch(/^#[0-9a-f]{6}$/i);
    expect(bg).toMatch(/^#[0-9a-f]{6}$/i);
    const luminance = (hex: string) => {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const [hi, lo] = [luminance(ring), luminance(bg)].sort((x, y) => y - x);
    expect((hi + 0.05) / (lo + 0.05)).toBeGreaterThanOrEqual(3);
  });
});
