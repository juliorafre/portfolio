import type { Metadata } from "next";
import { siteConfig } from "@/app/siteConfig";

/** Production serves `www`; the apex 308-redirects to it, so every absolute URL must use this host. */
export const SITE_URL = siteConfig.url;

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const SOCIAL_PROFILES = {
  GitHub: "https://github.com/juliorafre",
  X: "https://x.com/juliorafre",
  LinkedIn: "https://www.linkedin.com/in/juliorafre/",
} as const;

export const AUTHOR = {
  name: "Julio Ramirez",
  alternateName: "Julio Ramirez De Freitas",
  handle: "@juliorafre",
  jobTitle: "Software Engineer",
  email: "juliorafre@gmail.com",
  location: "Santiago, Chile",
  summary:
    "Software Engineer focused on frontend web, based in Santiago, Chile. Builds performant, interactive products with React, TypeScript and Next.js, and explores motion design with GSAP, Motion and Three.js.",
  sameAs: Object.values(SOCIAL_PROFILES),
  knowsAbout: [
    "Frontend Development",
    "React",
    "TypeScript",
    "Next.js",
    "GSAP",
    "Motion",
    "Three.js",
    "Motion Design",
    "Interaction Design",
  ],
} as const;

export const absoluteUrl = (path = "/") => new URL(path, SITE_URL).toString();

type Experiment = {
  title: string;
  description: string;
  tags: readonly string[];
  isIndexable?: boolean;
};

export const experiments = {
  "/thermal-heatmap": {
    title: "Thermal Heatmap",
    description:
      "An interactive SVG heatmap on the Kyoki wordmark. Edit the thermal palette, diffusion, waves, pointer response and GSAP intro.",
    tags: ["svg", "gsap", "motion"],
  },
  "/finite-canvas": {
    title: "Finite Canvas",
    description:
      "A bounded, draggable canvas of images with inertia, built with GSAP.",
    tags: ["gsap", "draggable", "canvas"],
  },
  "/infinite-canvas": {
    title: "Infinite Canvas",
    description:
      "Work-in-progress experiment: an infinite, pannable canvas of memories.",
    tags: ["canvas", "interaction"],
  },
  "/carousel-dragable": {
    title: "Carousel Dragable",
    description: "A draggable carousel with momentum, built with GSAP.",
    tags: ["gsap", "carousel", "draggable"],
  },
  "/image-preview": {
    title: "Image Preview",
    description:
      "Image preview modal with shared layout transitions, built with Motion for React.",
    tags: ["motion", "shared layout", "react"],
  },
  "/image-showcase": {
    title: "Image Showcase",
    description:
      "Sticker-style clothes reveal animation, replicating an idea by @bartek_marzec.",
    tags: ["animation", "reveal"],
  },
  "/text-parallax": {
    title: "Text Parallax",
    description: "Scroll-driven text parallax effect built with GSAP.",
    tags: ["gsap", "scroll", "parallax"],
  },
  "/text-gradient-on-scroll": {
    title: "Text Gradient On Scroll",
    description:
      "Text that fills with color as you scroll, a scroll-linked reading effect.",
    tags: ["gsap", "scroll", "typography"],
  },
  "/map-interaction": {
    title: "Map Interaction",
    description:
      "Map interaction exploration inspired by @nitishkmrk, built with Motion for React and Mapbox.",
    tags: ["motion", "mapbox"],
  },
  "/draggable-curved": {
    title: "Draggable Curved",
    description: "A curved, draggable interaction experiment built with GSAP.",
    tags: ["gsap", "draggable"],
  },
  "/button-categorization": {
    title: "Button Categorization",
    description:
      "Animated filter buttons that categorize content, built with Motion for React.",
    tags: ["motion", "filtering"],
  },
  "/streaming-text": {
    title: "Streaming Text",
    description:
      "Streaming text reveal animation, similar to AI chat responses, built with Motion for React.",
    tags: ["motion", "text animation"],
  },
  "/inertia-grid": {
    title: "Inertia Grid",
    description:
      "A grid that reacts to cursor movement with inertia, built with GSAP.",
    tags: ["gsap", "inertia", "cursor"],
  },
  "/image-reveal-shaders": {
    title: "Image Reveal Shaders",
    description:
      "Image reveal effect using custom GLSL shaders with Three.js and React Three Fiber.",
    tags: ["three.js", "glsl", "shaders"],
  },
  "/download-wallpaper": {
    title: "Download Wallpaper",
    description: "Prototype for generating downloadable wallpapers.",
    tags: ["html2canvas"],
    isIndexable: false,
  },
} as const satisfies Record<string, Experiment>;

export type ExperimentPath = keyof typeof experiments;

/** Per-route metadata for experiments, which are client pages and can't export metadata themselves. */
export const experimentMetadata = (path: ExperimentPath): Metadata => {
  const experiment: Experiment = experiments[path];
  const title = `${experiment.title} – Interactive Experiment`;

  return {
    title,
    description: experiment.description,
    keywords: [...experiment.tags, "interactive experiment", AUTHOR.name],
    alternates: { canonical: path },
    openGraph: {
      title,
      description: experiment.description,
      type: "website",
      url: path,
    },
    twitter: {
      title,
      description: experiment.description,
    },
    robots:
      experiment.isIndexable === false
        ? { index: false, follow: true }
        : undefined,
  };
};
