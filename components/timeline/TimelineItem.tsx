import { ReactNode } from 'react';
import { formatDate } from '@/lib/utils';

interface TimelineItemProps {
  /** The post's anchor, such as "byte-2", so the RSS feed can link to it */
  anchor?: string;
  /** The kind of post, such as "Byte" */
  type: string;
  date: string;
  tags?: string[] | null;
  children: ReactNode;
}

/** One post in the feed: its type and date, then whatever that type looks like. */
export function TimelineItem({ anchor, type, date, tags, children }: TimelineItemProps) {
  return (
    <article id={anchor} className="scroll-mt-6 grid gap-x-10 gap-y-3 border-t border-border py-8 md:py-10 lg:grid-cols-[170px_minmax(0,1fr)]">
      <div className="flex flex-wrap gap-x-3 text-[15px] text-muted-foreground lg:block">
        <p className="font-semibold text-foreground">{type}</p>
        <time dateTime={date}>{formatDate(date)}</time>
        {tags?.map((tag) => <p key={tag}>#{tag}</p>)}
      </div>
      <div className="min-w-0">{children}</div>
    </article>
  );
}
