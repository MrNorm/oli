import { Resvg, initWasm } from '@resvg/resvg-wasm';
import resvgWasm from '@resvg/resvg-wasm/index_bg.wasm';
import type { Context } from 'hono';
import leagueGothic from '@/assets/fonts/LeagueGothic-Regular.ttf?inline';
import { LOGO_BARS } from '@/components/LogoMark';
import { apolloClient } from '@/lib/apollo-client';
import type { GetMegabyteQuery, GetProjectQuery } from '@/lib/generated/graphql';
import { isFinishedProject } from '@/lib/projects';
import { GET_MEGABYTE, GET_PROJECT } from '@/lib/queries';
import { SHARE_IMAGE_HEIGHT as HEIGHT, SHARE_IMAGE_WIDTH as WIDTH } from '@/lib/site';
import { escapeXml } from './xml';

/** Change this when the design changes, so that stored images are drawn again. */
const DESIGN_VERSION = 1;

const RED = '#e0170c';
const MARGIN = 72;
const LINE_HEIGHT = 0.92;
/** The height of a capital, as a share of the font size */
const CAP_HEIGHT = 0.72;

const FIXED_TITLES: Record<string, string> = {
  home: 'I help companies use AI without losing sleep over it.',
  career: 'Career',
  activity: 'Activity',
};

/** Answers /share/<page>.png with the page's link preview image. */
export async function shareImage(c: Context): Promise<Response> {
  const page = c.req.path.match(/^\/share\/(.+)\.png$/)?.[1];
  const title = page && (await findTitle(page));
  if (!title) return c.notFound();

  // Stored by title, so a renamed post gets a new image at once
  const cacheKey = new Request(
    `https://oli.me/share-cache/${DESIGN_VERSION}/${page === 'home' ? 'home' : 'page'}/${encodeURIComponent(title)}`
  );
  const cache = (caches as unknown as { default: Cache }).default;
  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  const png = await toPng(page === 'home' ? homeSvg : pageSvg, title);
  const response = new Response(png, {
    headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=86400' },
  });
  c.executionCtx.waitUntil(cache.put(cacheKey, response.clone()));
  return response;
}

async function findTitle(page: string): Promise<string | undefined> {
  if (Object.hasOwn(FIXED_TITLES, page)) return FIXED_TITLES[page];

  const [type, slug, ...rest] = page.split('/');
  if (!slug || rest.length > 0) return undefined;

  if (type === 'megabytes') {
    const { data } = await apolloClient.query<GetMegabyteQuery>({
      query: GET_MEGABYTE,
      variables: { slug },
      fetchPolicy: 'no-cache',
    });
    return data?.Megabytes?.docs[0]?.title;
  }
  if (type === 'projects' && isFinishedProject(slug)) {
    const { data } = await apolloClient.query<GetProjectQuery>({
      query: GET_PROJECT,
      variables: { slug },
      fetchPolicy: 'no-cache',
    });
    return data?.Projects?.docs[0]?.projectName;
  }
  return undefined;
}

let ready: Promise<void> | undefined;
const fontBytes = Uint8Array.from(atob(leagueGothic.split(',')[1]), (character) => character.charCodeAt(0));

function openSvg(content: string) {
  return new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">${content}</svg>`, {
    font: { fontBuffers: [fontBytes], defaultFontFamily: 'League Gothic' },
  });
}

async function toPng(draw: (title: string) => string, title: string): Promise<Uint8Array<ArrayBuffer>> {
  ready ??= initWasm(resvgWasm);
  await ready;

  const svg = openSvg(`<rect width="${WIDTH}" height="${HEIGHT}" fill="#0f0e0e"/>${draw(title)}`);
  const image = svg.render();
  // Copied, because the original lives in memory that is about to be freed
  const png = new Uint8Array(image.asPng());
  image.free();
  svg.free();
  return png;
}

const text = (content: string, x: number, y: number, size: number) =>
  `<text x="${x}" y="${y}" font-family="League Gothic" font-size="${size}" fill="#ffffff" xml:space="preserve">${escapeXml(content)}</text>`;

/** The width of some text at a font size of 1 */
function measure(content: string): number {
  const svg = openSvg(text(content, 0, 100, 100));
  const width = (svg.getBBox()?.width ?? 0) / 100;
  svg.free();
  return width;
}

function wrap(words: { text: string; width: number }[], space: number, maxWidth: number): string[] {
  const lines: { text: string; width: number }[] = [];
  for (const word of words) {
    const line = lines.at(-1);
    if (line && line.width + space + word.width <= maxWidth) {
      line.text += ` ${word.text}`;
      line.width += space + word.width;
    } else {
      lines.push({ ...word });
    }
  }
  return lines.map((line) => line.text);
}

/** The title in block capitals, as large as fits in the box, in lines of similar length. */
function blockText(title: string, box: { x: number; top: number; width: number; height: number; maxSize: number }): string {
  const words = title.toUpperCase().split(/\s+/).filter(Boolean).map((word) => ({ text: word, width: measure(word) }));
  const space = measure('N N') - 2 * measure('N');
  const widest = Math.max(...words.map((word) => word.width));

  const heightOf = (lines: number, size: number) => ((lines - 1) * LINE_HEIGHT + CAP_HEIGHT) * size;
  let size = box.maxSize;
  while (
    size > 56 &&
    (widest * size > box.width || heightOf(wrap(words, space, box.width / size).length, size) > box.height)
  ) {
    size -= 4;
  }

  let lines = wrap(words, space, box.width / size);
  for (let width = box.width / size; width > widest; width -= 0.1) {
    const narrower = wrap(words, space, width);
    if (narrower.length > lines.length) break;
    lines = narrower;
  }

  // Only a title of several hundred letters gets this far
  while (lines.length > 1 && heightOf(lines.length, size) > box.height) {
    lines.pop();
    lines[lines.length - 1] = `${lines[lines.length - 1].replace(/[\s.,]+$/, '')}…`;
  }

  // Centred in the height of the box
  const firstLine = box.top + (box.height - heightOf(lines.length, size)) / 2 + CAP_HEIGHT * size;
  return lines.map((line, index) => text(line, box.x, firstLine + index * LINE_HEIGHT * size, size)).join('');
}

const logo = (x: number, y: number, scale: number) =>
  `<g transform="translate(${x} ${y}) scale(${scale})" fill="${RED}">${LOGO_BARS.map(
    ([barX, barY, width]) => `<rect x="${barX}" y="${barY}" width="${width}" height="9"/>`
  ).join('')}</g>`;

/** Like the homepage opening: the sentence beside the big O. */
function homeSvg(title: string): string {
  return (
    text('OLIVER NORTHAM', MARGIN, 112, 56) +
    blockText(title, { x: MARGIN, top: 160, width: 620, height: 398, maxSize: 140 }) +
    logo(728, 77, 4)
  );
}

/** Like the top of any other page: the logo and name, the title, then the red stripes. */
function pageSvg(title: string): string {
  const stripes = [0, 9, 18, 27].map((y) => `<rect x="${MARGIN}" y="${524 + y}" width="${WIDTH - MARGIN * 2}" height="5" fill="${RED}"/>`);
  return (
    logo(MARGIN, 64, 0.5) +
    text('OLIVER NORTHAM', MARGIN + 68, 114, 58) +
    blockText(title, { x: MARGIN, top: 164, width: WIDTH - MARGIN * 2, height: 320, maxSize: 380 }) +
    stripes.join('')
  );
}
