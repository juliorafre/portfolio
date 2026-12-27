import { HeatmapPreview } from "@/modules/thermal-heatmap/thermal-logo";
import type { ComponentItemType } from "@/types/crafts";
import type { ProjectItemProps } from "./project-item";

export const craftComponents: ComponentItemType[] = [
  {
    href: "/finite-canvas",
    text: "Finite Canvas",
    year: 2025,
    tags: ["gsap"],
  },
  {
    href: "/carousel-dragable",
    text: "Carousel Dragable",
    year: 2025,
    tags: ["gsap"],
  },
  {
    href: "/image-preview",
    text: "Image Preview",
    year: 2025,
    tags: ["motion"],
  },
  {
    href: "/text-parallax",
    text: "Text Parallax",
    year: 2025,
    tags: ["gsap"],
  },
  {
    href: "/text-gradient-on-scroll",
    text: "Text Gradient On Scroll",
    year: 2025,
    tags: ["gsap"],
  },
  {
    href: "/map-interaction",
    text: "Map Interaction",
    year: 2025,
    tags: ["motion", "mapbox"],
  },
  {
    href: "/draggable-curved",
    text: "Draggable Curved",
    year: 2025,
    tags: ["gsap"],
  },
  {
    href: "/button-categorization",
    text: "Button Categorization",
    year: 2025,
    tags: ["motion"],
  },
  {
    href: "/streaming-text",
    text: "Streaming Text",
    year: 2025,
    tags: ["motion"],
  },
  {
    href: "/inertia-grid",
    text: "Inertia Grid",
    year: 2025,
    tags: ["gsap"],
  },
];

export const projectsList: ProjectItemProps[] = [
  {
    href: "/thermal-heatmap",
    title: "Thermal Heatmap",
    mediaType: "component",
    mediaSrc: HeatmapPreview,
    featured: true,
    year: 2026,
    description:
      "Explore thermal diffusion on the Kyoki wordmark. Tune the palette, waves and pointer response in real time.",
  },
  {
    href: "",
    mediaSrc:
      "https://res.cloudinary.com/juliorafrecloud/video/upload/v1754338503/Portfolio/Projects/kyoki/yyrs2vowc048omhbeawh.mp4",
    mediaType: "video",
    title: "Kyoki Lab",
    year: 2025,
    description: "More comming soon!",
    projectType: "none",
  },
  {
    href: "/infinite-canvas",
    mediaSrc:
      "https://res.cloudinary.com/juliorafrecloud/video/upload/v1752466875/Portfolio/Projects/infinite-canvas/kourhsbylemkpk11gxi0.mp4",
    mediaType: "video",
    title: "Infinite Canvas",
    year: 2025,
    description: "WIP experiment. An infinite canvas of memories.",
  },
  {
    href: "/image-showcase",
    mediaSrc: "/images/projects/showcase.png",
    mediaType: "image",
    title: "Image Showcase",
    year: 2025,
    description:
      "Small experiment replicating the sticker clothes reveal animation by @bartek_marzec.",
  },
  {
    href: "/map-interaction",
    mediaSrc:
      "https://res.cloudinary.com/juliorafrecloud/video/upload/v1740954577/hpsdmhwpeau1xz7jyrmx.mp4",
    mediaType: "video",
    title: "Map Interaction",
    year: 2025,
    description:
      "Inspired by the work of @nitishkmrk and built with motion-react and mapbox.",
  },
];
