import { experimentMetadata } from "@/lib/seo";

export const metadata = experimentMetadata("/text-gradient-on-scroll");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
