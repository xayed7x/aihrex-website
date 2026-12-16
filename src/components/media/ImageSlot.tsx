import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ImageSlotProps = {
  /** Path under `public/images/`, for example `about/office.jpg`. */
  file: string;
  alt: string;
  sizes: string;
  /** Shown in the neutral block until the file exists. */
  emptyLabel?: string;
  priority?: boolean;
  className?: string;
};

/**
 * An image at 3:2, or a neutral block until the file exists. Like
 * `PracticeImage`, the check runs at prerender: rebuild after adding a file.
 */
export function ImageSlot({
  file,
  alt,
  sizes,
  emptyLabel = "Image to come",
  priority = false,
  className,
}: ImageSlotProps): ReactNode {
  const exists = existsSync(join(process.cwd(), "public", "images", file));

  return (
    <div
      className={cn(
        "relative aspect-3/2 overflow-hidden rounded-md bg-stone-100",
        className,
      )}
    >
      {exists ? (
        <Image
          src={`/images/${file}`}
          alt={alt}
          fill
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          className="object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-full items-center justify-center text-small text-stone-700"
        >
          {emptyLabel}
        </div>
      )}
    </div>
  );
}
