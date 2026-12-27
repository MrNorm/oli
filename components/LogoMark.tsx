import { cn } from "@/lib/utils";

/** The striped "O", drawn flat in the current text colour. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 119" aria-hidden="true" className={cn("fill-current", className)}>
      <rect x="5" width="90" height="9" />
      <rect y="13.75" width="100" height="9" />
      {[27.5, 41.25, 55, 68.75, 82.5].map((y) => (
        <g key={y}>
          <rect y={y} width="30" height="9" />
          <rect x="70" y={y} width="30" height="9" />
        </g>
      ))}
      <rect y="96.25" width="100" height="9" />
      <rect x="5" y="110" width="90" height="9" />
    </svg>
  );
}
