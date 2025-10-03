import Image from "next/image";
import React from "react";
import { montserratAlternates } from "@/app/font";
import HeroImage from "@/public/Home-Hero.svg";
import Link from "next/link";
const HomeHero: React.FC = () => {
  return (
    <div
      className={` max-w-[1512px] mx-auto flex flex-col lg:flex-row items-center justify-center px-0 lg:px-[78px] py-2 sm:py-10 gap-6 sm:gap-10 md:gap-12 h-full lg:h-[680px]`}
    >
      <div className="flex flex-col w-full md:w-[600px] gap-4 sm:gap-6 md:gap-10  px-6 lg:px-0">
        <div className="flex flex-col gap-3 md:gap-5">
          <p className="hidden sm:flex text-[#1E1E1E] font-medium uppercase text-[16px]">
            Your go-to platform for 3D printing files
          </p>

          <h1
            className={`${montserratAlternates.className} text-[#1E1E1E] font-bold text-[32px] sm:text-[40px] md:text-[56px] leading-[40px] sm:leading-[50px] md:leading-[72px]`}
          >
            Discover what’s possible with 3D printing
          </h1>

          <p className="font-normal text-[20px] sm:text-[24px] md:text-[28px]">
            Join our community of creators and explore a vast library of
            user-submitted models.
          </p>
        </div>

        <Link href="/3d-models">
          <button className="border-2 border-black text-black px-4 sm:px-6 py-2 sm:py-3 w-fit uppercase font-semibold text-base sm:text-lg md:text-xl hover:bg-[#1E1E1E] hover:text-white transition duration-300 cursor-pointer">
            Browse Models
          </button>
        </Link>
      </div>

      <div className="flex justify-center w-full lg:w-1/2">
        <Image
          src={HeroImage}
          alt="Home Hero"
          width={627}
          height={627}
          className="w-full h-auto"
        />
      </div>
    </div>
  );
};

export default HomeHero;
