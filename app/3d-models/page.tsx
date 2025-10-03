import { getModels } from "@/app/lib/models";
import ModalGrid from "./components/ModalGrid";
import { ModelsPageProps } from "../types";
import Form from "next/form";

export default async function ModelsPage({ searchParams }: ModelsPageProps) {
  const models = await getModels();
  const  searchTerms  =(await searchParams)?.searchTerms?.toLowerCase() || "";
  const filteredModels = searchTerms
    ? models.filter((model) =>
        model.name.toLowerCase().includes(searchTerms.toLowerCase()) ||
        model.description.toLowerCase().includes(searchTerms.toLowerCase())
      )
    : models;
  return (
    <>
      <div className="flex items-center justify-start md:justify-end max-w-[1212px] mx-auto">
        <Form action={"/3d-models"} className="search-form w-full md:w-[300px] h-[40px]">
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
      {filteredModels.length > 0 ?  (
      <div className="max-w-[1512px] mx-auto ">
        <ModalGrid title="3D Models" models={filteredModels} />
      </div>):( <p className="text-center mt-12">No model found...</p>)}
    </>
  );
}
