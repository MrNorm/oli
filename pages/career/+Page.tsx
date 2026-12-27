import { PageHeading } from "@/components/PageHeading";

// Newest first. `label` is the large text beside each job.
const JOBS = [
  {
    label: "2026",
    when: "Since September 2026",
    title: "Head of AI Strategy and Enablement, Evolution Funding",
    href: "https://www.evolutionfunding.com",
    description: "Innovation wants to go faster. Governance and security would like a word first. I love the challenge of balancing the two.",
  },
  {
    label: "Before that",
    title: "Head of Engineering, Evolution Funding",
    href: "https://www.evolutionfunding.com",
    description: "Automotive finance, in Chesterfield. Helped guide a major technology transformation.",
  },
  {
    label: "Earlier",
    title: "Agency years",
    description: "Much of my early career.",
  },
  {
    label: "2009",
    when: "March 2009",
    title: "Started in software development",
  },
];

const PRINCIPLES = [
  {
    title: "Leverage, not long hours",
    text: "I invest in clever hiring, clear standards, strong delivery practices, and tooling that removes friction. When expectations and boundaries are clear, teams move faster with less stress.",
  },
  {
    title: "Teams designed on purpose",
    text: "The way teams are structured shapes the systems they produce. I prefer organising around meaningful domains so teams feel responsible for outcomes, not just tasks.",
  },
  {
    title: "A healthy, accountable culture",
    text: "I care about psychological safety, but also about accountability. Teams should be comfortable raising risks, challenging assumptions, and admitting mistakes early.",
  },
  {
    title: "Technology chosen with intent",
    text: "I care less about trends and more about fit, longevity, and clarity of purpose: modernising where it matters, and keeping things simple where it works.",
  },
];

export default function CareerPage() {
  const [current, ...earlier] = JOBS;

  return (
    <>
      <PageHeading stripes={false}>Career</PageHeading>
      <p className="page-width pb-14 text-xl md:pb-20">
        <span className="block max-w-[33em]">
          I&apos;ve worked in software since 2009. I started out writing code, went on to lead the people who write it, and
          now lead AI strategy.
        </span>
      </p>

      <section aria-label="Work history" className="page-width pb-16 md:pb-24">
        <div className="grid gap-x-14 gap-y-7 pb-6 md:grid-cols-[auto_minmax(0,1fr)] md:items-end">
          {/* The stripes crop the foot of the year */}
          <p className="block-type -mb-7 h-[0.68em] overflow-hidden text-[56vw] md:text-[clamp(150px,25vw,310px)] leading-[0.82] md:mb-0">
            {current.label}
          </p>
          <div className="order-last md:order-none md:pb-6">
            <JobDetails {...current} />
          </div>
          <div className="stripes md:col-span-2 md:-mt-7" />
        </div>
        {earlier.map((job) => (
          <div key={job.title} className="grid gap-x-10 gap-y-3 border-b border-border py-8 md:grid-cols-[250px_minmax(0,1fr)]">
            <p className="block-type text-[56px]">{job.label}</p>
            <JobDetails {...job} />
          </div>
        ))}
      </section>

      <section className="paper">
        <div className="page-width py-14 md:py-20">
          <h2 className="section-title">How I lead</h2>
          <p className="mt-4 max-w-[38em]">
            I&apos;ve grown teams from 5 to 50+ without losing culture or quality. I mentor people moving
            into leadership, and I translate between technical and business contexts.
          </p>
          <div className="mt-10 grid gap-x-14 gap-y-9 md:grid-cols-2">
            {PRINCIPLES.map(({ title, text }) => (
              <div key={title} className="space-y-1.5">
                <h3 className="text-xl font-semibold leading-snug">{title}</h3>
                <p className="text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
          <p className="mt-14">
            Want to talk? <a href="https://www.linkedin.com/in/olivernortham/" target="_blank" rel="noopener noreferrer" className="text-link">Find me on LinkedIn</a>.
          </p>
        </div>
      </section>
    </>
  );
}

function JobDetails({ when, title, href, description }: Partial<(typeof JOBS)[number]>) {
  return (
    <div className="space-y-1.5">
      {when && <p className="text-muted-foreground">{when}</p>}
      <h2 className="text-[clamp(22px,2.6vw,28px)] leading-tight font-semibold">
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className="text-link">{title}</a>
        ) : (
          title
        )}
      </h2>
      {description && <p className="max-w-[36em]">{description}</p>}
    </div>
  );
}
