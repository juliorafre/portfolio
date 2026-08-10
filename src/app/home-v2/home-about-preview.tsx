"use client";

import Image from "next/image";
import { type ReactNode, useEffect, useState } from "react";
import { AnimationOrchestrator } from "@/components/animations/animation-orchestrator";
import CustomLink from "@/components/custom-link";
import Hero from "@/components/hero";
import { RRSSLink } from "@/components/rrss-link";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { experiences } from "@/modules/about/data";
import type { NotionBook } from "@/types/notion";
import aboutImage1 from "../../../public/images/about/1.png";
import aboutImage2 from "../../../public/images/about/2.png";
import aboutImage3 from "../../../public/images/about/3.png";

const images = [aboutImage2, aboutImage3, aboutImage1];

type SectionLabelProps = {
  id: string;
  children: ReactNode;
};

// Small uppercase eyebrow: positive letter-spacing keeps the caps from crowding
const SectionLabel = ({ id, children }: SectionLabelProps) => (
  <h2
    className="font-medium text-muted-foreground text-xs uppercase tracking-[0.14em]"
    id={id}
  >
    {children}
  </h2>
);

type HomeAboutPreviewProps = {
  book: NotionBook;
};

const HomeAboutPreview = ({ book }: HomeAboutPreviewProps) => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <AnimationOrchestrator
      className="main-container flex flex-col space-y-12 py-10"
      sessionKey="homeAboutPreview"
    >
      {/* Hero — the only h1 on the page */}
      <Hero className="orchestration-element stagger-0" />

      {/* Contact */}
      <div className="orchestration-element stagger-1 flex flex-wrap items-center gap-3">
        <RRSSLink href="mailto:juliorafre@gmail.com" platform="email">
          Email
        </RRSSLink>
        <RRSSLink href="https://github.com/juliorafre" platform="rrss">
          GitHub
        </RRSSLink>
        <RRSSLink href="https://x.com/juliorafre" platform="rrss">
          X
        </RRSSLink>
        <RRSSLink
          href="https://www.linkedin.com/in/juliorafre/"
          platform="rrss"
        >
          LinkedIn
        </RRSSLink>
      </div>

      {/* About */}
      <section
        aria-labelledby="about-label"
        className="orchestration-element stagger-2 space-y-4"
      >
        <SectionLabel id="about-label">About</SectionLabel>
        <div className="max-w-[62ch] space-y-4 text-pretty leading-relaxed">
          <p className="text-base text-foreground md:text-lg">
            Born on the 16th of May, in Venezuela, I was part of the first
            generation growing up alongside computers, mobile phones, and
            advanced technology.
          </p>
          <p className="text-base text-muted-foreground">
            I craft impactful, user-centric products, focusing on seamless
            interactions and interface design. Passionate about collaboration, I
            thrive in multidisciplinary teams, always learning and innovating.
            Specializing in React, TypeScript, and modern web architectures, I
            build high-performance, scalable applications with real-time data
            and interactive UIs. Currently exploring motion design, GSAP, and
            Motion to push digital experiences further.
          </p>
        </div>
      </section>

      {/* Glimpses */}
      <section aria-label="Photos" className="orchestration-element stagger-3">
        <Carousel
          className="relative overflow-hidden rounded-xl outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
          opts={{ loop: true }}
          setApi={setApi}
        >
          <div className="pointer-events-none absolute inset-0 z-90 flex items-end justify-center">
            <div className="flex gap-x-2 py-2" aria-hidden="true">
              {Array.from({ length: count }, (_, i) => i + 1).map((pic) => (
                <span
                  className={cn(
                    "size-2 rounded-full md:size-3",
                    current === pic ? "bg-white/80" : "bg-white/40",
                  )}
                  key={pic}
                />
              ))}
            </div>
          </div>
          <CarouselContent>
            {images.map((image, index) => (
              <CarouselItem
                className="h-[200px] basis-full pr-0 pl-0 md:h-[250px]"
                key={image.src}
              >
                <div className="relative h-full w-full">
                  <Image
                    alt={`Julio in the field, photo ${index + 1}`}
                    className="absolute inset-0 size-full object-cover"
                    fill
                    placeholder="blur"
                    priority
                    sizes="(max-width: 768px) 100vw, 768px"
                    src={image}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </section>

      {/* Now */}
      <section
        aria-labelledby="now-label"
        className="orchestration-element stagger-4 space-y-2"
      >
        <SectionLabel id="now-label">Now</SectionLabel>
        <p className="text-base text-muted-foreground">
          Listening to{" "}
          <CustomLink href="https://podcasts.apple.com/us/podcast/the-pragmatic-engineer/id1769051199">
            The Pragmatic Engineer
          </CustomLink>{" "}
          by{" "}
          <span className="text-black dark:text-muted-foreground">
            Gergely Orosz
          </span>
          <br /> Reading <CustomLink href={book.url}>{book.title}</CustomLink>{" "}
          by{" "}
          <span className="text-black dark:text-muted-foreground">
            {book.author}
          </span>
        </p>
      </section>

      {/* Experience */}
      <section
        aria-labelledby="experience-label"
        className="orchestration-element stagger-5 space-y-4"
      >
        <div className="flex items-center justify-between gap-3">
          <SectionLabel id="experience-label">Experience</SectionLabel>
          <CustomLink href="https://www.linkedin.com/in/juliorafre/" showIcon>
            Find more on LinkedIn
          </CustomLink>
        </div>

        <ol className="relative">
          {experiences.map((experience, index) => {
            const hasLink = Object.hasOwn(experience, "link");
            const isCurrent = experience.yearRange.includes("Current");
            const isLast = index === experiences.length - 1;
            return (
              <li
                className="relative pb-8 pl-8 last:pb-0"
                key={experience.company}
              >
                {/* connector line to the next milestone */}
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="absolute top-3 bottom-0 left-[5.5px] w-px bg-border"
                  />
                )}
                {/* milestone dot: filled = current role, hollow = past */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-1 left-0 size-3 rounded-full ring-4 ring-background",
                    isCurrent
                      ? "bg-foreground"
                      : "border border-muted-foreground/50 bg-background",
                  )}
                />
                <p className="font-mono text-muted-foreground text-xs tabular-nums">
                  {experience.yearRange}
                </p>
                <p className="mt-1 font-semibold">
                  {experience.role}{" "}
                  <span className="font-normal text-muted-foreground">at</span>{" "}
                  {experience.company}
                </p>
                <p className="mt-1 text-pretty text-muted-foreground">
                  {experience.description}
                </p>
                {hasLink && (
                  <div className="mt-3">
                    <CustomLink href={experience.link || "#"} showIcon>
                      Read about it
                    </CustomLink>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </section>
    </AnimationOrchestrator>
  );
};

export default HomeAboutPreview;
