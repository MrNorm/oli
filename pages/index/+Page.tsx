import { Polaroid, VHSTapeSpine } from "@/components/retro";
import { MegabyteItem, ByteItem, DailyPhotoItem } from "@/components/timeline";
import { useData } from "vike-react/useData";
import type { Data } from "./+data";
import { renderLexicalContent } from "@/lib/lexical-renderer";
import { formatDate } from "@/lib/utils";

// Marker colours for the tape labels, dark enough to read on the cream paper
const LABEL_COLORS = ["#0c7f78", "#b8431f", "#6a3fa0", "#a82a56"];

export default function Page() {
  const { homepage } = useData<Data>();

  const projects = homepage?.projects?.docs || [];
  const photos = (homepage?.todayPhoto?.docs || []).filter((item) => item.photo);
  const aboutMe = homepage?.aboutMe;

  const latest = [
    ...(homepage?.featuredMegabyte?.docs || []).map((item) => ({
      date: item.date,
      element: <MegabyteItem key={`megabyte-${item.id}`} {...item} />,
    })),
    ...(homepage?.recentBytes?.docs || []).map((item) => ({
      date: item.date,
      element: <ByteItem key={`byte-${item.id}`} {...item} />,
    })),
    // The photos themselves are the polaroids beside the list
    ...photos.map((item) => ({
      date: item.date,
      element: (
        <DailyPhotoItem
          key={`photo-${item.id}`}
          title={item.title}
          date={item.date}
          caption={item.caption}
          location={item.location}
        />
      ),
    })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <>
      <section className="page-width space-y-6 pt-10 pb-10 sm:pt-20">
        <h1 className="page-title max-w-[17em]">
          I build teams, technology and slightly <span className="whitespace-nowrap">over-ambitious</span> side projects.
        </h1>
        <p className="max-w-[35em] text-lg text-muted-foreground sm:text-xl">
          I&apos;m Oli. I&apos;ve gone from writing software to leading engineering teams, and my work
          now focuses on AI. <a href="/career" className="text-link">More about my work</a>
        </p>
      </section>

      {projects.length > 0 && (
        <section aria-label="Projects" className="bg-[#121110] pt-11 shadow-[inset_0_24px_30px_-20px_#000]">
          <ul className="page-width space-y-[3px]">
            {projects.map((project, index) => (
              <li key={project.id}>
                <a href={`/projects/${project.slug}`} className="block hover:brightness-110">
                  <VHSTapeSpine
                    mainText={project.projectName}
                    mainTextColor={LABEL_COLORS[index % LABEL_COLORS.length]}
                    subtitleText={project.caption}
                  />
                </a>
              </li>
            ))}
          </ul>
          {/* The shelf */}
          <div className="h-[26px] bg-[linear-gradient(#8a6243,#6d4a31_30%,#4c3322)]" />
        </section>
      )}

      {latest.length > 0 && (
        <section className="page-width grid gap-x-16 gap-y-12 py-16 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:py-24">
          <div>
            <h2 className="section-title mb-6">Latest</h2>
            {latest.map((item) => item.element)}
            <a href="/activity" className="text-link">See all activity</a>
          </div>
          <div className="flex flex-col items-center gap-9 md:pt-14">
            {photos.map((item, index) => (
              <Polaroid
                key={item.id}
                image={item.photo!.url || ""}
                alt={item.photo!.alt}
                caption={formatDate(item.date)}
                rotate={index % 2 ? -1.6 : 1.8}
                className="w-[270px]"
              />
            ))}
          </div>
        </section>
      )}

      {aboutMe?.content && (
        <section className="page-width grid items-center gap-x-16 gap-y-10 pb-16 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:pb-24">
          <div>
            <h2 className="section-title mb-5">{aboutMe.title}</h2>
            {renderLexicalContent(aboutMe.content)}
            <a href="/career" className="text-link">See my career</a>
          </div>
          {aboutMe.photo?.url && (
            <Polaroid image={aboutMe.photo.url} alt={aboutMe.photo.alt} caption="Oli" rotate={1.8} className="w-[270px] justify-self-center" />
          )}
        </section>
      )}

      <section className="page-width pb-20">
        <a
          href="/olithur"
          className="m-3.5 block max-w-[640px] rounded-[18px] bg-[#0a120b] p-6 font-mono text-[#6ae07b] shadow-[0_0_0_12px_#c5b594,0_0_0_14px_#8f8163] sm:p-10"
        >
          OLI/TH/UR 6000
          <br />
          &gt; ASK ME ABOUT OLIVER
          <br />
          <span className="underline underline-offset-4">OPEN TERMINAL</span>
        </a>
      </section>
    </>
  );
}
