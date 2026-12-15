import Image from "next/image";
import { PHOTOS, type PhotoId } from "@/data/photos";

/** Draws nothing when there is no photo for this spot. */
export function Photo({ id, className = "", sizes, priority }: { id: PhotoId; className?: string; sizes: string; priority?: boolean }) {
  const p = PHOTOS[id];
  if (!p) return null;
  return (
    <div className={`relative overflow-hidden rounded ${className}`}>
      <Image src={p.src} alt={p.alt} fill sizes={sizes} placeholder="blur" priority={priority} className="object-cover" />
    </div>
  );
}
