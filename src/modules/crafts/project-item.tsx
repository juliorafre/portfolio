import Image from "next/image";
import Link from "next/link";
import type { ComponentType } from "react";
import { cn } from "@/lib";
import ProjectBadge from "./project-badge";

interface ProjectInfo {
  href: string;
  title: string;
  year: number;
  description: string;
  featured?: boolean;
  mediaAlt?: string;
  projectType?: "demo" | "none";
}

export type ProjectItemProps = ProjectInfo &
  (
    | { mediaType: "image" | "video"; mediaSrc: string }
    | { mediaType: "component"; mediaSrc: ComponentType }
  );

const ProjectItem = ({
  href,
  title,
  year,
  description,
  mediaType,
  mediaSrc: Media,
  featured,
  mediaAlt,
  projectType = "demo",
}: ProjectItemProps) => {
  const customAlt = mediaAlt || `Project ${title}`;
  const renderBadge =
    projectType !== "none" ? (
      <div className="absolute inset-0 top-0 left-0 z-30 flex h-1/4 w-full items-start justify-end bg-transparent px-3 py-3">
        <ProjectBadge type="demo" />
      </div>
    ) : null;

  return (
    <Link
      className={cn(
        "group relative flex w-full flex-col overflow-hidden rounded-3xl bg-white p-3 md:bg-transparent dark:bg-neutral-800",
        featured && "md:col-span-2",
        href.length === 0 ? "cursor-auto" : "cursor-pointer",
      )}
      href={href}
    >
      <div
        aria-hidden
        className="absolute inset-0 top-0 left-0 z-10 scale-95 transform rounded-3xl bg-white opacity-0 transition-all duration-150 ease-out group-hover:scale-100 group-hover:opacity-100 dark:bg-neutral-800"
      />
      <div
        className={cn(
          "relative z-20 order-1 aspect-wide overflow-hidden rounded-2xl border bg-neutral-100",
          featured && "md:aspect-[3/1]",
        )}
      >
        {renderBadge}
        {mediaType === "component" ? (
          <Media />
        ) : mediaType === "image" ? (
          <Image
            alt={customAlt}
            className="object-cover"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            src={Media}
          />
        ) : (
          <video
            autoPlay
            className="overflow size-full object-cover object-center"
            loop
            muted
            playsInline
            src={Media}
          />
        )}
      </div>
      <div className="z-20 order-2 px-2 pt-2">
        <div className="order-2 grid grid-cols-[1fr_auto] items-center gap-x-3">
          <p className="font-medium text-base">{title}</p>
          <p className="text-muted-foreground">{year}</p>
        </div>
        <p className="order-3 mb-1 text-muted-foreground text-sm">
          {description}
        </p>
      </div>
    </Link>
  );
};

export default ProjectItem;
