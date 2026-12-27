import { apply, serve } from '@photonjs/hono';
import { Hono } from 'hono';
import { renderFeed } from './feed';
import { shareImage } from './share-image';
import { renderSitemap } from './sitemap';

const app = new Hono();

app.get('/share/*', shareImage);

app.get('/rss.xml', async (c) =>
  c.body(await renderFeed(), 200, {
    'Content-Type': 'application/rss+xml; charset=utf-8',
    'Cache-Control': 'public, max-age=900',
  })
);

app.get('/sitemap.xml', async (c) =>
  c.body(await renderSitemap(), 200, {
    'Content-Type': 'application/xml; charset=utf-8',
    'Cache-Control': 'public, max-age=900',
  })
);

// Adds the pages themselves
apply(app);

export default serve(app);
