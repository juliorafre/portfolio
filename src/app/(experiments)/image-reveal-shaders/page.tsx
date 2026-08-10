"use client";

import { Canvas } from "@react-three/fiber";
import { animate } from "motion";
import { useMotionValue, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import RevealImage from "@/components/image-reveal-threejs/image-reveal-material";

const ImageRevealShadersPage = () => {
  const [isRevealed, setIsRevealed] = useState(true);
  const revealProgress = useMotionValue(0);
  const prefersReducedMotion = useReducedMotion();

  const handleReveal = () => {
    animate(revealProgress, isRevealed ? 0 : 1, {
      duration: prefersReducedMotion ? 0 : 1.5,
      ease: "easeInOut",
    });
    setIsRevealed(!isRevealed);
  };

  return (
    <div className="main-container">
      <div className="relative flex items-center justify-center">
        <div className="absolute top-0 left-0 size-[400px] bg-green-300" />
        {prefersReducedMotion ? (
          <Image
            alt="example"
            className="absolute top-0 left-0 z-10 size-[300px] object-cover"
            src="/images/example.png"
            width={300}
            height={300}
          />
        ) : (
          <Canvas
            className="absolute top-0 left-0 z-10"
            style={{ width: "300px", height: "300px" }}
          >
            <RevealImage
              imageTexture="/images/example.png"
              revealProgress={revealProgress}
            />
          </Canvas>
        )}
      </div>
      <div className="-translate-x-1/2 absolute bottom-7 left-1/2 z-50 flex items-center gap-4 text-nowrap max-sm:bottom-44">
        <button
          type="button"
          className="rounded-md bg-neutral-800 px-4 py-2 text-sm text-white transition-[background-color,scale] hover:bg-neutral-700 active:scale-[0.96]"
          onClick={handleReveal}
        >
          Show/hide
        </button>
      </div>
    </div>
  );
};

export default ImageRevealShadersPage;
