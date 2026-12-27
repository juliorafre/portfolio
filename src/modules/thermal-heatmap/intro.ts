import gsap from "gsap";
import MorphSVGPlugin from "gsap/MorphSVGPlugin";
import type { Settings } from "./settings";
import { KYOKI_WORDMARK, ORB_END, ORB_START } from "./wordmark";

gsap.registerPlugin(MorphSVGPlugin);

// The same masked paths carry the thermal field through all three poses.
// Drive this paused timeline with the field's clock so both pause together.
export function createIntro(group: SVGGElement, settings: Settings) {
  const paths = group.querySelectorAll("path");
  const { appearance, hold, pulse, morph } = settings;
  const timeline = gsap.timeline({ paused: true });
  const orb = { scale: 0 };
  gsap.set(paths, { attr: { d: ORB_START } });
  timeline.to(orb, {
    scale: 1,
    duration: appearance,
    ease: "elastic.out(1, 0.45)",
    onUpdate: () => {
      group.setAttribute(
        "transform",
        `translate(462.5 265.5) scale(${orb.scale}) translate(-462.5 -265.5)`,
      );
    },
  });
  // A negative hold opens the wordmark during the scale spring. End the
  // pulse first so two MorphSVG tweens never write the same path at once.
  const morphStart = Math.max(0, appearance + hold);
  const pulseStart = Math.max(0, Math.min(appearance, morphStart) - 0.1);
  const length = morphStart - pulseStart;
  if (length > 0) {
    timeline.to(
      paths,
      {
        morphSVG: { shape: ORB_END, origin: "center" },
        duration: length,
        ease: (t: number) =>
          0.5 - 0.5 * Math.cos((t * length * Math.PI) / pulse),
      },
      pulseStart,
    );
  }
  paths.forEach((path, i) => {
    timeline.to(
      path,
      {
        morphSVG: { shape: KYOKI_WORDMARK[i].d, origin: "center" },
        duration: morph,
        // Let the scale spring supply the bounce during overlap.
        ease: hold < 0 ? "back.out(1.15)" : "elastic.out(1, 0.4)",
      },
      morphStart,
    );
  });
  return timeline;
}
