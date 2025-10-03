import Link from "next/link";
import Pill from "../Pill";
import { ModelCardProps } from "@/app/types";
import placeholderImg from "@/public/about-hero.svg";
import Image from "next/image";
import { Heart } from "lucide-react";
import { montserratAlternates } from "@/app/font";

export default function ModelCard({ model }: ModelCardProps) {
  return (
    <Link
      href={`/3d-models/${model.id}`}
      className="block group hover:shadow-[0_5px_12px_rgba(0,0,0,0.1)] hover:-translate-y-[3px] transition-all"
      aria-labelledby={`model-${model.id}-title`}
    >
      <div
        className={`overflow-hidden transition-shadow bg-white rounded-lg shadow-md hover:shadow-lg text-[#1E1E1E]`}
        role="article"
      >
        <div className="relative aspect-square">
          <Image
            src={placeholderImg}
            alt={model.name}
            className="absolute inset-0 object-cover w-full h-full"
            width={350}
            height={350}
          />
        </div>
        <div className="p-4">
          <div className="flex justify-between min-h-[2.5rem]">
            <h2
              id={`model-${model.id}-title`}
              className={`${montserratAlternates.className} text-xl font-bold line-clamp-2`}
            >
              {model.name}
            </h2>
          </div>
          <p className="text-[18px] line-clamp-2 min-h-[2.5rem] leading-[1.25rem]">
            {model.description}
          </p>
          <div className="mt-2">
            <Pill>{model.category.toLocaleUpperCase()}</Pill>
          </div>
          <div
            className="flex items-center mt-2 "
            aria-label={`${model.likes} likes`}
          >
            <Heart className="w-5 h-5 mr-1 text-[#A1A1A1]" aria-hidden="true" />
            <span className="text-sm text-[#A1A1A1]">{model.likes}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
