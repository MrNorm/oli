import { Polaroid } from '@/components/retro';
import { TimelineItem } from './TimelineItem';

interface DailyPhotoItemProps {
  title: string;
  date: string;
  /** Leave out to show only the words, where the photo appears elsewhere on the page */
  photo?: {
    url?: string | null;
    alt: string;
  };
  caption?: string | null;
  location?: string | null;
}

export function DailyPhotoItem({ title, date, photo, caption, location }: DailyPhotoItemProps) {
  return (
    <TimelineItem
      label={location ? `Photo from ${location}` : 'Photo'}
      date={date}
      photo={photo && (
        <Polaroid image={photo.url || ''} alt={photo.alt} rotate={1.6} className="w-60 flex-none self-center sm:self-start" />
      )}
    >
      <h3 className="text-xl font-semibold leading-snug">{title}</h3>
      {caption && <p className="max-w-[38em] text-muted-foreground">{caption}</p>}
    </TimelineItem>
  );
}
