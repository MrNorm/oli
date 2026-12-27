import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageHeadingProps {
  children: ReactNode;
  /** For titles longer than one word */
  long?: boolean;
  as?: "h1" | "h2";
  id?: string;
}

/** A huge title in block capitals, underlined with the red stripes. */
export function PageHeading({ children, long, as: Tag = "h1", id }: PageHeadingProps) {
  return (
    <div className="page-width pt-10 pb-12 sm:pt-14">
      <Tag
        id={id}
        className={cn(
          "block-type scroll-mt-6 text-balance",
          long ? "text-[clamp(60px,11.5vw,150px)]" : "text-[clamp(104px,25vw,310px)]"
        )}
      >
        {children}
      </Tag>
      <div className="stripes mt-6" />
    </div>
  );
}
