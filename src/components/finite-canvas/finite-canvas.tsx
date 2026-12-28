"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Draggable from "gsap/Draggable";
import InertiaPlugin from "gsap/InertiaPlugin";
import { useRef } from "react";
import { useCraftValueRef } from "@/modules/crafts/studio-value";
import Product from "./product";

gsap.registerPlugin(Draggable, InertiaPlugin);

const columns = Array.from({ length: 12 }, (_, i) => ({ id: `col-${i}` }));

const images = [
  {
    id: "img-1",
    src: "/images/crafts/palmer-canvas/img-1.png",
  },
  {
    id: "img-2",
    src: "/images/crafts/palmer-canvas/img-2.png",
  },
  {
    id: "img-3",
    src: "/images/crafts/palmer-canvas/img-3.png",
  },
  {
    id: "img-4",
    src: "/images/crafts/palmer-canvas/img-4.png",
  },
  {
    id: "img-5",
    src: "/images/crafts/palmer-canvas/img-5.png",
  },
  {
    id: "img-6",
    src: "/images/crafts/palmer-canvas/img-6.png",
  },
  {
    id: "img-7",
    src: "/images/crafts/palmer-canvas/img-7.png",
  },
];

const FiniteCanvas = () => {
  const speed = useCraftValueRef("/finite-canvas");
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!gridRef.current || !containerRef.current) return;
      const viewport = containerRef.current;

      const grid = gridRef.current;
      const products = grid.querySelectorAll(".product");
      let draggableInstance: Draggable | null = null;
      let observerGridInstance: IntersectionObserver | null = null;

      const centerGrid = () => {
        const gridWidth = grid.offsetWidth;
        const gridHeight = grid.offsetHeight;
        const windowWidth = viewport.clientWidth;
        const windowHeight = viewport.clientHeight;

        const centerX = (windowWidth - gridWidth) / 2;
        const centerY = (windowHeight - gridHeight) / 2;

        gsap.set(grid, { x: centerX, y: centerY });
      };

      const getBounds = () => ({
        minX: viewport.clientWidth - grid.offsetWidth - 200,
        maxX: 200,
        minY: viewport.clientHeight - grid.offsetHeight - 100,
        maxY: 100,
      });
      const resize = new ResizeObserver(() => {
        if (draggableInstance) draggableInstance.applyBounds(getBounds());
        else centerGrid();
      });
      resize.observe(viewport);

      const setDraggable = () => {
        return Draggable.create(grid, {
          type: "x,y",
          bounds: getBounds(),
          inertia: true,
          allowEventDefault: false,
          edgeResistance: 0.9,
        })[0];
      };

      const eventWheel = (e: WheelEvent) => {
        e.preventDefault();

        const deltaX = -e.deltaX * speed.current;
        const deltaY = -e.deltaY * speed.current;

        const currentX = gsap.getProperty(grid, "x") as number;
        const currentY = gsap.getProperty(grid, "y") as number;

        const newX = (currentX + deltaX) as number;
        const newY = (currentY + deltaY) as number;

        const bounds = getBounds();
        const clampedX = Math.max(bounds.minX, Math.min(bounds.maxX, newX));
        const clampedY = Math.max(bounds.minY, Math.min(bounds.maxY, newY));

        gsap.to(grid, {
          x: clampedX,
          y: clampedY,
          duration: 0.3,
          ease: "power3.out",
        });
      };

      const observerGrid = () => {
        return new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                gsap.to(entry.target, {
                  scale: 1,
                  opacity: 1,
                  duration: 0.5,
                  ease: "power2.out",
                });
              } else {
                gsap.to(entry.target, {
                  opacity: 0,
                  scale: 0.5,
                  duration: 0.5,
                  ease: "power2.in",
                });
              }
            });
          },
          { root: null, threshold: 0.1 },
        );
      };

      const intro = () => {
        centerGrid();
        const timeline = gsap.timeline();
        timeline.set(grid, { scale: 0.7 });
        timeline.set(".product", {
          scale: 0.5,
          opacity: 0,
        });
        timeline.to(".product", {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          stagger: {
            amount: 1.2,
            from: "random",
          },
        });
        timeline.to(grid, {
          scale: 1,
          duration: 1.2,
          ease: "power3.inOut",
          onComplete: () => {
            draggableInstance = setDraggable();
            viewport.addEventListener("wheel", eventWheel, {
              passive: false,
            });
            observerGridInstance = observerGrid();
            products.forEach((product) => {
              if (observerGridInstance) observerGridInstance.observe(product);
            });
          },
        });
      };

      intro();

      return () => {
        resize.disconnect();
        draggableInstance?.kill();
        viewport.removeEventListener("wheel", eventWheel);
        if (observerGridInstance) {
          observerGridInstance.disconnect();
        }
      };
    },
    {
      scope: containerRef,
      dependencies: [gridRef],
    },
  );

  return (
    <div
      ref={containerRef}
      id="container"
      className="absolute inset-0 overflow-hidden bg-white"
    >
      <div
        ref={gridRef}
        id="grid"
        className="absolute scale-70 z-10 flex gap-[10vw] md:gap-[5vw] cursor-grab bg-white"
      >
        {columns.map((column) => {
          return (
            <div
              key={column.id}
              id="column"
              className="flex flex-col gap-[10vw] md:gap-[5vw] even:mt-[10vw]"
            >
              {images.map((image) => (
                <Product key={image.id} imageSrc={image.src} />
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FiniteCanvas;
