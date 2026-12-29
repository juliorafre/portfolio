"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, ViewTransition } from "react";
import MobilePageTransition from "./mobile-page-transition";

export default function PageTransition() {
  const pathname = usePathname();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    // The marker triggers native snapshots even if their CSS animations are off.
    const desktop = window.matchMedia(
      "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const root = document.documentElement;
    function sync() {
      const active =
        desktop.matches &&
        CSS.supports("view-transition-name: match-element") &&
        CSS.supports("view-transition-class: rise");
      root.toggleAttribute("data-page-transitions", active);
      root.style.viewTransitionName = active ? "portfolio-page" : "";
      setEnabled(active);
    }
    sync();
    desktop.addEventListener("change", sync);
    return () => {
      desktop.removeEventListener("change", sync);
      root.removeAttribute("data-page-transitions");
      root.style.viewTransitionName = "";
    };
  }, []);

  if (!enabled) return <MobilePageTransition pathname={pathname} />;
  return (
    <ViewTransition key={pathname} name="route-change">
      <span aria-hidden="true" className="pointer-events-none fixed size-px" />
    </ViewTransition>
  );
}
