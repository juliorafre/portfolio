import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import BlogHeader from "@/components/blog-header";
import { getBlogPostList, loadBlogPost } from "@/lib/file-helper";
import components from "@/lib/mdx-components";
import {
  AUTHOR,
  absoluteUrl,
  PERSON_ID,
  SITE_URL,
  WEBSITE_ID,
} from "@/lib/seo";
import type { PostMetadata } from "@/types";

function getPostImage(post: PostMetadata, content: string) {
  if (post.socialImage) {
    return {
      url: absoluteUrl(post.socialImage.src),
      alt: post.socialImage.alt,
      width: 1200,
      height: 630,
    };
  }

  const src = content.match(
    /\bsrc=["']((?:https:\/\/|\/(?!\/))[^"']+\.(?:png|jpe?g|webp|gif))["']/i,
  )?.[1];
  return { url: absoluteUrl(src ?? "/opengraph-image.png"), alt: post.title };
}

export async function generateStaticParams() {
  // Evaluate this generateStaticParams function is needed?
  const posts = await getBlogPostList();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> => {
  const { slug } = await params;
  const { frontmatter, content } = await loadBlogPost(slug);
  const post = frontmatter as PostMetadata & { lastModified?: string };
  const image = getPostImage(post, content);

  return {
    title: post.title,
    description: post.abstract,
    authors: [
      {
        name: post.author,
        url: SITE_URL,
      },
    ],
    creator: post.author,
    publisher: "Julio Ramirez",
    keywords: [
      ...(post.tags || []),
      "frontend development",
      "web development",
      "julio ramirez",
      `${post.type} article`,
    ],
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.abstract,
      type: "article",
      url: `/blog/${slug}`,
      siteName: AUTHOR.name,
      locale: "en_US",
      publishedTime: post.publishedOn,
      modifiedTime: post.lastModified || post.publishedOn,
      authors: [post.author],
      section: post.type === "journal" ? "Journal" : "Blog",
      tags: post.tags,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.abstract,
      images: [image],
    },
    robots: {
      index: post.published !== false,
      follow: true,
      googleBot: {
        index: post.published !== false,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
  };
};

const BlogPostPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const { frontmatter, content } = await loadBlogPost(slug);
  const post = frontmatter as PostMetadata & { lastModified?: string };
  const {
    title,
    abstract,
    publishedOn,
    author,
    tags,
    published,
    slug: postSlug,
    type,
  } = post;

  const postUrl = absoluteUrl(`/blog/${slug}`);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${postUrl}#article`,
    url: postUrl,
    headline: title,
    description: abstract,
    image: getPostImage(post, content).url,
    datePublished: publishedOn,
    dateModified: post.lastModified || publishedOn,
    keywords: tags?.join(", "),
    articleSection: type === "journal" ? "Journal" : "Blog",
    inLanguage: "en-US",
    author: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: author,
      url: SITE_URL,
    },
    publisher: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
    mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
  };

  return (
    <article className="mx-auto w-full pt-3 md:pt-6">
      <nav
        aria-label="Article"
        className="sticky top-3 z-40 mb-9 ml-3 flex w-fit items-center gap-1 rounded-full border border-border bg-background/95 p-1 text-sm font-medium shadow-sm backdrop-blur-md md:top-6 md:ml-6"
      >
        <Link
          className="flex min-h-10 items-center gap-2 rounded-full px-3 transition-colors hover:bg-muted"
          href="/#journal-label"
        >
          <ArrowLeft aria-hidden="true" size={17} /> Journal
        </Link>
        {slug === "thermal-heatmap" && (
          <Link
            href="/thermal-heatmap"
            className="flex min-h-10 items-center gap-1 rounded-full bg-muted px-3 transition-colors hover:bg-foreground/10"
          >
            Live demo <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
        )}
      </nav>
      <script
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD structured data, not user input
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        type="application/ld+json"
      />
      {/* Header */}
      <BlogHeader
        abstract={abstract}
        author={author}
        published={published}
        publishedOn={publishedOn}
        slug={postSlug}
        tags={tags}
        title={title}
        type={type}
      />
      {/* Content */}
      <div className="post-content">
        <MDXRemote
          components={components}
          options={{ blockJS: false }}
          source={content}
        />
      </div>
    </article>
  );
};

export default BlogPostPage;
