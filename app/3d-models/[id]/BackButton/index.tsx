"use client";

import { useRouter } from "next/navigation";

const BackButton = () => {
  const router = useRouter();

  return (
    <p
      className="text-sm text-[#606060] leading-[1.25rem] cursor-pointer"
      onClick={() => router.back()}
    >
      BACK TO OVERVIEW
    </p>
  );
};
export default BackButton;
