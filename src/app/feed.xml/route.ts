import { getBlogPostList } from "@/lib/file-helper";
import { AUTHOR, SITE_URL } from "@/lib/seo";

const FEED_TITLE = "Julio Ramirez Journal";
const FEED_DESCRIPTION =
  "Sharing my interests, experiments and thoughts on technology, design and art.";

export const revalidate = 3600;

const escapeXml = (unsafe: string): string =>
  unsafe.replace(/[<>&'"]/g, (char) => {
    switch (char) {
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case "&":
        return "&amp;";
      case "'":
        return "&apos;";
      case '"':
        return "&quot;";
      default:
        return char;
    }
  });

export async function GET(): Promise<Response> {
  const posts = await getBlogPostList();

  const items = posts
    .map(
      (post) => `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${SITE_URL}/blog/${post.slug}</link>
      <guid isPermaLink="true">${SITE_URL}/blog/${post.slug}</guid>
      <description>${escapeXml(post.abstract)}</description>
      <author>${AUTHOR.email} (${escapeXml(post.author)})</author>
      <pubDate>${new Date(post.publishedOn).toUTCString()}</pubDate>
      ${(post.tags || []).map((tag) => `<category>${escapeXml(tag)}</category>`).join("")}
    </item>`,
    )
    .join("\n");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(FEED_TITLE)}</title>
    <link>${SITE_URL}/blog</link>
    <description>${escapeXml(FEED_DESCRIPTION)}</description>
    <language>en-US</language>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
