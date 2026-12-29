"use client";

import { usePathname } from "next/navigation";
import { ViewTransition } from "react";

// Only the marker remounts. The root snapshot includes fixed navigation and
// the entire visible viewport, even when the document is scrolled.
export default function PageTransition() {
  const pathname = usePathname();
  return (
    <ViewTransition key={pathname} name="route-change">
      <span aria-hidden="true" className="pointer-events-none fixed size-px" />
    </ViewTransition>
  );
}
