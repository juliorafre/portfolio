import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { AnimationOrchestrator } from "@/components/animations/animation-orchestrator";
import CustomLink from "@/components/custom-link";
import Hero from "@/components/hero";
import HomeContact from "@/components/home-contact";
import { EmailPill, RRSSLink } from "@/components/rrss-link";
import { getBlogPostList } from "@/lib/file-helper";
import {
  AUTHOR,
  absoluteUrl,
  PERSON_ID,
  SITE_URL,
  SOCIAL_PROFILES,
  WEBSITE_ID,
} from "@/lib/seo";
import { experiences } from "@/modules/about/data";
import CraftCard from "@/modules/crafts/craft-card";
import { craftComponents, projectsList } from "@/modules/crafts/data";
import { getReadingBooks } from "./blog/actions";
import styles from "./home.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/", type: "profile" },
};

const currentRole = experiences.find(({ yearRange }) =>
  yearRange.includes("Current"),
);

const profileJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: AUTHOR.name,
      inLanguage: "en-US",
      publisher: { "@id": PERSON_ID },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: AUTHOR.name,
      alternateName: AUTHOR.alternateName,
      url: SITE_URL,
      image: absoluteUrl("/opengraph-image.png"),
      jobTitle: AUTHOR.jobTitle,
      description: AUTHOR.summary,
      email: `mailto:${AUTHOR.email}`,
      homeLocation: {
        "@type": "Place",
        name: AUTHOR.location,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Santiago",
          addressCountry: "CL",
        },
      },
      ...(currentRole && {
        worksFor: { "@type": "Organization", name: currentRole.company },
      }),
      sameAs: AUTHOR.sameAs,
      knowsAbout: AUTHOR.knowsAbout,
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: `${AUTHOR.name} – ${AUTHOR.jobTitle}`,
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: { "@id": PERSON_ID },
      inLanguage: "en-US",
    },
  ],
};

const rowClassName =
  "-mx-2 flex items-baseline justify-between gap-4 rounded-md px-2 py-2 transition-colors duration-150 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-foreground dark:hover:bg-neutral-900";

const staticRowClassName =
  "-mx-2 flex items-baseline justify-between gap-4 px-2 py-2";

const formatMonthYear = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

type SectionProps = {
  id: string;
  title: string;
  className: string;
  children: ReactNode;
};

const Section = ({ id, title, className, children }: SectionProps) => (
  <section aria-labelledby={id} className={className}>
    <h2 className="mb-4 font-medium text-muted-foreground text-sm" id={id}>
      {title}
    </h2>
    {children}
  </section>
);

export default async function Home() {
  const [listOfBooks, blogPosts] = await Promise.all([
    getReadingBooks(),
    getBlogPostList(),
  ]);
  const bookReading = listOfBooks[0];

  return (
    <AnimationOrchestrator
      className={`main-container flex flex-col gap-14 pt-10 pb-0 ${styles.home}`}
      sessionKey="homePageAnimation"
    >
      <script
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD structured data, not user input
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
        type="application/ld+json"
      />
      <div className={styles.spread}>
        <div className={`flex flex-col gap-6 ${styles.sidebar}`}>
          <Hero className="orchestration-element stagger-0" />

          <div className="orchestration-element stagger-1 flex flex-wrap items-center gap-3 max-sm:gap-x-2.5">
            <EmailPill email={AUTHOR.email} />
            {Object.entries(SOCIAL_PROFILES).map(([name, href]) => (
              <RRSSLink href={href} key={name}>
                {name}
              </RRSSLink>
            ))}
          </div>

          {bookReading && (
            <p className="orchestration-element stagger-2 text-base text-muted-foreground lg:text-[clamp(0.8125rem,1.02vw,1rem)] lg:leading-relaxed">
              Listening to{" "}
              <CustomLink href="https://podcasts.apple.com/us/podcast/the-pragmatic-engineer/id1769051199">
                The Pragmatic Engineer
              </CustomLink>{" "}
              by{" "}
              <span className="text-black dark:text-muted-foreground">
                Gergely Orosz
              </span>
              <br /> Reading{" "}
              <CustomLink href={bookReading.url}>
                {bookReading.title}
              </CustomLink>{" "}
              by{" "}
              <span className="text-black dark:text-muted-foreground">
                {bookReading.author}
              </span>
            </p>
          )}
        </div>

        <Section
          className="orchestration-element stagger-3 lg:[&>h2]:sr-only"
          id="crafts-label"
          title="Crafts"
        >
          <ul className="grid grid-cols-1 gap-x-4 gap-y-8 md:grid-cols-2 lg:gap-6">
            {projectsList.map((project) => (
              <li
                className={project.featured ? "md:col-span-2" : undefined}
                key={project.title}
              >
                <CraftCard {...project} />
              </li>
            ))}
          </ul>
          <ul className="mt-8 lg:divide-y lg:divide-border lg:text-lg">
            {craftComponents.map((component) => (
              <li key={component.href}>
                <Link className={rowClassName} href={component.href}>
                  <span>{component.text}</span>
                  <span className="shrink-0 text-muted-foreground text-sm">
                    {component.tags.join(", ")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      </div>
      <div className={styles.details}>
        <div className={styles.spread}>
          <div className="flex min-w-0 flex-col gap-14 lg:col-start-2 lg:row-start-1">
            <Section
              className="orchestration-element stagger-4"
              id="journal-label"
              title="Journal"
            >
              <ul>
                {blogPosts.map(({ slug, title, publishedOn, socialImage }) => (
                  <li key={slug}>
                    <Link className={rowClassName} href={`/blog/${slug}`}>
                      <span className="lg:flex lg:items-center lg:gap-4">
                        {socialImage && (
                          <Image
                            alt=""
                            className="hidden shrink-0 rounded-md lg:block"
                            height={42}
                            src={socialImage.src}
                            width={80}
                          />
                        )}
                        <span className="text-pretty">{title}</span>
                      </span>
                      <time
                        className="shrink-0 text-muted-foreground text-sm tabular-nums"
                        dateTime={publishedOn}
                      >
                        {formatMonthYear(publishedOn)}
                      </time>
                    </Link>
                  </li>
                ))}
              </ul>
            </Section>
            <Section
              className="orchestration-element stagger-5"
              id="experience-label"
              title="Experience"
            >
              <ul>
                {experiences.map(({ company, role, yearRange, link }) => {
                  const content = (
                    <>
                      <span className="min-w-0">
                        {company}
                        <span className="ml-2 text-muted-foreground lg:ml-0 lg:block lg:text-base">
                          {role}
                        </span>
                      </span>
                      <span className="shrink-0 text-muted-foreground text-sm tabular-nums">
                        {yearRange}
                      </span>
                    </>
                  );

                  return (
                    <li key={company}>
                      {link ? (
                        <Link className={rowClassName} href={link}>
                          {content}
                        </Link>
                      ) : (
                        <div className={staticRowClassName}>{content}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </Section>
          </div>
          <HomeContact className={styles.sidebar} />
        </div>
      </div>
    </AnimationOrchestrator>
  );
}
