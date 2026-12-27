import { CrtLogo } from "@/components/CrtLogo";
import { LinedPhoto } from "@/components/LinedPhoto";
import { ProjectWindow } from "@/components/ProjectWindow";
import { MegabyteItem, ByteItem, DailyPhotoItem } from "@/components/timeline";
import { useData } from "vike-react/useData";
import type { Data } from "./+data";
import { renderLexicalContent } from "@/lib/lexical-renderer";
import { isFinishedProject } from "@/lib/projects";

export default function Page() {
  const { homepage } = useData<Data>();

  const projects = (homepage?.projects?.docs || []).filter(({ slug }) => isFinishedProject(slug));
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
      <section className="page-width grid items-center gap-x-8 gap-y-8 pt-4 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] sm:pb-14 lg:min-h-[min(700px,calc(100svh-84px))] lg:gap-x-10 lg:pt-1 lg:pb-20">
        <div>
          <h1 className="block-type max-w-[5.6em] text-[length:calc((100vw-40px)*0.18)] sm:text-[clamp(50px,min(8.2vw,15svh),110px)]">
            I help companies use AI without losing sleep over&nbsp;it.
          </h1>
          <p className="mt-5 max-w-[27em] text-lg">
            I&apos;m Oli, Head of AI Strategy and Enablement at Evolution Funding. My evenings go on hardware that was
            never meant to do what I ask of it.
          </p>
        </div>
        {/* On phones the O rises from behind the white section, which crops its foot */}
        <div className="max-sm:h-[calc((100vw-40px)*0.82)] max-sm:[clip-path:inset(-40px_-40px_0)] sm:w-full sm:max-w-[min(400px,57svh)] sm:justify-self-end">
          <CrtLogo />
        </div>
      </section>

      {projects.length > 0 && (
        <section aria-labelledby="projects" className="page-width pt-6 pb-20">
          <h2 id="projects" className="section-title mb-8 scroll-mt-6">Projects</h2>
          <ul className="desktop grid gap-6 lg:grid-cols-3">
            {projects.map((project, index) => (
              <li key={project.id}>
                <ProjectWindow slug={project.slug} name={project.projectName} caption={project.caption} index={index} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {latest.length > 0 && (
        <section className="paper diagonal-top relative max-sm:-mt-[6vw]">
          <div className="page-width pt-[calc(6vw+48px)] pb-14 md:pb-20">
            <h2 className="section-title">Latest</h2>
            <div className="stripes mt-5 mb-4" />
            <div className="*:first:border-t-0">{latest.map((item) => item.element)}</div>
            <a href="/activity" className="text-link-lone">See all activity</a>
          </div>
        </section>
      )}

      {aboutMe?.content && (
        <section className="page-width grid items-center gap-x-16 gap-y-10 py-16 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:py-24">
          <div>
            <h2 className="section-title mb-7">{aboutMe.title}</h2>
            {renderLexicalContent(aboutMe.content)}
            <a href="/career" className="text-link-lone">See my career</a>
          </div>
          {aboutMe.photo?.url && <LinedPhoto photo={aboutMe.photo} className="max-w-[420px]" />}
        </section>
      )}
    </>
  );
}
