import { ReactNode } from 'react';
import { formatDate } from '@/lib/utils';

interface TimelineItemProps {
  label: string;
  date: string;
  tags?: string[] | null;
  /** Shown beside the words, or above them on a phone */
  photo?: ReactNode;
  children: ReactNode;
}

export function TimelineItem({ label, date, tags, photo, children }: TimelineItemProps) {
  return (
    <article className="flex flex-col gap-x-12 gap-y-8 border-t border-border py-6 sm:flex-row-reverse">
      {photo}
      <div className="min-w-0 flex-1 space-y-2">
        {children}
        <p className="text-[15px] text-muted-foreground">
          {label}, <time dateTime={date} className="whitespace-nowrap">{formatDate(date)}</time>
          {tags?.map((tag) => <span key={tag} className="ml-3">#{tag}</span>)}
        </p>
      </div>
    </article>
  );
}
