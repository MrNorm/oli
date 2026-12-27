// https://vike.dev/Head

import logoUrl from "../assets/logo.svg";

export function Head() {
  // Vike adds the title and description tags from each page's +title and +description
  return (
    <>
      {/* Favicon */}
      <link rel="icon" href={logoUrl} type="image/svg+xml" />
      <link rel="apple-touch-icon" href={logoUrl} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:image" content={logoUrl} />
      
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:image" content={logoUrl} />
      
      {/* Additional Meta */}
      <meta name="theme-color" content="#1c1b1a" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
    </>
  );
}
