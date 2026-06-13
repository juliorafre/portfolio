import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import BlogHeader from "@/components/blog-header";
import { getBlogPostList, loadBlogPost } from "@/lib/file-helper";
import components from "@/lib/mdx-components";
import type { PostMetadata } from "@/types";

const SITE_URL = "https://juliorafre.com";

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
  const { frontmatter } = await loadBlogPost(slug);
  const post = frontmatter as PostMetadata & { lastModified?: string };

  return {
    title: `${post.title} • Julio Ramirez`,
    description: post.abstract,
    authors: [
      {
        name: post.author,
        url: `${SITE_URL}/about`,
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
      siteName: "Julio Ramirez Journal",
      locale: "en_US",
      publishedTime: post.publishedOn,
      modifiedTime: post.lastModified || post.publishedOn,
      authors: [post.author],
      section: post.type === "journal" ? "Journal" : "Blog",
      tags: post.tags,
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

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: abstract,
    image: `${SITE_URL}/opengraph-image.png`,
    datePublished: publishedOn,
    dateModified: post.lastModified || publishedOn,
    keywords: tags?.join(", "),
    author: {
      "@type": "Person",
      name: author,
      url: `${SITE_URL}/about`,
    },
    publisher: {
      "@type": "Person",
      name: "Julio Ramirez",
      url: SITE_URL,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${slug}`,
    },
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
