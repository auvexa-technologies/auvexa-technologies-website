import { useState } from "react";
import { ImageIcon } from "lucide-react";
import { getImage } from "../lib/images";

/**
 * Fixed-height image container. Pass `name` = path inside src/assets/images without extension,
 * e.g. name="services/website-development". Until that file exists (or if it fails to load),
 * a clean neutral placeholder is shown, so the layout never breaks.
 */
export default function ImageSlot({
  name,
  alt,
  ratio = "h-[150px]",
  className = "",
}) {
  const src = getImage(name);
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl bg-slot ring-1 ring-inset ring-line ${ratio} ${className}`}
    >
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 size-full object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex items-center justify-center text-muted/40"
        >
          <ImageIcon size={40} strokeWidth={1.25} aria-hidden="true" />
        </div>
      )}
    </div>
  );
}
