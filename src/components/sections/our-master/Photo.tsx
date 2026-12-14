import Image from "next/image";
import { PHOTO_SLOTS, type PhotoSlot, type SuppliedPhotos } from "@/constants/ourMaster";
import { cn } from "@/lib/cn";

/** A supplied photograph, or nothing until its file exists (see PHOTO_SLOTS). */
export function Photo({ slot, photos, className, sizes = "50vw" }: { slot: PhotoSlot; photos: SuppliedPhotos; className?: string; sizes?: string }) {
  if (!photos[slot]) return null;
  const { file, alt } = PHOTO_SLOTS[slot];
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image src={`/images/our-master/${file}`} alt={alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}
