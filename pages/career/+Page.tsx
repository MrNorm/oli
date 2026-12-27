// Newest first
const JOBS = [
  {
    when: "Since September 2026",
    title: "Head of AI Strategy and Enablement, Evolution Funding",
    href: "https://www.evolutionfunding.com",
    description: "Innovation wants to go faster. Governance and security would like a word first. I love the challenge of balancing the two.",
  },
  {
    when: "Before that",
    title: "Head of Engineering, Evolution Funding",
    href: "https://www.evolutionfunding.com",
    description: "Automotive finance, in Chesterfield. Helped guide a major technology transformation.",
  },
  {
    when: "Earlier",
    title: "Agency years",
    description: "Much of my early career.",
  },
  {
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
  return (
    <>
      <section className="page-width space-y-6 pt-10 pb-12 sm:pt-20">
        <h1 className="page-title max-w-[17em]">
          From writing code, to leading the people who write it, to AI.
        </h1>
        <p className="max-w-[35em] text-lg text-muted-foreground sm:text-xl">
          I&apos;ve worked in software since 2009, first as an engineer and then leading engineering
          teams.
        </p>
      </section>

      <section className="page-width" aria-label="Work history">
        {JOBS.map((job) => (
          <div key={job.title} className="grid gap-x-10 gap-y-1 border-t border-border py-6 md:grid-cols-[200px_minmax(0,1fr)]">
            <p className="text-muted-foreground">{job.when}</p>
            <div className="space-y-1">
              <h2 className="text-xl font-semibold leading-snug">
                {job.href ? (
                  <a href={job.href} target="_blank" rel="noopener noreferrer" className="text-link">{job.title}</a>
                ) : (
                  job.title
                )}
              </h2>
              {job.description && <p className="max-w-[38em] text-muted-foreground">{job.description}</p>}
            </div>
          </div>
        ))}
      </section>

      <section className="page-width py-14 md:py-20">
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
      </section>
    </>
  );
}
