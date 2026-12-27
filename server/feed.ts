import { apolloClient } from '@/lib/apollo-client';
import type { GetFeedQuery } from '@/lib/generated/graphql';
import { cloudflareLoader } from '@/lib/image-loader';
import { GET_FEED } from '@/lib/queries';
import { SITE_URL } from '@/lib/site';
import { escapeXml } from './xml';

const FEED_LENGTH = 30;

interface FeedItem {
  /** Bytes have no title */
  title?: string;
  path: string;
  date: string;
  /** HTML */
  description: string;
}

type Media = { url?: string | null; alt: string } | null | undefined;

const paragraph = (text: string | null | undefined) => (text ? `<p>${escapeXml(text)}</p>` : '');

const picture = (media: Media) => {
  if (!media?.url) return '';
  const src = new URL(cloudflareLoader({ src: media.url, width: 1280, quality: 85 }), SITE_URL).href;
  return `<p><img src="${escapeXml(src)}" alt="${escapeXml(media.alt)}"></p>`;
};

/** The newest posts of every type as RSS. Throws when the CMS can't be reached, so readers keep what they have. */
export async function renderFeed(): Promise<string> {
  const { data } = await apolloClient.query<GetFeedQuery>({
    query: GET_FEED,
    variables: { limit: FEED_LENGTH },
    fetchPolicy: 'no-cache',
  });

  const posts: FeedItem[] = [
    ...(data?.Megabytes?.docs ?? []).map(({ slug, title, date, excerpt }) => ({
      title,
      path: `/megabytes/${slug}`,
      date,
      description: paragraph(excerpt),
    })),
    ...(data?.Bytes?.docs ?? []).map(({ id, date, content, attachedMedia }) => ({
      path: `/activity#byte-${id}`,
      date,
      description: paragraph(content) + picture(attachedMedia),
    })),
    ...(data?.DailyPhotos?.docs ?? []).map(({ id, title, date, caption, photo }) => ({
      title,
      path: `/activity#photo-${id}`,
      date,
      description: picture(photo) + paragraph(caption),
    })),
  ];

  const items = posts
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, FEED_LENGTH)
    .map(({ title, path, date, description }) => {
      const url = escapeXml(SITE_URL + path);
      return `    <item>
${title ? `      <title>${escapeXml(title)}</title>\n` : ''}      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${new Date(date).toUTCString()}</pubDate>
      <description>${escapeXml(description)}</description>
    </item>`;
    });

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Oliver Northam</title>
    <link>${SITE_URL}/</link>
    <description>Articles, quick thoughts and photos from Oliver Northam.</description>
    <language>en-gb</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
${items.join('\n')}
  </channel>
</rss>
`;
}
