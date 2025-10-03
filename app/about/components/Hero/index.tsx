import { montserratAlternates } from "@/app/font";
import Image from "next/image";
import React from "react";
import AboutHeroImage from "@/public/about-hero.svg";

const AboutHero: React.FC = () => {
  return (
    <div className="border-b border-[#DDDDDD] px-4 md:px-10 mb-8 pb-8 sm:pb-0">
      <section
        className={`max-w-[1512px] mx-auto flex items-center justify-center  py-1 sm:py-10  text-[#1E1E1E] `}
      >
        <div className=" flex flex-col lg:flex-row items-center justify-center gap-6">
          <div className="w-full lg:w-[627px] mb-8 lg:mb-0 lg:mr-12 flex justify-center">
            <Image
              src={AboutHeroImage}
              alt="3D models showcase"
              width={627}
              height={627}
              className="rounded-lg shadow-lg object-cover w-full h-auto"
            />
          </div>

          <div className="w-full lg:w-[600px] flex flex-col justify-center">
            <p className="uppercase text-xl tracking-wide  mb-2 font-medium">
              About PrintForge
            </p>
            <h1
              className={`${montserratAlternates.className} text-4xl md:text-5xl lg:text-[56px] font-bold text-gray-900 mb-6 leading-12 sm:leading-18`}
            >
              Empowering makers worldwide
            </h1>
            <p className="text-xl sm:text-[28px] mb-4 leading-8 sm:leading-9">
              Founded in 2023, PrintForge has quickly become the go-to platform
              for 3D printing enthusiasts, makers, and professional designers to
              share and discover amazing STL files for 3D printing.
            </p>
            <p className="text-xl sm:text-[28px] leading-8 sm:leading-9">
              Our mission is to foster a vibrant community where creativity
              meets technology, enabling anyone to bring their ideas to life
              through 3D printing.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutHero;
