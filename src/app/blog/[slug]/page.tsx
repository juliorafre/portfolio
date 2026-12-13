import type { Metadata } from "next";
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

const DEFAULT_IMAGE = absoluteUrl("/opengraph-image.png");

/** First remote image in the MDX body, used as the post's social/structured-data image. */
const getPostImage = (content: string) =>
  content.match(
    /src=["'](https:\/\/[^"']+\.(?:png|jpe?g|webp|gif))["']/i,
  )?.[1] ?? DEFAULT_IMAGE;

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
  const image = getPostImage(content);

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
      images: [{ url: image, alt: post.title }],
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
    image: getPostImage(content),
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
    <article className="mx-auto mt-10 w-full md:mt-6">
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
