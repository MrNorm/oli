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

/** A long article: its title and excerpt, leading to the full page. */
export function MegabyteItem({ slug, title, date, excerpt, featuredImage, tags }: MegabyteItemProps) {
  const url = `/megabytes/${slug}`;

  return (
    <TimelineItem type="Megabyte" date={date} tags={tags}>
      {featuredImage && (
        <OptimizedImage
          src={featuredImage.url || ''}
          alt={featuredImage.alt}
          width={800}
          responsive="medium"
          sizes="(min-width: 1120px) 870px, 100vw"
          className="mb-5 max-h-96 w-full object-cover"
        />
      )}
      <h3 className="text-[clamp(30px,4vw,44px)] font-medium leading-[1.1] tracking-[-0.02em]">
        <a href={url} className="hover:text-primary">{title}</a>
      </h3>
      {excerpt && <p className="mt-3 max-w-[38em] text-muted-foreground">{excerpt}</p>}
      <a href={url} className="text-link mt-3 inline-block">Read the full Megabyte</a>
    </TimelineItem>
  );
}
