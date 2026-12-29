"use client";

import { usePathname } from "next/navigation";
import { isCraft } from "@/modules/crafts/paths";
import { DesktopHeader } from "./desktop-header";
import { MobileHeader } from "./mobile-header";

/** Single-page routes that already surface all content and need no navigation. */
const ROUTES_WITHOUT_HEADER = new Set(["/", "/thermal-heatmap"]);

const Header = () => {
  const pathname = usePathname();

  if (
    ROUTES_WITHOUT_HEADER.has(pathname) ||
    isCraft(pathname) ||
    pathname.startsWith("/blog/")
  ) {
    return null;
  }

  return (
    <>
      <DesktopHeader />
      <MobileHeader />
    </>
  );
};

export default Header;
