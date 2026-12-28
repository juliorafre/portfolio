"use client";

import ImageWrapper from "@/components/image-wrapper";
import meImg from "../../../../public/images/components/image-preview/me.webp";
import robotPainImg from "../../../../public/images/components/image-preview/robot-pain.webp";

const ImagePreview = () => {
  return (
    <div className="mx-auto w-full max-w-[clamp(240px,calc(var(--available)-2px),450px)] px-6 md:max-w-4xl">
      <div className="grid grid-cols-1 place-items-center gap-8 md:grid-cols-2">
        <div className="bg-[#F5F0E4] rounded-lg shadow overflow-hidden md:block hidden">
          <ImageWrapper
            key="robot"
            alt="robot"
            containerClassName="aspect-square w-full max-w-md bg-neutral-50"
            src={robotPainImg}
            width={500}
            height={500}
            priority
            placeholder="blur"
          />
          <div className="px-4 py-2 font-instrument-serif text-neutral-600 flex items-center justify-between">
            <h3>Claude - Employee of the month</h3>
            <span>#975</span>
          </div>
        </div>
        <div className="bg-[#F5F0E4] rounded-lg shadow">
          <ImageWrapper
            key="me"
            alt="me"
            containerClassName="aspect-square w-full max-w-md bg-neutral-50"
            src={meImg}
            width={500}
            height={500}
            priority
            placeholder="blur"
          />
          <div className="px-4 py-2 flex items-center text-neutral-600 font-instrument-serif justify-between">
            <h3>Me</h3>
            <span>#865</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImagePreview;
