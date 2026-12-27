/** The live address. Link previews, the feed and the sitemap all need complete addresses. */
export const SITE_URL = 'https://oli.me';

export const SHARE_IMAGE_WIDTH = 1200;
export const SHARE_IMAGE_HEIGHT = 630;

/** The link preview image for a page, such as /share/career.png for /career. Drawn in server/share-image.ts. */
export const shareImageUrl = (pathname: string) =>
  `${SITE_URL}/share${pathname === '/' ? '/home' : pathname}.png`;
