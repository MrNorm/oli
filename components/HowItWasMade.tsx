import { getMakingOf } from "@/lib/making-of";

/** What AI did on a post or project, what Oli decided, and what was dropped. Shows nothing without an entry. */
export function HowItWasMade({ path }: { path: string }) {
  const makingOf = getMakingOf(path);
  if (!makingOf) return null;

  const { intro, ai, decided, dropped } = makingOf;
  const pictured = dropped.flatMap(({ text, image }) => (image ? [{ text, image }] : []));
  const unpictured = dropped.filter(({ image }) => !image);

  return (
    <section aria-labelledby="how-this-was-made" className="page-width py-14 md:py-20">
      <h2 id="how-this-was-made" className="section-title scroll-mt-6">How this was made</h2>
      <p className="mt-4 max-w-[38em] text-lg">{intro}</p>

      <div className="mt-10 grid gap-x-14 gap-y-9 md:grid-cols-2">
        <Points title="What Claude did" points={ai} />
        <Points title="What I decided" points={decided} />
      </div>

      <h3 className="mt-12 text-xl font-semibold leading-snug">What I threw out</h3>
      {pictured.length > 0 && (
        <ul className="mt-4 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {pictured.map(({ text, image }) => (
            <li key={text}>
              <img src={image.src} alt={image.alt} width={800} height={500} loading="lazy" decoding="async" className="h-auto w-full" />
              <p className="mt-3 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      )}
      {unpictured.map(({ text }) => (
        <p key={text} className="mt-8 max-w-[38em] text-muted-foreground">{text}</p>
      ))}
    </section>
  );
}

function Points({ title, points }: { title: string; points: string[] }) {
  return (
    <div>
      <h3 className="text-xl font-semibold leading-snug">{title}</h3>
      <ul className="mt-3 max-w-[36em] space-y-2.5 text-muted-foreground">
        {points.map((point) => <li key={point}>{point}</li>)}
      </ul>
    </div>
  );
}
