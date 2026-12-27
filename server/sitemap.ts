import { apolloClient } from '@/lib/apollo-client';
import type { GetSitemapQuery } from '@/lib/generated/graphql';
import { FINISHED_PROJECTS } from '@/lib/projects';
import { GET_SITEMAP } from '@/lib/queries';
import { SITE_URL } from '@/lib/site';
import { escapeXml } from './xml';

/** Every page worth finding. Throws when the CMS can't be reached, so search engines keep what they have. */
export async function renderSitemap(): Promise<string> {
  const { data } = await apolloClient.query<GetSitemapQuery>({ query: GET_SITEMAP, fetchPolicy: 'no-cache' });

  const pages: { path: string; updatedAt?: string | null }[] = [
    { path: '/' },
    { path: '/career' },
    { path: '/activity' },
    ...FINISHED_PROJECTS.map((slug) => ({ path: `/projects/${slug}` })),
    ...(data?.Megabytes?.docs ?? []).map(({ slug, updatedAt }) => ({ path: `/megabytes/${slug}`, updatedAt })),
  ];

  const urls = pages.map(({ path, updatedAt }) => {
    const lastmod = updatedAt ? `<lastmod>${escapeXml(updatedAt)}</lastmod>` : '';
    return `  <url><loc>${escapeXml(SITE_URL + path)}</loc>${lastmod}</url>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;
}
