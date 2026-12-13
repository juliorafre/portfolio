import { experimentMetadata } from "@/lib/seo";

export const metadata = experimentMetadata("/draggable-curved");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
