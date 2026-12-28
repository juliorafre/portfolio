"use client";

import { CopyrightIcon } from "lucide-react";
import { usePathname } from "next/navigation";
import { isCraft } from "@/modules/crafts/studio-settings";

interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  return (
    <footer className={className}>
      <p className="text-sm text-muted-foreground">
        Like biological morph and motion.
      </p>
      <p className="mt-1 flex items-center gap-1 font-light text-muted-foreground text-sm">
        <CopyrightIcon size={14} />
        2025 Julio R. All Rights Reserved.
      </p>
    </footer>
  );
}

export default function SiteFooter() {
  const pathname = usePathname();

  // The home page places its footer inside the contact column.
  if (pathname === "/" || isCraft(pathname)) return null;

  return (
    <Footer className="row-start-3 mx-auto mt-10 mb-6 w-full max-w-3xl px-6 py-3.5 md:mb-0 md:px-0" />
  );
}
