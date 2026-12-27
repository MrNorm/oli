const K = "#0f0e0e";
const W = "#ffffff";
const S = "#c8c8c5";
const D = "#77776f";
const R = "#e0170c";

/** Fills a rectangle of pixels. Later calls paint over earlier ones. */
type Fill = (x: number, y: number, width: number, height: number, colour: string) => void;

function monitor(fill: Fill) {
  fill(2, 3, 28, 21, K);
  fill(3, 4, 26, 19, S);
  fill(3, 4, 26, 1, W);
  fill(3, 4, 1, 19, W);
  fill(4, 22, 25, 1, D);
  fill(28, 5, 1, 18, D);
  fill(5, 6, 22, 14, D);
  fill(6, 7, 21, 13, K);
  fill(24, 21, 3, 1, R);
  fill(5, 21, 6, 1, D);
  fill(12, 24, 8, 2, K);
  fill(13, 24, 6, 2, D);
  fill(6, 26, 20, 4, K);
  fill(7, 27, 18, 1, W);
  fill(7, 28, 18, 1, S);
}

// One drawing per project, by the project's slug in the CMS
const ICONS: Record<string, (fill: Fill) => void> = {
  // A monitor full of code
  "digital-projects": (fill) => {
    monitor(fill);
    fill(8, 9, 5, 1, R);
    fill(14, 9, 7, 1, W);
    fill(10, 11, 8, 1, W);
    fill(19, 11, 4, 1, R);
    fill(10, 13, 4, 1, R);
    fill(15, 13, 9, 1, W);
    fill(8, 15, 7, 1, W);
    fill(8, 17, 2, 1, R);
    fill(11, 17, 2, 1, W);
  },
  // A club membership card
  "adhd-and-me": (fill) => {
    fill(2, 6, 28, 21, K);
    fill(1, 7, 30, 19, K);
    fill(2, 7, 28, 19, W);
    fill(2, 7, 28, 5, R);
    fill(5, 9, 10, 1, W);
    fill(24, 9, 3, 1, W);
    fill(2, 25, 28, 1, S);
    fill(5, 14, 9, 9, K);
    fill(6, 15, 7, 7, S);
    fill(8, 16, 3, 3, K);
    fill(7, 20, 5, 2, K);
    fill(17, 15, 10, 1, K);
    fill(17, 17, 7, 1, D);
    fill(17, 19, 9, 1, D);
    fill(17, 22, 10, 1, R);
  },
  // A house with its lights on
  "home-renovation": (fill) => {
    fill(22, 4, 5, 9, K);
    fill(23, 5, 3, 8, S);
    fill(23, 5, 1, 8, W);
    for (let i = 0; i < 13; i++) {
      fill(15 - i, 3 + i, 2 + i * 2, 1, K);
      if (i > 1) fill(17 - i, 3 + i, i * 2 - 2, 1, R);
    }
    fill(2, 16, 28, 1, K);
    fill(5, 17, 22, 12, K);
    fill(6, 17, 20, 11, W);
    fill(25, 17, 1, 11, S);
    fill(8, 19, 6, 6, K);
    fill(9, 20, 4, 4, S);
    fill(9, 20, 2, 2, W);
    fill(17, 19, 6, 9, K);
    fill(18, 20, 4, 8, R);
    fill(20, 24, 1, 1, W);
    fill(3, 28, 26, 1, K);
  },
};

// A floppy disk, for projects without a drawing yet
const floppyDisk = (fill: Fill) => {
  fill(3, 3, 26, 26, K);
  fill(4, 4, 24, 24, R);
  fill(9, 4, 14, 9, K);
  fill(10, 4, 12, 8, S);
  fill(18, 5, 2, 6, K);
  fill(7, 16, 18, 12, K);
  fill(8, 17, 16, 11, W);
  fill(10, 19, 12, 1, D);
  fill(10, 21, 12, 1, D);
  fill(10, 23, 7, 1, D);
};

/** Runs of same-coloured pixels, row by row */
function toRuns(paint: (fill: Fill) => void) {
  const pixels: (string | undefined)[][] = Array.from({ length: 32 }, () => Array(32).fill(undefined));
  paint((x, y, width, height, colour) => {
    for (let row = y; row < y + height; row++) pixels[row].fill(colour, x, x + width);
  });

  return pixels.flatMap((row, y) => {
    const runs: { x: number; y: number; width: number; colour: string }[] = [];
    row.forEach((colour, x) => {
      const last = runs.at(-1);
      if (!colour) return;
      if (last && last.colour === colour && last.x + last.width === x) last.width++;
      else runs.push({ x, y, width: 1, colour });
    });
    return runs;
  });
}

/** A 32 by 32 pixel desktop icon, drawn as rows of lines. Show it at a multiple of 32px. */
export function ProjectIcon({ slug, className }: { slug: string; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      {toRuns(ICONS[slug] ?? floppyDisk).map(({ x, y, width, colour }) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={width} height={5 / 6} fill={colour} />
      ))}
    </svg>
  );
}
