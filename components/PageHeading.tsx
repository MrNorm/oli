import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageHeadingProps {
  children: ReactNode;
  /** Small print beside the title, like the technical details on a tape sleeve */
  smallPrint?: ReactNode;
  /** The red stripes. Turn them off when the page uses them elsewhere: one set per page. */
  stripes?: boolean;
}

/** The page title in block capitals. */
export function PageHeading({ children, smallPrint, stripes = true }: PageHeadingProps) {
  return (
    <div className={cn("page-width pt-6 sm:pt-10", stripes ? "pb-10" : "pb-6")}>
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <h1 className="block-type text-[clamp(64px,10vw,128px)] text-balance">{children}</h1>
        {smallPrint && <div className="pb-1 text-[13px] leading-snug sm:text-right">{smallPrint}</div>}
      </div>
      {stripes && <div className="stripes mt-6" />}
    </div>
  );
}
