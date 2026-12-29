"use client";

import { usePathname } from "next/navigation";
import { ViewTransition } from "react";

// Trigger snapshots on route changes without remounting persistent layouts.
export default function PageTransition() {
  const pathname = usePathname();
  return (
    <ViewTransition key={pathname} name="route-change">
      <span aria-hidden="true" className="pointer-events-none fixed size-px" />
    </ViewTransition>
  );
}
