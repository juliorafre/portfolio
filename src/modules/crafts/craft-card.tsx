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
          featured && "md:aspect-[3/1]",
        )}
      >
        {mediaType === "component" ? (
          <Media />
        ) : mediaType === "image" ? (
          <Image
            alt={mediaAlt ?? title}
            className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.02]"
            fill
            sizes="(max-width: 768px) 100vw, 384px"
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
      <p className="mt-2.5 text-sm">
        <span className="text-foreground">{title}</span>
        <span aria-hidden="true" className="mx-1.5 text-muted-foreground/50">
          /
        </span>
        <span className="text-muted-foreground tabular-nums">
          {status} {year}
        </span>
      </p>
    </>
  );

  if (!isLinked) {
    return <div className="group block">{content}</div>;
  }

  return (
    <Link
      className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
      href={href}
    >
      {content}
    </Link>
  );
};

export default CraftCard;
