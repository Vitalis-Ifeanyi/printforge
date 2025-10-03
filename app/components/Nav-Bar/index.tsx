"use client"

import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import fullLogo from "@/public/printforge-logo.svg";
import logo from "@/public/logo-mobile.svg";
import NavLink from "../NavLink";


const NavBar = () => {
  const pathName = usePathname()
  return (
    <nav className="flex justify-between items-center px-4 md:px-10 py-[6px] max-w-[1512px] mx-auto">
      <Link href="/" className="flex items-center">
        <Image
          src={fullLogo}
          alt="Logo"
          width={240}
          height={61}
          className="cursor-pointer w-fit h-fit hidden sm:block"
        />
        <Image
          src={logo}
          alt="Logo"
          width={61}
          height={61}
          className="cursor-pointer w-fit h-fit sm:hidden"
        />
      </Link>

      <ul className="flex space-x-4 list-none">
        <NavLink href="/3d-models" isActive = {pathName.startsWith("/3d-models")}>3D MODELS</NavLink>
        <NavLink href="/about" isActive = {pathName === "/about"}>ABOUT</NavLink>
      </ul>
    </nav>
  );
};

export default NavBar;
