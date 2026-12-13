import { experimentMetadata } from "@/lib/seo";

export const metadata = experimentMetadata("/inertia-grid");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
