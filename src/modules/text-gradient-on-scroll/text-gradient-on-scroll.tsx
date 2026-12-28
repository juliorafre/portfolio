"use client";
import gsap from "gsap";
import CustomEase from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { LenisRef } from "lenis/react";
import { ReactLenis } from "lenis/react";
import { useCallback, useEffect, useRef } from "react";
import "lenis/dist/lenis.css";
import { useCraftValue } from "@/modules/crafts/studio-value";

const text = `We don't do bosses or bureaucracy. Yeah, we've read Laloux and dig the whole teal organization thing, but we're not here to preach about it - we just know that treating people like actual
humans who can manage their own work gets better results than playing corporate politics. Everyone here has the freedom to speak their mind, and bring their whole self to work (crazy ideas and
weird jokes included). We evolve as we go because that's what smart teams do.`;

const TextGradientOnScroll = () => {
  const opacity = useCraftValue("/text-gradient-on-scroll");
  const containerRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const lenisRef = useRef<LenisRef>(null);

  const createAnimation = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(wordsRef.current, { opacity: 1 });
      return;
    }

    return gsap.fromTo(
      wordsRef.current,
      { opacity },
      {
        scrollTrigger: {
          trigger: containerRef.current,
          scrub: true,
          start: "top 40%",
          end: `+=${window.innerHeight / 1.2}`,
        },
        opacity: 1,
        ease: CustomEase.create("custom", "0.24, 0.86, 0.29, 0.9"),
        delay: 0.1,
        stagger: 0.02,
      },
    );
  }, [opacity]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const tween = createAnimation();
    let rafId: number;

    // Setup Lenis RAF
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time);
      rafId = requestAnimationFrame(update);
    }

    rafId = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(rafId);
      tween?.scrollTrigger?.kill();
      tween?.kill();
    };
  }, [createAnimation]);

  const textSplitted = text.split(" ").map((word, index) => (
    <span
      key={`${word}-${index}-${word.length}`}
      ref={(el) => {
        wordsRef.current[index] = el;
      }}
      style={{ opacity }}
    >
      {word}{" "}
    </span>
  ));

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
          <div className="col-start-2 -col-end-1 mb-[1vw] md:col-start-3 pr-6">
            <p className="w-[30vw] font-extrabold font-sans text-[#E30614] text-[32px] md:w-[22vw] md:text-5xl">
              OUR PHILOSOPHY
            </p>
          </div>
          <div
            className="col-start-2 -col-end-1 md:col-start-3 pr-6"
            ref={bodyRef}
          >
            <p className="w-full font-[Helvetica] font-black text-[#b7b7b7] text-[16px] uppercase leading-snug transition-opacity max-w-full md:text-3xl">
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

export default TextGradientOnScroll;
