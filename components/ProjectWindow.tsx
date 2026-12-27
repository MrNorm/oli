import { BlockTitle } from "@/components/BlockTitle";
import { ProjectIcon } from "@/components/ProjectIcon";
import { cn } from "@/lib/utils";

interface ProjectWindowProps {
  slug: string;
  name: string;
  caption?: string | null;
  /** Position in the list, which picks the screen colour */
  index: number;
}

const SCREENS = ["bg-[#0f0e0e] text-white", "bg-red text-white", "bg-white"];

/** A project as a window on a 90s desktop. Styles for the frame are in tailwind.css. */
export function ProjectWindow({ slug, name, caption, index }: ProjectWindowProps) {
  return (
    <a href={`/projects/${slug}`} className="window">
      <span aria-hidden="true" className="window-bar">
        <span className="window-button"><span className="size-1.5 bg-current" /></span>
        <span className="truncate pl-1">{name}</span>
        <span className="window-bar-lines" />
        <span className="window-button"><span className="size-2.5 border-2 border-t-[3px] border-current" /></span>
        <span className="window-button"><span className="h-[3px] w-2.5 translate-y-1 bg-current" /></span>
      </span>
      <span className={cn("window-screen mt-1 flex flex-1 flex-col justify-between gap-9 px-5 pt-6 pb-4", SCREENS[index % SCREENS.length])}>
        <ProjectIcon slug={slug} className="size-48" />
        <strong className="block-type block text-[clamp(56px,6vw,76px)]">
          <BlockTitle>{name}</BlockTitle>
        </strong>
      </span>
      {caption && <span className="window-status mt-1 px-3 py-2.5 leading-snug font-semibold">{caption}</span>}
    </a>
  );
}
