"use client";

import React, { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Category } from "../types";
import { getAllCategories } from "../lib/categories";
import NavLink from "../components/NavLink";

const ModelLayout = ({ children }: { children: ReactNode }) => {
  const categories = getAllCategories();
  const pathName = usePathname();

  return (
    <>
      <div className="relative flex flex-col min-h-screen md:flex-row">
        {/* Responsive Navigation */}
        <aside className="sticky top-0 z-10 w-full bg-white border-b border-gray-200 md:fixed md:w-64 md:top-1/2 md:-translate-y-1/2 md:border-none">
          <div className="relative">
            <nav className="w-full overflow-x-auto md:overflow-visible scrollbar-hide">
              <ul className="flex px-4 py-3 space-x-4 whitespace-nowrap md:flex-col  md:space-x-0 md:space-y-3">
                <NavLink href="/3d-models" isActive={pathName == "/3d-models"}>
                  All
                </NavLink>
                {categories.map(({ slug, displayName }: Category) => (
                  <NavLink
                    href={`/3d-models/categories/${slug}`}
                    isActive={pathName == `/3d-models/categories/${slug}`}
                    key={slug}
                  >
                    {displayName}
                  </NavLink>
                ))}
              </ul>
            </nav>
            {/* Fading edge/gradient for horizontal scroll hint on mobile */}
            <div className="absolute top-0 right-0 w-8 h-full pointer-events-none bg-gradient-to-l from-white to-transparent md:hidden" />
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-4 md:ml-64">{children}</main>
      </div>
    </>
  );
};

export default ModelLayout;
