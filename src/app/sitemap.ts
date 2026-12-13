import type { MetadataRoute } from "next";
import { getBlogPostList } from "@/lib/file-helper";
import { absoluteUrl, type ExperimentPath, experiments } from "@/lib/seo";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogPosts = await getBlogPostList();
  const latestPostDate = blogPosts[0]
    ? new Date(blogPosts[0].publishedOn)
    : new Date();

  const home: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: latestPostDate,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];

  const posts: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: new Date(post.publishedOn),
    changeFrequency: "yearly",
    priority: 0.8,
  }));

  const experimentEntries: MetadataRoute.Sitemap = (
    Object.keys(experiments) as ExperimentPath[]
  )
    .filter((path) => !("isIndexable" in experiments[path]))
    .map((path) => ({
      url: absoluteUrl(path),
      changeFrequency: "yearly",
      priority: 0.6,
    }));

  return [...home, ...posts, ...experimentEntries];
}
