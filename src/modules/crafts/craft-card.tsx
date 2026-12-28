import { ArrowUpRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ProjectItemProps } from "@/modules/crafts/project-item";

/**
 * Media-first craft tile: large frame with a single-line `Title / Status Year` caption.
 */
const CraftCard = ({
  href,
  title,
  year,
  mediaType,
  mediaSrc: Media,
  featured,
  mediaAlt,
  projectType = "demo",
}: ProjectItemProps) => {
  const isLinked = href.length > 0;
  const status = projectType === "none" ? "Soon" : "Demo";

  const content = (
    <>
      <div
        className={cn(
          "relative aspect-wide overflow-hidden rounded-xl bg-neutral-100 outline outline-1 -outline-offset-1 outline-black/5 dark:bg-neutral-900 dark:outline-white/10",
          "lg:rounded-3xl",
          featured && "md:aspect-[3/1] lg:aspect-[3/2]",
        )}
      >
        {mediaType === "component" ? (
          <Media />
        ) : mediaType === "image" ? (
          <Image
            alt={mediaAlt ?? title}
            className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.02]"
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1023px) 384px, min(27vw, 472px)"
            src={Media}
          />
        ) : (
          <video
            aria-label={mediaAlt ?? title}
            autoPlay
            className="size-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.02]"
            loop
            muted
            playsInline
            preload="metadata"
            src={Media}
          />
        )}
      </div>
      <p className="mt-2.5 text-sm lg:absolute lg:bottom-4 lg:left-4 lg:mt-0 lg:flex lg:items-center lg:rounded-full lg:bg-white/95 lg:px-3 lg:py-1.5 lg:text-black lg:transition-opacity lg:motion-safe:duration-200 lg:pointer-fine:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
        <span className="text-foreground lg:font-medium lg:text-base lg:text-black">
          {title}
        </span>
        <span
          aria-hidden="true"
          className="mx-1.5 text-muted-foreground/50 lg:text-neutral-400"
        >
          /
        </span>
        <span className="text-muted-foreground tabular-nums lg:text-neutral-600">
          {status} {year}
        </span>
        {isLinked && (
          <ArrowUpRightIcon
            aria-hidden="true"
            className="ml-2 hidden lg:block"
            size={16}
          />
        )}
      </p>
    </>
  );

  if (!isLinked) {
    return <div className="group relative block">{content}</div>;
  }

  return (
    <Link
      className="group relative block rounded-xl lg:rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
      href={href}
    >
      {content}
    </Link>
  );
};

export default CraftCard;
