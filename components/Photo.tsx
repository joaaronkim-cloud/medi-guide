import Image from "next/image";
import { PHOTOS, type PhotoId } from "@/data/photos";

/**
 * Draws nothing when there is no photo for this spot. Every photo gets the
 * same light warm tone (.photo-tone in app/globals.css) so they read as a set.
 */
export function Photo({ id, className = "", sizes, priority }: { id: PhotoId; className?: string; sizes: string; priority?: boolean }) {
  const p = PHOTOS[id];
  if (!p) return null;
  return (
    <div className={`photo-tone relative overflow-hidden rounded ${className}`}>
      <Image src={p.src} alt={p.alt} fill sizes={sizes} placeholder="blur" priority={priority} className="object-cover" style={{ objectPosition: p.focus ?? "50% 50%" }} />
    </div>
  );
}
