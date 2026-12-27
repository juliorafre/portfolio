import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { cache } from "react";
import type { PostMetadata } from "@/types";

// Share reads within a render without reusing a previous build's MDX files.
export const getBlogPostList = cache(async () => {
  const fileNames = await readDirectory("/content");

  const blogPosts: PostMetadata[] = [];

  for (const fileName of fileNames) {
    const rawContent = await readFile(`/content/${fileName}`);

    const { data: frontmatter } = matter(rawContent);

    if (frontmatter.published === false) {
      continue;
    }

    const newPost: PostMetadata = {
      slug: fileName.replace(".mdx", "") as string,
      ...frontmatter,
    } as PostMetadata;

    blogPosts.push(newPost);
  }

  return blogPosts.sort((p1, p2) => (p1.publishedOn < p2.publishedOn ? 1 : -1));
});

export const loadBlogPost = cache(async (slug: string) => {
  const rawContent = await readFile(`/content/${slug}.mdx`);
  const { data: frontmatter, content } = matter(rawContent);
  return {
    frontmatter,
    content,
  };
});

export const readFile = async (localPath: string) => {
  return fs.readFile(path.join(process.cwd(), localPath), "utf8");
};

export const readDirectory = async (localPath: string) => {
  return fs.readdir(path.join(process.cwd(), localPath));
};
