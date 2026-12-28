"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import CustomEase from "gsap/CustomEase";
import { Observer } from "gsap/Observer";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState } from "react";
import InfiniteVeil from "./infinite-veil";
import MemoryCard from "./memory-card";
import MemoryGrid from "./memory-grid";

gsap.registerPlugin(useGSAP, Observer, CustomEase, ScrollTrigger);

interface MemoryCardProps {
  id: number;
  layoutIdPrefix: number;
}

const InfiniteCanvas = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedMemory, setSelectedMemory] = useState<MemoryCardProps | null>(
    null,
  );

  const handleMemoryClick = ({ id, layoutIdPrefix }: MemoryCardProps) => {
    setSelectedMemory({ id, layoutIdPrefix });
  };

  const resetSelectedMemory = () => {
    setSelectedMemory(null);
  };

  /* ----------------------------------------------------------------------------- */
  /* GSAP IMPLEMENTATION */
  /* ----------------------------------------------------------------------------- */
  useGSAP(
    () => {
      const container = document.querySelector(".infinite-wrapper");
      const wrapper = document.querySelector("#infinite-canvas");
      const images = document.querySelectorAll(".image-wrapper");

      let ObserverInstance = null;
      let resize: ResizeObserver | undefined;

      if (container && wrapper && images) {
        gsap.fromTo(
          images,
          {
            opacity: 0,
            scale: 0.8,
          },
          {
            duration: 1,
            opacity: 1,
            scale: 1,
            ease: "elastic.out(1,1.5)",
            delay: 1,
            stagger: {
              amount: 1.4,
              grid: [12, 10],
              from: "start",
            },
          },
        );

        // Add mouseover to images
        images.forEach((image) => {
          const onMouseOver = () =>
            gsap.to(image, {
              scale: 1.2,
              duration: 0.65,
              ease: "elastic.out(1, 0.75)",
            });
          const onMouseOut = () =>
            gsap.to(image, {
              scale: 1,
              duration: 0.65,
              ease: "elastic.out(1, 0.75)",
            });
          image.addEventListener("mouseover", onMouseOver);
          image.addEventListener("mouseout", onMouseOut);
        });

        // X axis
        let halfX = container.getBoundingClientRect().width / 2;
        let halfY = container.getBoundingClientRect().height / 2;
        resize = new ResizeObserver(([entry]) => {
          halfX = entry.contentRect.width / 2;
          halfY = entry.contentRect.height / 2;
          // Re-wrap a panned grid when the viewport rotates or shrinks.
          const x = Number(gsap.getProperty(container, "x"));
          const y = Number(gsap.getProperty(container, "y"));
          if (x < -halfX || y < -halfY) {
            gsap.set(container, {
              x: gsap.utils.wrap(-halfX, 0, x),
              y: gsap.utils.wrap(-halfY, 0, y),
            });
          }
        });
        resize.observe(container);
        const xTo = gsap.quickTo(container, "x", {
          duration: 2, // Will change over 1.5s
          ease: "power4", // Non-linear
          modifiers: {
            x: gsap.utils.unitize((x: number) => gsap.utils.wrap(-halfX, 0, x)),
          },
        });

        // Y axis
        const yTo = gsap.quickTo(container, "y", {
          duration: 2, // Will change over 1.5s
          ease: "power4", // Non-linear
          modifiers: {
            y: gsap.utils.unitize((y: number) => gsap.utils.wrap(-halfY, 0, y)),
          },
        });

        wrapper.addEventListener(
          "wheel",
          (e) => {
            e.preventDefault();
          },
          {
            passive: false,
          },
        );

        wrapper.addEventListener(
          "touchmove",
          (e) => {
            e.preventDefault();
          },
          {
            passive: false,
          },
        );

        wrapper.addEventListener(
          "pointermove",
          (e) => {
            e.preventDefault();
          },
          {
            passive: false,
          },
        );

        let incrX = 0,
          incrY = 0;

        // Observer to handle wheel and drag events
        ObserverInstance = Observer.create({
          target: container,
          type: "wheel,touch,pointer", // Handles wheel, touch, and drag
          dragMinimum: 5,
          onChangeX: (self) => {
            if (self.event.type === "wheel") incrX -= self.deltaX;
            else incrX += self.deltaX * 2;

            xTo(incrX); // smoothly animate to the new x position
          },
          onChangeY: (self) => {
            if (self.event.type === "wheel")
              incrY -= self.deltaY; // Update incrY based on the vertical movement
            else incrY += self.deltaY * 2;

            yTo(incrY); // Smoothly animate to the new y position
          },
        });
      }
      return () => {
        resize?.disconnect();
        if (ObserverInstance) {
          ObserverInstance.kill();
        }
      };
    },
    {
      scope: containerRef,
      revertOnUpdate: true,
    },
  );

  return (
    <div
      className="fixed inset-0 overflow-hidden overscroll-none bg-neutral-200 [--cell:max(20vw,18dvh)]"
      id="infinite-canvas"
    >
      {/* Memory Card Item */}
      <MemoryCard
        resetSelectedMemory={resetSelectedMemory}
        selectedMemory={selectedMemory}
      />

      {/* Veil - Title */}
      <InfiniteVeil />

      {/* Infinite Canvas */}
      <div
        className="infinite-wrapper grid grid-cols-2 will-change-transform"
        ref={containerRef}
        style={{
          width: "max-content",
        }}
      >
        {[1, 2, 3, 4].map((index) => {
          const isAriaHidden = index !== 1;
          return (
            <MemoryGrid
              handleMemoryClick={handleMemoryClick}
              idPrefix={index}
              isAriaHidden={isAriaHidden}
              key={index}
            />
          );
        })}
      </div>
    </div>
  );
};

export default InfiniteCanvas;
