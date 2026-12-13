import { experimentMetadata } from "@/lib/seo";

export const metadata = experimentMetadata("/finite-canvas");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
