import { experimentMetadata } from "@/lib/seo";

export const metadata = experimentMetadata("/text-parallax");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
