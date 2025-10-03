import React from "react";
import Form from "next/form"
import { getCategoryBySlug } from "@/app/lib/categories";
import { CategoryParamProps } from "@/app/types";
import { getModels } from "@/app/lib/models";
import ModalGrid from "../../components/ModalGrid";

const ModelByCategory = async ({ params, searchParams }: CategoryParamProps) => {

  const { categoryName } = await params;
  const category = getCategoryBySlug(categoryName);
  const models = await getModels({category:categoryName})
  const { searchTerms } =  searchParams;
  const filteredModels = searchTerms
    ? models.filter((model) =>
        model.name.toLowerCase().includes(searchTerms.toLowerCase()) ||
        model.description.toLowerCase().includes(searchTerms.toLowerCase()) 
      )
    : models;
  return (
    <>
      <div className="flex items-center justify-start md:justify-end max-w-[1212px] mx-auto">
        <Form action={`/3d-models/categories/${category.slug}`} className="search-form w-full md:w-[300px] h-[40px]">
          <input
            type="search"
            id="models-search"
            name="searchTerms"
            placeholder="Search for a model..."
            className="w-full h-[40px] rounded-3xl px-3 outline-0 border border-[#606060]"
            autoComplete="off"
          />
        </Form>
      </div>
    <div>
      <ModalGrid title={category.displayName} models={filteredModels}/>
    </div>
    </>
  );
};

export default ModelByCategory;
