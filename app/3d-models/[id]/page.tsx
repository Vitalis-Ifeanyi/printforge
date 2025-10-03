import React from "react";
import type { ParamProps } from "@/app/types";
import { getModelById } from "@/app/lib/models";
import { montserratAlternates } from "@/app/font";
import Image from "next/image";
import placeholderImg from "@/public/about-hero.svg";
import Pill from "@/app/3d-models/components/Pill";
import { Heart } from "lucide-react";
import BackButton from "./BackButton";

const DetailPage = async ({ params }: ParamProps) => {
  const { id } = await params;
  const model = await getModelById(id);
  return (
    <>
      <div className="max-w-[1192px] mx-auto flex items-center justify-end sm:px-10  text-[#1E1E1E] cursor-pointer">
        <BackButton/>
      </div>
      <div className="max-w-[1192px] mx-auto flex items-center justify-center   text-[#1E1E1E] ">
        <div className="max-w-[1192px] mx-auto  w-full flex flex-col lg:flex-row gap-8 md:gap-16  p-4 md:p-12 items-start lg:items-center ">
          <div className="rounded-lg shadow-[0_5px_12px_rgba(0,0,0,0.5)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.5)] transition-shadow duration-300 ease-in-out w-full md:w-[662px]">
            <Image
              src={placeholderImg}
              alt={model.name}
              className=" inset-0 object-cover w-full h-full"
              width={662}
              height={662}
            />
          </div>
          <div className="p-0 md:p-4 flex flex-col w-full md:w-[450px]">
            <div className="flex flex-col gap-[6px]">
              <div
                className="flex items-center mt-2 "
                aria-label={`${model.likes} likes`}
              >
                <Heart
                  className="w-5 h-5 mr-1 text-[#A1A1A1]"
                  aria-hidden="true"
                />
                <span className="text-sm text-[#A1A1A1]">{model.likes}</span>
              </div>
              <h2
                id={`model-${model.id}-title`}
                className={`${montserratAlternates.className} text-3xl font-bold line-clamp-2`}
              >
                {model.name}
              </h2>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <Pill>{model.category.toLocaleUpperCase()}</Pill>
              <Pill>Upgrade</Pill>
            </div>
            <p
              className={` mt-4 text-xl line-clamp-2 min-h-[2.5rem] leading-[1.25rem]`}
            >
              {model.description}
            </p>
            <p
              className={` text-[18px] line-clamp-2 min-h-[2.5rem] leading-[1.25rem] mt-4`}
            >
              Added on: {new Date(model.dateAdded).toLocaleDateString("en-US")}
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default DetailPage;
