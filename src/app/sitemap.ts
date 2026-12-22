import { MetadataRoute } from 'next';
import { getSitemapUrls } from '@/lib/sitemap';

const LEGAL_PATHS = new Set(['/privacy-policy', '/accessibility-statement']);
const HIGH_PRIORITY_PATHS = new Set([
  '/services',
  '/pricing',
  '/services/wcag-compliance-auditing',
  '/services/website-remediation',
  '/services/vpat-acr-authoring',
  '/services/pdf-remediation',
  '/services/accessibility-monitoring',
  '/services/ada-litigation-support',
  '/free-accessibility-scan',
  '/vpat-estimator',
]);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const sitemapUrls = await getSitemapUrls();

  return sitemapUrls.map((item) => {
    const isLegal = LEGAL_PATHS.has(item.path);
    const isHighPriority = HIGH_PRIORITY_PATHS.has(item.path);

    const priority =
      item.type === 'home' ? 1.0 : isLegal ? 0.4 : isHighPriority ? 0.9 : 0.8;
    const changeFrequency =
      item.type === 'home' || item.type === 'post' || item.path === '/blog'
        ? ('weekly' as const)
        : isLegal
          ? ('yearly' as const)
          : ('monthly' as const);

    return {
      url: item.url,
      // Stamping every URL with today's date teaches Google to ignore lastmod, so only
      // posts, which have a real date, carry one.
      ...(item.lastModified ? { lastModified: new Date(item.lastModified) } : {}),
      changeFrequency,
      priority,
    };
  });
}

