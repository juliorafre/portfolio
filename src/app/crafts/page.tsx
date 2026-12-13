import type { Metadata } from "next";
import { AnimationOrchestrator } from "@/components/animations/animation-orchestrator";
import ComponentItem from "@/modules/crafts/component-item";
import { craftComponents, projectsList } from "@/modules/crafts/data";
import ProjectItem from "@/modules/crafts/project-item";

export const metadata: Metadata = {
  title: "Crafts - Interactive Experiments & Code Demos",
  description:
    "Explore my interactive experiments, code demonstrations, and creative coding projects. Featuring GSAP animations, Three.js experiments, React components, and modern web development techniques.",
  keywords: [
    "interactive experiments",
    "code demos",
    "gsap experiments",
    "three.js demos",
    "react components",
    "creative coding",
    "web experiments",
    "animation demos",
    "frontend demos",
    "web development showcase",
  ],
  alternates: {
    canonical: "/crafts",
  },
  openGraph: {
    title: "Crafts - Interactive Experiments & Code Demos",
    description:
      "Explore my interactive experiments, code demonstrations, and creative coding projects.",
    type: "website",
    url: "/crafts",
  },
};

const PlaygroundPage = () => {
  return (
    <AnimationOrchestrator
      className="main-container mt-4 space-y-6"
      sessionKey="craftsPageAnimation"
    >
      <div className="orchestration-element stagger-0 w-full space-y-1 md:max-w-1/2">
        <h1 className="font-semibold text-xl">Crafts</h1>
        <p className="text-muted-foreground">
          Sharing some of my experimentals components and projects.
        </p>
      </div>
      <section className="orchestration-element stagger-1 -mx-2 grid w-[100%+0.5rem] grid-cols-1 gap-4 md:grid-cols-2 md:gap-2">
        {projectsList.map((project) => (
          <ProjectItem
            description={project.description}
            href={project.href}
            key={project.href}
            mediaSrc={project.mediaSrc}
            mediaType={project.mediaType}
            projectType={project.projectType}
            title={project.title}
            year={project.year}
          />
        ))}
      </section>
      {/* Components */}
      <section className="orchestration-element stagger-2">
        <h2 className="mb-2 font-semibold text-lg">Components</h2>
        <div className="flex w-full flex-col">
          {craftComponents.map((component) => {
            return <ComponentItem component={component} key={component.href} />;
          })}
        </div>
      </section>
    </AnimationOrchestrator>
  );
};

export default PlaygroundPage;
