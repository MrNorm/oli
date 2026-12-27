import { useData } from 'vike-react/useData';
import type { Data } from './+data';
import { BlockTitle } from '@/components/BlockTitle';
import { HowItWasMade } from '@/components/HowItWasMade';
import { PageHeading } from '@/components/PageHeading';
import { OptimizedImage } from '@/components/OptimizedImage';
import { renderLexicalContent, extractLexicalHeadings, extractLexicalText } from '@/lib/lexical-renderer';
import { formatDate } from '@/lib/utils';

export default function MegabytePage() {
  const { megabyte } = useData<Data>();

  // Real figures for the small print
  const text = extractLexicalText(megabyte.content);
  const words = text.split(/\s+/).filter(Boolean).length;
  const kilobytes = Math.max(1, Math.round(new TextEncoder().encode(text).length / 1024));

  // Extract table of contents from content
  const tableOfContents = extractLexicalHeadings(megabyte.content);

  return (
    <article>
      <header>
        <PageHeading smallPrint={<>{words.toLocaleString('en-GB')} words, {kilobytes} KB<br />Not quite a megabyte</>}>
          <BlockTitle>{megabyte.title}</BlockTitle>
        </PageHeading>
        <p className="page-width -mt-6 pb-10">
          <time dateTime={megabyte.date}>{formatDate(megabyte.date)}</time>
          {megabyte.tags?.map((tag: string) => <span key={tag} className="ml-3">#{tag}</span>)}
        </p>
      </header>

      <div className="paper">
        <div className="page-width pt-6 pb-16 md:pt-10 md:pb-24">
          <a href="/activity" className="text-link-lone">Back to activity</a>

          {megabyte.featuredImage?.url && (
            <OptimizedImage
              src={megabyte.featuredImage.url}
              alt={megabyte.featuredImage.alt || megabyte.title}
              width={1920}
              responsive="xlarge"
              sizes="(min-width: 1120px) 1080px, 100vw"
              priority
              className="mt-10 max-h-[60vh] w-full object-cover"
            />
          )}

          <div className="mt-6 md:mt-10 grid gap-x-14 gap-y-10 lg:grid-cols-[200px_minmax(0,1fr)]">
            {tableOfContents.length > 0 && (
              <nav aria-labelledby="contents" className="lg:sticky lg:top-8 lg:self-start">
                <h2 id="contents" className="font-semibold">Contents</h2>
                <ul className="mt-1 text-muted-foreground">
                  {tableOfContents.map((item, index) => (
                    <li key={index} className={item.tag === 'h3' ? 'ml-3' : ''}>
                      <a
                        href={`#${item.text.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}`}
                        className="inline-flex min-h-9 items-center underline-offset-4 hover:text-foreground hover:underline"
                      >
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            <div className="max-w-[38em] text-lg lg:col-start-2 [&>div>:first-child]:mt-0">
              {renderLexicalContent(megabyte.content)}
            </div>
          </div>
        </div>
      </div>

      <HowItWasMade path={`/megabytes/${megabyte.slug}`} />
    </article>
  );
}
