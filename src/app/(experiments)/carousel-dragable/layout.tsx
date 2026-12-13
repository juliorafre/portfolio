import { experimentMetadata } from "@/lib/seo";

export const metadata = experimentMetadata("/carousel-dragable");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
