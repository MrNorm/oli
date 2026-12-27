import { OptimizedImage } from '@/components/OptimizedImage';
import { TimelineItem } from './TimelineItem';

interface MegabyteItemProps {
  slug: string;
  title: string;
  date: string;
  excerpt?: string;
  featuredImage?: {
    url?: string | null;
    alt: string;
  } | null;
  tags?: string[] | null;
}

export function MegabyteItem({ slug, title, date, excerpt, featuredImage, tags }: MegabyteItemProps) {
  return (
    <TimelineItem label="Megabyte" date={date} tags={tags}>
      <h3 className="text-xl font-semibold leading-snug">
        <a href={`/megabytes/${slug}`} className="text-primary underline underline-offset-4 hover:text-foreground">
          {title}
        </a>
      </h3>
      {featuredImage && (
        <OptimizedImage
          src={featuredImage.url || ''}
          alt={featuredImage.alt}
          width={800}
          responsive="medium"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="my-4 max-h-80 w-full object-cover"
        />
      )}
      {excerpt && <p className="max-w-[38em] text-muted-foreground">{excerpt}</p>}
    </TimelineItem>
  );
}
