import { OptimizedImage } from "@/components/OptimizedImage";
import { cn } from "@/lib/utils";

interface LinedPhotoProps {
  photo: {
    url?: string | null;
    alt: string;
    width?: number | null;
    height?: number | null;
  };
  className?: string;
}

/** A photo, left as it is, with vertical red lines showing behind its left and bottom edges. */
export function LinedPhoto({ photo, className }: LinedPhotoProps) {
  return (
    <div className={cn("relative pb-[30px] pl-[30px]", className)}>
      <div className="photo-lines absolute inset-0 top-[30px] right-[30px]" />
      <OptimizedImage
        src={photo.url || ""}
        alt={photo.alt}
        width={960}
        responsive="medium"
        sizes="(min-width: 768px) 480px, 100vw"
        style={photo.width && photo.height ? { aspectRatio: `${photo.width} / ${photo.height}` } : undefined}
        className="relative h-auto w-full"
      />
    </div>
  );
}
