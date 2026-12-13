import { experimentMetadata } from "@/lib/seo";

export const metadata = experimentMetadata("/button-categorization");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
