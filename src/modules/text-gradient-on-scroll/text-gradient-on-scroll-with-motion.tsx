"use client";
import type { LenisRef } from "lenis/react";
import { ReactLenis } from "lenis/react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import "lenis/dist/lenis.css";
import { useCraftValue } from "@/modules/crafts/studio-value";

const text = `We don't do bosses or bureaucracy. Yeah, we've read Laloux and dig the whole teal organization thing, but we're not here to preach about it - we just know that treating people like actual
humans who can manage their own work gets better results than playing corporate politics. Everyone here has the freedom to speak their mind, and bring their whole self to work (crazy ideas and
weird jokes included). We evolve as we go because that's what smart teams do.`;

const TextGradientOnScrollWithMotion = () => {
  const opacity = useCraftValue("/text-gradient-on-scroll");
  const containerRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<LenisRef>(null);

  // Check if user prefers reduced motion
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: bodyRef,
    offset: ["start 55%", "end 80%"],
  });

  // Use a single state for all word visibility instead of individual states
  const [visibleIndices, setVisibleIndices] = useState<Set<number>>(new Set());

  // Memoize the words array to prevent unnecessary re-splitting
  const words = useMemo(() => text.split(" "), []);

  useEffect(() => {
    let frame: number;
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time);
      frame = requestAnimationFrame(update);
    }
    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, []);

  // Use a single event handler for all words
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // Only process animations if user doesn't prefer reduced motion
    if (!prefersReducedMotion) {
      const newVisibleIndices = new Set<number>();

      words.forEach((_, index) => {
        const triggerPoint = (index + 1) / words.length;
        if (latest >= triggerPoint) {
          newVisibleIndices.add(index);
        }
      });

      // Only update state if the visible indices have changed
      if (
        ![...newVisibleIndices].every((i) => visibleIndices.has(i)) ||
        [...visibleIndices].length !== newVisibleIndices.size
      ) {
        setVisibleIndices(newVisibleIndices);
      }
    }
  });

  // Prepare text elements with visibility based on the single state
  const textSplitted = useMemo(() => {
    return words.map((word, index) => {
      const isVisible = visibleIndices.has(index) || prefersReducedMotion;
      const triggerPoint = (index + 1) / words.length;

      return (
        <motion.span
          animate={{ opacity: isVisible ? 1 : opacity }}
          className="leading-snug"
          data-trigger={triggerPoint}
          initial={{ opacity: prefersReducedMotion ? 1 : opacity }}
          key={`${word}_${
            // biome-ignore lint/suspicious/noArrayIndexKey: TODO resolve key
            index
          }`}
          style={{
            display: "inline-block",
            marginRight: "0.25em",
          }}
          transition={{
            duration: prefersReducedMotion ? 0 : 1.2,
            ease: [0.24, 0.86, 0.29, 0.9],
          }}
        >
          {word}
        </motion.span>
      );
    });
  }, [words, visibleIndices, prefersReducedMotion, opacity]);

  return (
    <ReactLenis options={{ autoRaf: false }} ref={lenisRef} root>
      <div className="bg-white">
        <div className="grid h-[28vh] place-items-center text-sm">
          Scroll to reveal
        </div>
        <div
          className="grid grid-cols-12 bg-black py-[20vh]"
          ref={containerRef}
        >
          <div
            className="col-start-2 -col-end-1 md:col-start-3 pr-6"
            ref={bodyRef}
          >
            <h2 className="w-[30vw] text-balance font-extrabold font-sans text-[#E30614] text-[32px] md:w-[22vw] md:text-5xl">
              OUR PHILOSOPHY
            </h2>
            <p className="w-full font-[Helvetica] font-black text-[#b4b4b4] text-[16px] uppercase leading-snug transition-opacity max-w-full md:text-3xl">
              {textSplitted}
            </p>
          </div>
        </div>
        <div className="grid h-[70vh] place-items-center">
          <a
            className="underline underline-offset-4"
            href="https://darkroom.engineering/about"
          >
            Inspiration · Darkroom Engineering
          </a>
        </div>
      </div>
    </ReactLenis>
  );
};

export default TextGradientOnScrollWithMotion;
