import { experimentMetadata } from "@/lib/seo";

export const metadata = experimentMetadata("/download-wallpaper");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
