"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import CraftStudio from "@/modules/crafts/studio";
import { isCraft } from "@/modules/crafts/studio-settings";

export default function Layout({ children }: { children: ReactNode }) {
  const path = usePathname();
  if (!isCraft(path)) return children;
  return (
    <CraftStudio key={path} path={path}>
      {children}
    </CraftStudio>
  );
}
