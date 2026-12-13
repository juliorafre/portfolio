import { experimentMetadata } from "@/lib/seo";

export const metadata = experimentMetadata("/map-interaction");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
