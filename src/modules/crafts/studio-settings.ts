import type { ExperimentPath } from "@/lib/seo";

interface CraftSettings {
  hint: string;
  label: string;
  initial: number;
  min: number;
  max: number;
  step: number;
}

export const settings = {
  "/infinite-canvas": {
    hint: "Choose Explore, then drag in any direction. Select a photo to see the memory.",
    label: "Pan speed",
    initial: 2,
    min: 0.5,
    max: 4,
    step: 0.1,
  },
  "/finite-canvas": {
    hint: "Drag or scroll across the collection. Release to let the grid glide to a stop.",
    label: "Wheel speed",
    initial: 7,
    min: 1,
    max: 12,
    step: 1,
  },
  "/image-showcase": {
    hint: "Replay the sticker reveal to see how the pieces land at different angles.",
    label: "Card size",
    initial: 100,
    min: 50,
    max: 130,
    step: 5,
  },
  "/image-preview": {
    hint: "Select a print to enlarge it. Press Escape or tap the close button to return.",
    label: "Duration (s)",
    initial: 0.4,
    min: 0.1,
    max: 1.5,
    step: 0.05,
  },
  "/map-interaction": {
    hint: "Open the location, pan around New York and close the map to reverse the transition.",
    label: "Open time (s)",
    initial: 0.45,
    min: 0.1,
    max: 1.5,
    step: 0.05,
  },
  "/carousel-dragable": {
    hint: "Drag the icons sideways. A faster swipe tilts them further before they settle.",
    label: "Tilt",
    initial: 1,
    min: 0,
    max: 3,
    step: 0.1,
  },
  "/button-categorization": {
    hint: "Watch the badge move from idle to analyzing to its final category. Adjust the time between states.",
    label: "Interval (s)",
    initial: 3,
    min: 1,
    max: 6,
    step: 0.5,
  },
  "/streaming-text": {
    hint: "Press Start to compare incoming text with the animated version. Adjust how much arrives at once.",
    label: "Chunk size",
    initial: 50,
    min: 5,
    max: 100,
    step: 5,
  },
  "/text-parallax": {
    hint: "Scroll down and back up to move the rows in opposite directions.",
    label: "Travel (px)",
    initial: 150,
    min: 30,
    max: 300,
    step: 10,
  },
  "/text-gradient-on-scroll": {
    hint: "Choose Motion or GSAP, then scroll to reveal each word. Adjust the brightness of the text before it appears.",
    label: "Initial opacity",
    initial: 0.33,
    min: 0.05,
    max: 0.8,
    step: 0.01,
  },
  "/draggable-curved": {
    hint: "Drag the list up or down to spin through the collection of furniture.",
    label: "Sensitivity",
    initial: 1,
    min: 0.2,
    max: 3,
    step: 0.1,
  },
  "/inertia-grid": {
    hint: "Sweep the pointer across the photos. The faster you move, the further they fly.",
    label: "Inertia",
    initial: 40,
    min: 5,
    max: 80,
    step: 5,
  },
} satisfies Partial<Record<ExperimentPath, CraftSettings>>;

export type CraftPath = keyof typeof settings;

export function isCraft(path: string): path is CraftPath {
  return Object.hasOwn(settings, path);
}
