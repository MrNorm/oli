import { CrtLogo } from "@/components/CrtLogo";
import { LinedPhoto } from "@/components/LinedPhoto";
import { NameLockup } from "@/components/NameLockup";
import { PageHeading } from "@/components/PageHeading";
import { ProjectWindow } from "@/components/ProjectWindow";
import { MegabyteItem, ByteItem, DailyPhotoItem } from "@/components/timeline";
import { useData } from "vike-react/useData";
import type { Data } from "./+data";
import { renderLexicalContent } from "@/lib/lexical-renderer";

export default function Page() {
  const { homepage } = useData<Data>();

  const projects = homepage?.projects?.docs || [];
  const aboutMe = homepage?.aboutMe;

  // One feed of all three post types, newest first
  const latest = [
    ...(homepage?.featuredMegabyte?.docs || []).map((item) => ({
      date: item.date,
      element: <MegabyteItem key={`megabyte-${item.id}`} {...item} />,
    })),
    ...(homepage?.recentBytes?.docs || []).map((item) => ({
      date: item.date,
      element: <ByteItem key={`byte-${item.id}`} {...item} />,
    })),
    ...(homepage?.todayPhoto?.docs || []).flatMap((item) =>
      item.photo
        ? [{ date: item.date, element: <DailyPhotoItem key={`photo-${item.id}`} {...item} photo={item.photo} /> }]
        : []
    ),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="page-width relative flex flex-col pt-6 pb-14 md:min-h-[min(74vw,800px)] md:justify-between md:gap-14">
          <NameLockup className="-ml-2 w-[200px] md:w-[240px]" />
          {/* Beside the words on wide screens, where it runs off the edge of the page */}
          <CrtLogo className="my-8 w-[230px] self-center md:absolute md:top-6 md:left-[62%] md:my-0 md:h-[calc(100%-80px)] md:w-auto" />
          <div className="relative">
            <h1 className="block-type text-[clamp(56px,9vw,120px)] md:max-w-[5.6em]">
              I help a finance company use AI without losing sleep over it.
            </h1>
            <p className="mt-6 max-w-[30em] text-lg md:max-w-[27em]">
              I&apos;m Oli, Head of AI Strategy and Enablement at Evolution Funding. My evenings go on hardware that was
              never meant to do what I ask of it.
            </p>
          </div>
        </div>
      </section>

      {projects.length > 0 && (
        <section aria-labelledby="projects" className="pb-16">
          <PageHeading as="h2" id="projects">Projects</PageHeading>
          <ul className="desktop page-width grid gap-6 lg:grid-cols-3">
            {projects.map((project, index) => (
              <li key={project.id}>
                <ProjectWindow slug={project.slug} name={project.projectName} caption={project.caption} index={index} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {latest.length > 0 && (
        <section className="paper">
          <div className="page-width py-14 md:py-20">
            <h2 className="section-title mb-8">Latest</h2>
            {latest.map((item) => item.element)}
            <a href="/activity" className="text-link">See all activity</a>
          </div>
        </section>
      )}

      {aboutMe?.content && (
        <section className="page-width grid items-center gap-x-16 gap-y-10 py-16 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:py-24">
          <div>
            <h2 className="section-title mb-7">{aboutMe.title}</h2>
            {renderLexicalContent(aboutMe.content)}
            <a href="/career" className="text-link">See my career</a>
          </div>
          {aboutMe.photo?.url && <LinedPhoto photo={aboutMe.photo} className="max-w-[420px]" />}
        </section>
      )}
    </>
  );
}
