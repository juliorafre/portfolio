import { getBlogPostList, loadBlogPost } from "@/lib/file-helper";
import {
  AUTHOR,
  absoluteUrl,
  type ExperimentPath,
  experiments,
} from "@/lib/seo";
import { experiences } from "@/modules/about/data";
import type { PostMetadata } from "@/types";

const CODE_FENCE = /(```[\s\S]*?```)/g;

/** Strips MDX/JSX elements so LLM crawlers get plain markdown prose; fenced code is left untouched. */
const mdxToMarkdown = (mdx: string) =>
  mdx
    .split(CODE_FENCE)
    .map((segment) =>
      segment.startsWith("```")
        ? segment
        : segment
            .replace(/<([A-Za-z][\w.]*)\b[\s\S]*?\/>/g, "")
            .replace(/<\/[A-Za-z][\w.]*>/g, "")
            .replace(/<[A-Za-z][\w.]*(\s[^<>]*)?>/g, ""),
    )
    .join("")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

const formatDate = (date: string) => new Date(date).toISOString().slice(0, 10);

const indexableExperiments = (Object.keys(experiments) as ExperimentPath[])
  .filter((path) => !("isIndexable" in experiments[path]))
  .map((path) => ({ path, ...experiments[path] }));

const currentRole = experiences.find(({ yearRange }) =>
  yearRange.includes("Current"),
);

const header = () =>
  [
    `# ${AUTHOR.name}`,
    "",
    `> ${AUTHOR.summary}`,
    "",
    `- Full name: ${AUTHOR.alternateName}`,
    `- Role: ${AUTHOR.jobTitle}${currentRole ? ` at ${currentRole.company}` : ""}`,
    `- Location: ${AUTHOR.location}`,
    `- Expertise: ${AUTHOR.knowsAbout.join(", ")}`,
    `- Website: ${absoluteUrl("/")}`,
    `- Email: ${AUTHOR.email}`,
    ...AUTHOR.sameAs.map((url) => `- Profile: ${url}`),
  ].join("\n");

const experienceSection = () =>
  [
    "## Experience",
    "",
    ...experiences.map(
      ({ company, role, yearRange, description }) =>
        `- **${role}, ${company}** (${yearRange}): ${description}`,
    ),
  ].join("\n");

const journalSection = (posts: PostMetadata[]) =>
  [
    "## Journal",
    "",
    ...posts.map(
      ({ slug, title, abstract, publishedOn }) =>
        `- [${title}](${absoluteUrl(`/blog/${slug}`)}) (${formatDate(publishedOn)}): ${abstract}`,
    ),
  ].join("\n");

const craftsSection = () =>
  [
    "## Crafts",
    "",
    "Interactive UI and animation experiments.",
    "",
    ...indexableExperiments.map(
      ({ path, title, description }) =>
        `- [${title}](${absoluteUrl(path)}): ${description}`,
    ),
  ].join("\n");

/** Concise site index following the llms.txt proposal (https://llmstxt.org). */
export const buildLlmsTxt = async () => {
  const posts = await getBlogPostList();

  return [
    header(),
    experienceSection(),
    journalSection(posts),
    craftsSection(),
    [
      "## Optional",
      "",
      `- [Full journal content](${absoluteUrl("/llms-full.txt")}): every published post as plain markdown`,
      `- [RSS feed](${absoluteUrl("/feed.xml")})`,
    ].join("\n"),
  ].join("\n\n");
};

/** Same index plus the full text of every published post. */
export const buildLlmsFullTxt = async () => {
  const posts = await getBlogPostList();
  const fullPosts = await Promise.all(
    posts.map(async (post) => {
      const { content } = await loadBlogPost(post.slug);
      return [
        `### ${post.title}`,
        "",
        `URL: ${absoluteUrl(`/blog/${post.slug}`)}`,
        `Published: ${formatDate(post.publishedOn)}`,
        ...(post.tags?.length ? [`Tags: ${post.tags.join(", ")}`] : []),
        "",
        `> ${post.abstract}`,
        "",
        mdxToMarkdown(content),
      ].join("\n");
    }),
  );

  return [
    header(),
    experienceSection(),
    craftsSection(),
    ["## Journal posts", "", fullPosts.join("\n\n---\n\n")].join("\n"),
  ].join("\n\n");
};
