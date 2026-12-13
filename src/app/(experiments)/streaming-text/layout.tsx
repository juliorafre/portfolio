import { experimentMetadata } from "@/lib/seo";

export const metadata = experimentMetadata("/streaming-text");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
