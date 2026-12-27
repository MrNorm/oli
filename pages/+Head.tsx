// https://vike.dev/Head

import { usePageContext } from "vike-react/usePageContext";
import { SHARE_IMAGE_HEIGHT, SHARE_IMAGE_WIDTH, SITE_URL, shareImageUrl } from "../lib/site";
import logoUrl from "../assets/logo.svg";
import iconUrl from "../assets/icon.svg";

export function Head() {
  const { is404, abortStatusCode, errorWhileRendering, urlPathname } = usePageContext();
  const isError = is404 || abortStatusCode || errorWhileRendering;

  // Vike adds the title and description tags from each page's +title and +description
  return (
    <>
      {/* Favicon */}
      <link rel="icon" href={iconUrl} type="image/svg+xml" />
      <link rel="apple-touch-icon" href={logoUrl} />
      <link rel="alternate" type="application/rss+xml" title="Oliver Northam" href="/rss.xml" />

      {/* Error pages have nothing to share */}
      {!isError && <ShareTags pathname={urlPathname.replace(/(.)\/$/, "$1")} />}

      {/* Additional Meta */}
      <meta name="theme-color" content="#0f0e0e" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
    </>
  );
}

/** What apps show when someone shares the page, and its one true address for search engines. */
function ShareTags({ pathname }: { pathname: string }) {
  const url = SITE_URL + pathname;
  const imageUrl = shareImageUrl(pathname);

  return (
    <>
      <link rel="canonical" href={url} />
      <meta property="og:type" content={pathname.startsWith("/megabytes/") ? "article" : "website"} />
      <meta property="og:site_name" content="Oliver Northam" />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:width" content={String(SHARE_IMAGE_WIDTH)} />
      <meta property="og:image:height" content={String(SHARE_IMAGE_HEIGHT)} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={imageUrl} />
    </>
  );
}
