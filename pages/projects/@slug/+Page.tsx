import { useData } from "vike-react/useData";
import { BlockTitle } from "@/components/BlockTitle";
import { HowItWasMade } from "@/components/HowItWasMade";
import { PageHeading } from "@/components/PageHeading";
import { renderLexicalContent } from "@/lib/lexical-renderer";
import type { Data } from "./+data";

export default function ProjectComingSoonPage() {
  const { project } = useData<Data>();

  return (
    <>
      <PageHeading>
        <BlockTitle>{project.projectName}</BlockTitle>
      </PageHeading>

      <section className="paper">
        <div className="page-width py-14 md:py-20">
          {project.caption && <p className="mb-6 text-lg sm:text-xl">{project.caption}</p>}
          {project.projectOverview && renderLexicalContent(project.projectOverview)}
          <p className="mb-6 text-muted-foreground">The full write-up is coming soon.</p>
          <a href="/" className="text-link">Back to the homepage</a>
        </div>
      </section>

      <HowItWasMade path={`/projects/${project.slug}`} />
    </>
  );
}
