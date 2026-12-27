import { CrtLogo } from "@/components/CrtLogo";
import { NameLockup } from "@/components/NameLockup";
import { cn } from "@/lib/utils";

/** The one brand moment on the homepage: Oli's name laid across the glowing striped "O". */
export function HeroMark({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <CrtLogo className="mx-auto w-[84%]" />
      <NameLockup className="absolute top-[31%] left-0 w-full" />
    </div>
  );
}
