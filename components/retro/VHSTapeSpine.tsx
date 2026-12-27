import { cn, hashString } from "@/lib/utils";
import { HTMLAttributes } from "react";

interface VHSTapeSpineProps extends HTMLAttributes<HTMLDivElement> {
  mainText: string;
  mainTextColor?: string;
  subtitleText?: string | null;
}

// How far a tape sits in from each side of the stack, so the edges don't line up
const OFFSETS = ["ml-[2%] mr-[1%]", "ml-0 mr-[2%]", "ml-[3%] mr-0", "ml-[1%] mr-[1.5%]"];

export function VHSTapeSpine({
  mainText,
  mainTextColor = "#a82a56",
  subtitleText,
  className,
  ...props
}: VHSTapeSpineProps) {
  return (
    <div
      className={cn(
        "flex h-[68px] items-stretch gap-2 rounded-[3px] p-2.5 sm:h-[84px] sm:gap-4 sm:px-5 sm:py-3",
        "bg-[linear-gradient(#34322f,#262422_12%,#201e1d_85%,#131211)] shadow-[0_3px_0_#0b0a0a]",
        // Each tape keeps its own offset, always the same for the same text
        OFFSETS[hashString(mainText) % OFFSETS.length],
        className
      )}
      {...props}
    >
      <Reel />
      <div className="flex min-w-0 flex-1 items-center justify-between gap-4 rounded-[3px] bg-[repeating-linear-gradient(#f0ebdd_0_21px,#d6cdb8_21px_22px)] px-3 sm:px-6">
        <span
          className="line-clamp-2 font-['Permanent_Marker',cursive] text-lg leading-tight sm:text-[28px]"
          style={{ color: mainTextColor }}
        >
          {mainText}
        </span>
        {subtitleText && (
          <span className="hidden text-right text-[15px] leading-snug text-[#4a453c] sm:block">
            {subtitleText}
          </span>
        )}
      </div>
      <Reel />
    </div>
  );
}

function Reel() {
  return (
    <span className="w-5 flex-none rounded-[3px] bg-[#0e0d0d] shadow-[inset_0_0_0_1px_#3b3835] sm:w-12" />
  );
}
