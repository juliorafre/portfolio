import type { ExperimentPath } from "@/lib/seo";

const craftPaths = [
  "/infinite-canvas",
  "/finite-canvas",
  "/image-showcase",
  "/image-preview",
  "/map-interaction",
  "/carousel-dragable",
  "/button-categorization",
  "/streaming-text",
  "/text-parallax",
  "/text-gradient-on-scroll",
  "/draggable-curved",
  "/inertia-grid",
] as const satisfies readonly ExperimentPath[];

export type CraftPath = (typeof craftPaths)[number];

export function isCraft(path: string): path is CraftPath {
  return craftPaths.some((craft) => craft === path);
}
