import React from "react";
import { montserratAlternates } from "@/app/font";
import Image from "next/image";
import stack from "@/public/Stack.svg";
import globe from "@/public/GlobeSimple.svg";
import flag from "@/public/Flag.svg";

const Activities: React.FC = () => {
  return (
    <section
      className={` max-w-[1512px] mx-auto flex items-center justify-center  py-1 sm:py-0 lg:py-4  text-[#1E1E1E]`}
    >
      <div className="flex flex-col lg:flex-row justify-start sm:justify-center lg:justify-start gap-8 px-4">
        <div className="w-full md:w-[350px] ">
          <div className="flex items-center justify-start sm:justify-center lg:justify-start gap-2 ">
            <Image src={stack} alt="Stack Icon" width={32} height={32} />
            <h3
              className={`${montserratAlternates.className} text-lg font-semibold`}
            >
              100K+ Models
            </h3>
          </div>
          <p className="text-xl text-start sm:text-center lg:text-start">
            Access our vast library of community-created 3D models, from
            practical tools to artistic creations.
          </p>
        </div>
        <div className="border border-gradient-r from-black to-gray-500 hidden lg:block"></div>
        <div className="w-full md:w-[350px]">
          <div className="flex items-center justify-start sm:justify-center lg:justify-start gap-2 ">
            <Image
              src={globe}
              alt="Globe Icon"
              width={32}
              height={32}
            />
            <h3
              className={`${montserratAlternates.className} text-lg font-semibold`}
            >
              Active Community
            </h3>
          </div>
          <p className="text-xl text-start sm:text-center lg:text-start">
            Join thousands of makers who share tips, provide feedback, and
            collaborate on projects.
          </p>
        </div>
        <div className=" border border-gradient-r from-black to-gray-500 hidden lg:block"></div>
        <div className="w-full md:w-[350px]">
          <div className="flex items-center justify-start sm:justify-center lg:justify-start gap-2 ">
            <Image src={flag} alt="Flag Icon" width={32} height={32} />
            <h3
              className={`${montserratAlternates.className} text-lg font-semibold`}
            >
              Free to Use
            </h3>
          </div>
          <p className="text-xl text-start sm:text-center lg:text-start">
            Most models are free to download, with optional premium features for
            power users.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Activities;
