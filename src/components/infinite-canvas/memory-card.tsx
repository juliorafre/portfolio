"use client";

import { XIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { memoriesData } from "@/modules/infinite-canvas/data";

const MotionImage = motion(Image);

interface MemoryCardProps {
  selectedMemory: { id: number; layoutIdPrefix: number } | null;
  resetSelectedMemory: () => void;
}

const MemoryCard = ({
  selectedMemory,
  resetSelectedMemory,
}: MemoryCardProps) => {
  const layoutId = selectedMemory
    ? `${selectedMemory.layoutIdPrefix}-memory-item-${selectedMemory.id}`
    : "memory-item";
  const memory = selectedMemory
    ? memoriesData.find((memory) => memory.id === selectedMemory.id)
    : null;

  return (
    <AnimatePresence initial={false} mode="popLayout">
      {selectedMemory && (
        <motion.div
          animate={{
            opacity: 1,
            filter: "blur(0px)",
            transition: {
              duration: 0.7,
            },
          }}
          className="absolute inset-0 z-10 flex items-center justify-center bg-neutral-200/50 backdrop-blur-sm"
          exit={{
            opacity: 0,
            filter: "blur(10px)",
          }}
          id="memory-item"
          initial={{ opacity: 0, filter: "blur(10px)" }}
        >
          <div className="perspective-distant relative flex h-full w-full flex-row items-center justify-center">
            <button
              type="button"
              className="absolute top-[var(--edge)] right-[var(--edge)] z-50 grid size-11 cursor-pointer place-items-center rounded-full bg-white shadow-sm"
              onClick={resetSelectedMemory}
            >
              <XIcon className="size-4 text-gray-500" size={20} />
              <p className="sr-only">Close</p>
            </button>

            <motion.div
              animate={{
                transform: "rotateZ(3deg) rotateX(0deg) translateY(0%)",
                scale: 1,
              }}
              className="relative z-20 @container grid aspect-video w-[min(92%,132dvh,1100px)] grid-cols-2 grid-rows-1 rounded-xs bg-white p-[min(1.6vw,2.2dvh,12px)] shadow-lg"
              exit={{
                transform: "rotateZ(0deg) rotateX(-50deg) translateY(200%)",
                scale: 0.5,
              }}
              id="memory-item-card"
              initial={{
                transform: "rotateZ(0deg) rotateX(50deg) translateY(-200%)",
                scale: 0.5,
              }}
              style={{
                transformOrigin: "center",
              }}
              transition={{
                duration: 0.65,
                type: "spring",
                bounce: 0.2,
              }}
            >
              <MotionImage
                alt="Infinite canvas"
                className="absolute bottom-0 left-0 z-50 block w-1/4 translate-y-[18%] pointer-events-none select-none object-contain drop-shadow-xl"
                height={300}
                layoutId={layoutId}
                src={`/images/postcards/${selectedMemory.id}/${selectedMemory.id}.png`}
                transition={{
                  type: "spring",
                  bounce: 0.2,
                }}
                width={300}
              />

              {/* Background Noise Image */}
              <div className="-z-10 absolute inset-0">
                <div
                  className="background-grid absolute inset-0 overflow-hidden"
                  style={{
                    backgroundColor: "rgba(250, 241, 225, 1)",
                    backgroundPosition: "50%",
                    mixBlendMode: "overlay",
                    opacity: 0.4,
                  }}
                />
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{
                    backgroundImage: "url('images/fx/noise.avif')",
                    backgroundPosition: "50%",
                    mixBlendMode: "overlay",
                    opacity: 0.1,
                  }}
                />
              </div>
              {/* Stamp */}
              <Image
                alt="stamp"
                className="absolute top-0 right-0 z-50 m-[1.5cqw] block w-[14%] rotate-z-[4deg] select-none object-contain drop-shadow-xl"
                height={500}
                src={`/images/postcards/${selectedMemory.id}/stamp.png`}
                width={500}
              />

              {/* Lines */}
              <Image
                alt="lines"
                className="absolute top-0 right-0 z-50 m-[0.75cqw] block w-[12%] translate-x-[-65%] translate-y-[20%] select-none object-contain drop-shadow-xl"
                height={500}
                src={"/images/postcards/common/lines.png"}
                width={500}
              />

              {/* Image */}
              <div className="size-full select-none overflow-hidden rounded">
                <Image
                  alt={`${memory?.subject}`}
                  blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGMAAQAABQABDQottAAAAABJRU5ErkJggg=="
                  className="size-full object-cover object-center"
                  height={1000}
                  placeholder="blur"
                  src={`/images/postcards/${selectedMemory.id}/image.jpeg`}
                  width={1000}
                />
              </div>
              <div className="z-90 grid grid-cols-[68%_1fr] grid-rows-[42%_1fr] overflow-hidden px-[1.6cqw] pb-[1.6cqw]">
                <div className="w-full font-bold font-kalam text-[clamp(8px,2.3cqw,16px)] leading-tight text-stone-800">
                  <div className="flex flex-row justify-between">
                    <p>Nr° {selectedMemory.id}</p>
                  </div>
                  <div className="flex flex-row justify-between gap-[0.5cqw] border-black border-t">
                    <p>{memory?.place}</p>
                    <p>{memory?.month}</p>
                  </div>
                  <div className="border-black border-t last:border-b">
                    <p>{memory?.subtitle}</p>
                  </div>
                </div>
                <div className="relative col-span-2 col-start-1 row-start-2">
                  <Image
                    alt="lines-2"
                    className="absolute top-0 right-0 z-50 block w-full select-none object-contain drop-shadow-xl"
                    height={600}
                    src={"/images/postcards/common/lines-2.png"}
                    width={600}
                  />
                  <p className="mt-[0.5cqw] font-kalam text-[clamp(9px,2.8cqw,18px)] leading-[1.45]">
                    {memory?.comment}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
export default MemoryCard;
