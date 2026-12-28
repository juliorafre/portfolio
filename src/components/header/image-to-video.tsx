"use client";

import Image from "next/image";

const ImageToVideo = () => {
  return (
    <span className="relative group inline-block size-[1.5em] overflow-visible translate-y-[5px]">
      <span className="absolute inset-0 size-[1.5em] rounded-full bg-white overflow-hidden ">
        <Image
          alt="portrait"
          className="object-cover rounded-full size-full"
          height={150}
          src="/images/home/me-ditter.png"
          width={150}
        />
      </span>
    </span>
  );
};

export default ImageToVideo;
