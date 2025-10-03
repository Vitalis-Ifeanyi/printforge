import React from 'react';
import { montserratAlternates } from "@/app/font";
import { ModelGridProps, Model } from '@/app/types';
import ModelCard from '../ModelCard';


const ModalGrid = ({title, models}: ModelGridProps) => {
  return (
    <>
    <div className={`  py-8 max-w-[1212px] mx-auto   text-[#1E1E1E]  `}>
      <h1
        className={`${montserratAlternates.className} mb-8 text-3xl font-bold`}
      >
        {title}
      </h1>
      <div
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        role="region"
        aria-label="3D Models Gallery"
      >
        {models.map((model: Model) => (
          <ModelCard key={model.id} model={model} />
        ))}
      </div>
    </div>
      
    </>
  );
}

export default ModalGrid;
