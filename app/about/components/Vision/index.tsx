import React from "react";
import { montserratAlternates } from "@/app/font";
import Image from "next/image";
import waterMark from "@/public/watermark-logo.svg";

const Vision: React.FC = () => {
  return (
    <div className="border-t border-[#DDDDDD] px-4 md:px-10 mt-8 py-8 sm:pb-0">
      <section
        className={` max-w-[1512px] mx-auto flex flex-col items-center justify-center  py-1 sm:py-10  text-[#1E1E1E]  `}
      >
        <div className="w-full lg:w-[800px] flex flex-col gap-6">
          <h2
            className={`${montserratAlternates.className} text-3xl md:text-4xl font-bold text-gray-900`}
          >
            Our vision
          </h2>
          <p className="text-[24px] sm:text-[28px] leading-relaxed">
            At PrintForge, we believe that 3D printing is revolutionizing the
            way we create, prototype, and manufacture. Our platform serves as a
            bridge between designers and makers, enabling the sharing of
            knowledge and creativity that pushes the boundaries of what’s
            possible with 3D printing.
          </p>
          <div className="flex items-center justify-center">
            <div className="w-[245px] border border-gradient-r from-black to-gray-500"></div>
          </div>
          <p className="text-[24px] sm:text-[28px] leading-relaxed">
            Whether you’re a hobbyist looking for your next weekend project, an
            educator seeking teaching materials, or a professional designer
            wanting to share your creations, PrintForge provides the tools and
            community to support your journey in 3D printing.
          </p>
        </div>
      </section>
      <div className="hidden sm:flex items-center justify-center mb-8">
        <Image
          src={waterMark}
          alt="Watermark Logo"
          width={140}
          height={136}
        />
      </div>
    </div>
  );
};

export default Vision;
