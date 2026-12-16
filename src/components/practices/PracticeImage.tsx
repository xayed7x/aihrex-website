import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import type { ReactNode } from "react";
import type { Practice } from "@/content/practices";
import { cn } from "@/lib/cn";

type PracticeImageProps = {
  practice: Practice;
  sizes: string;
  /** Leave out where the image only repeats the text of a link. */
  describe?: boolean;
  priority?: boolean;
  className?: string;
};

/**
 * The practice image at 3:2, or a neutral block until the file exists. The
 * check runs when the page is prerendered, so a missing file is never
 * requested; rebuild after adding one.
 */
export function PracticeImage({
  practice,
  sizes,
  describe = false,
  priority = false,
  className,
}: PracticeImageProps): ReactNode {
  const exists = existsSync(
    join(process.cwd(), "public", "images", "practices", `${practice.slug}.jpg`),
  );

  return (
    <div
      className={cn(
        "relative aspect-3/2 overflow-hidden rounded-md bg-stone-100",
        className,
      )}
    >
      {exists ? (
        <Image
          src={practice.image}
          alt={describe ? practice.imageAlt : ""}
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
          Image to come
        </div>
      )}
    </div>
  );
}
