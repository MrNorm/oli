import { cn } from "@/lib/utils";

/** The bars of the striped "O" on a 100 by 119 grid: [x, y, width]. Each is 9 high. */
export const LOGO_BARS: readonly (readonly [number, number, number])[] = [
  [5, 0, 90],
  [0, 13.75, 100],
  ...[27.5, 41.25, 55, 68.75, 82.5].flatMap((y) => [[0, y, 30], [70, y, 30]] as const),
  [0, 96.25, 100],
  [5, 110, 90],
];

/** The striped "O", drawn flat in the current text colour. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 119" aria-hidden="true" className={cn("fill-current", className)}>
      {LOGO_BARS.map(([x, y, width]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={width} height="9" />
      ))}
    </svg>
  );
}
