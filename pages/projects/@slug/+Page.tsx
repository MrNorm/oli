import { useData } from "vike-react/useData";
import { VHSTapeSpine } from "@/components/retro";
import { renderLexicalContent } from "@/lib/lexical-renderer";
import type { Data } from "./+data";

export default function ProjectComingSoonPage() {
  const { project } = useData<Data>();

  return (
    <>
      {/* The tape shows the name, so this heading is for screen readers and search engines */}
      <h1 className="sr-only">{project.projectName}</h1>

      <div aria-hidden="true" className="bg-[#121110] pt-11 shadow-[inset_0_24px_30px_-20px_#000]">
        <div className="page-width">
          <VHSTapeSpine mainText={project.projectName} mainTextColor="#0c7f78" subtitleText="Coming soon" />
        </div>
        <div className="h-[26px] bg-[linear-gradient(#8a6243,#6d4a31_30%,#4c3322)]" />
      </div>

      <section className="page-width py-14">
        {project.caption && <p className="mb-6 text-lg sm:text-xl">{project.caption}</p>}
        {project.projectOverview && renderLexicalContent(project.projectOverview)}
        <p className="mb-6 text-muted-foreground">The full write-up is coming soon.</p>
        <a href="/" className="text-link">Back to the homepage</a>
      </section>
    </>
  );
}
