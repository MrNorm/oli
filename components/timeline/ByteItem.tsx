import { OptimizedImage } from '@/components/OptimizedImage';
import { TimelineItem } from './TimelineItem';

interface ByteItemProps {
  date: string;
  content: string;
  attachedMedia?: {
    url?: string | null;
    alt: string;
  } | null;
  tags?: string[] | null;
}

export function ByteItem({ date, content, attachedMedia, tags }: ByteItemProps) {
  return (
    <TimelineItem label="Byte" date={date} tags={tags}>
      <p className="max-w-[38em]">{content}</p>
      {attachedMedia && (
        <OptimizedImage
          src={attachedMedia.url || ''}
          alt={attachedMedia.alt}
          width={600}
          responsive="small"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="my-4 max-h-80 w-full object-cover"
        />
      )}
    </TimelineItem>
  );
}
