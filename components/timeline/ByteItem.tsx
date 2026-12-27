import { OptimizedImage } from '@/components/OptimizedImage';
import { TimelineItem } from './TimelineItem';

interface ByteItemProps {
  id: number;
  date: string;
  content: string;
  attachedMedia?: {
    url?: string | null;
    alt: string;
  } | null;
  tags?: string[] | null;
}

/** A quick thought: just the words, with no title. */
export function ByteItem({ id, date, content, attachedMedia, tags }: ByteItemProps) {
  return (
    <TimelineItem anchor={`byte-${id}`} type="Byte" date={date} tags={tags}>
      <p className="max-w-[32em] text-xl leading-relaxed">{content}</p>
      {attachedMedia && (
        <OptimizedImage
          src={attachedMedia.url || ''}
          alt={attachedMedia.alt}
          width={600}
          responsive="small"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="mt-5 max-h-80 w-full object-cover"
        />
      )}
    </TimelineItem>
  );
}
