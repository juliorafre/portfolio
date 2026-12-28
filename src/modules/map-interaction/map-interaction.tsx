"use client";

import { MapIcon, XIcon } from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import dynamic from "next/dynamic";
import { useState } from "react";
import { useCraftValue } from "@/modules/crafts/studio-value";
import "mapbox-gl/dist/mapbox-gl.css";

const Mapbox = dynamic(() => import("./mapbox"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#f0eeee]">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-neutral-300 border-t-neutral-800" />
      <p className="mt-3 text-xs font-semibold text-neutral-500 font-display">
        Loading Map...
      </p>
    </div>
  ),
});

const MapInteraction = () => {
  const duration = useCraftValue("/map-interaction");
  const [isOpen, setIsOpen] = useState(false);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const [isMapLoaded, setIsMapLoaded] = useState(false);

  const prefetchMap = () => {
    setShouldLoadMap(true);
  };

  const toggle = () => {
    setIsOpen(!isOpen);
    if (isOpen) {
      setIsMapLoaded(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="grid h-full w-full place-items-center"
        id="map-interaction-container"
      >
        <AnimatePresence initial={false} mode="popLayout">
          {!isOpen && (
            <motion.button
              className="rounded-full border border-[#C4C4C4] bg-[#f0eeee] px-4 py-2 transition-colors hover:bg-neutral-100"
              exit={{ filter: "blur(4px)" }}
              layout
              layoutId="map-interaction"
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                prefetchMap();
                toggle();
              }}
              onMouseEnter={prefetchMap}
              onTouchStart={prefetchMap}
              onFocus={prefetchMap}
              transition={{
                duration: 0.25,
                type: "spring",
                bounce: 0,
                ease: "easeInOut",
              }}
            >
              <motion.span
                animate={{ opacity: 1, transition: { delay: 0.125 } }}
                className="flex items-center gap-2 font-display"
                exit={{ opacity: 0 }}
                initial={{ opacity: 0 }}
                layout
              >
                <MapIcon size={20} /> View on Map
              </motion.span>
            </motion.button>
          )}
        </AnimatePresence>
        <AnimatePresence initial={false} mode="popLayout">
          {isOpen && (
            <motion.div
              className="relative grid h-[300px] w-[300px] place-items-center overflow-hidden rounded-3xl"
              exit={{
                opacity: 0,
              }}
              id="map-interaction"
              layout
              layoutId="map-interaction"
              transition={{
                duration,
                type: "spring",
                bounce: 0.3,
                ease: "easeInOut",
              }}
            >
              <button
                type="button"
                className="absolute top-0 right-0 z-30 mt-2 mr-2 rounded-full bg-white/70 p-2 shadow-sm backdrop-blur-sm transition-[background-color,scale] hover:bg-neutral-100 active:scale-[0.96]"
                id="button-close-map"
                aria-label="Close map"
                onClick={toggle}
              >
                <XIcon
                  aria-hidden
                  className="text-gray-500"
                  size={20}
                  strokeWidth={2}
                />
              </button>

              {/* <img src="/images/map.png" alt="map-interaction" className="w-full h-full object-cover" /> */}
              <motion.div
                exit={{
                  filter: "blur(4px)",
                }}
                className="h-full w-full"
              >
                {shouldLoadMap && (
                  <Mapbox onLoad={() => setIsMapLoaded(true)} />
                )}
              </motion.div>

              <AnimatePresence>
                {!isMapLoaded && (
                  <motion.div
                    key="loader"
                    className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#f0eeee]"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-neutral-300 border-t-neutral-800" />
                    <p className="mt-3 text-xs font-semibold text-neutral-500 font-display">
                      Loading Map...
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-0 left-0 z-10 m-2 flex h-[55px] w-[120px] flex-col rounded-xl bg-white/70 px-3 py-2 leading-none shadow-sm backdrop-blur-sm"
                exit={{ opacity: 0, y: -10 }}
                initial={{ opacity: 0, y: -10 }}
              >
                <p className="font-semibold text-[#646464] text-xs">Location</p>
                <p className="font-bold text-base">New York</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
};

export default MapInteraction;
