import { useData } from "vike-react/useData";
import { VHSTapeSpine } from "@/components/retro";
import { renderLexicalContent } from "@/lib/lexical-renderer";
import type { Data } from "./+data";

export default function ProjectComingSoonPage() {
  const { project } = useData<Data>();

  return (
    <>
      <section className="page-width space-y-6 pt-10 pb-10 sm:pt-20">
        <h1 className="page-title">{project.projectName}</h1>
        {project.caption && (
          <p className="max-w-[35em] text-lg text-muted-foreground sm:text-xl">{project.caption}</p>
        )}
      </section>

      <div aria-hidden="true" className="bg-[#121110] pt-11 shadow-[inset_0_24px_30px_-20px_#000]">
        <div className="page-width">
          <VHSTapeSpine mainText={project.projectName} mainTextColor="#0c7f78" subtitleText="Coming soon" />
        </div>
        <div className="h-[26px] bg-[linear-gradient(#8a6243,#6d4a31_30%,#4c3322)]" />
      </div>

      <section className="page-width py-14">
        {project.projectOverview && renderLexicalContent(project.projectOverview)}
        <p className="mb-6 text-muted-foreground">The full write-up is coming soon.</p>
        <a href="/" className="text-link">Back to the homepage</a>
      </section>
    </>
  );
}
