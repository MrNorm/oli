import { Polaroid } from '@/components/retro';
import { TimelineItem } from './TimelineItem';

interface DailyPhotoItemProps {
  title: string;
  date: string;
  photo: {
    url?: string | null;
    alt: string;
  };
  caption?: string | null;
  location?: string | null;
}

/** A photo with its story: the polaroid and its words, kept together. */
export function DailyPhotoItem({ title, date, photo, caption, location }: DailyPhotoItemProps) {
  return (
    <TimelineItem type="Photo" date={date}>
      <div className="flex flex-col gap-x-10 gap-y-7 pt-2 sm:flex-row sm:items-center">
        <Polaroid image={photo.url || ''} alt={photo.alt} rotate={-1.6} className="w-[270px] flex-none self-center" />
        <div className="space-y-2">
          <h3 className="text-xl font-semibold leading-snug">{title}</h3>
          {caption && <p className="text-muted-foreground">{caption}</p>}
          {location && <p className="text-[15px] text-muted-foreground">{location}</p>}
        </div>
      </div>
    </TimelineItem>
  );
}
