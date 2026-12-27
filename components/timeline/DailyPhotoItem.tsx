import { BlockTitle } from '@/components/BlockTitle';
import { LinedPhoto } from '@/components/LinedPhoto';
import { TimelineItem } from './TimelineItem';

interface DailyPhotoItemProps {
  title: string;
  date: string;
  photo: {
    url?: string | null;
    alt: string;
    width?: number | null;
    height?: number | null;
  };
  caption?: string | null;
  location?: string | null;
}

/** A photo with its story: the picture beside its words. */
export function DailyPhotoItem({ title, date, photo, caption, location }: DailyPhotoItemProps) {
  return (
    <TimelineItem type="Photo" date={date}>
      <div className="grid gap-x-12 gap-y-7 pt-2 md:grid-cols-2 md:items-center">
        <LinedPhoto photo={photo} />
        <div className="space-y-4">
          <h3 className="block-type text-[clamp(52px,6vw,76px)]">
            <BlockTitle>{title}</BlockTitle>
          </h3>
          <div className="stripes" />
          {caption && <p>{caption}</p>}
          {location && <p className="text-[15px] text-muted-foreground">{location}</p>}
        </div>
      </div>
    </TimelineItem>
  );
}
