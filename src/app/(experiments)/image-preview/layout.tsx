import { experimentMetadata } from "@/lib/seo";

export const metadata = experimentMetadata("/image-preview");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
