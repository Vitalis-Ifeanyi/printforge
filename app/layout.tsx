import type { Metadata } from "next";
import  {RootLayoutProps} from "@/app/types";
import { Albert_Sans } from "next/font/google";
import "./globals.css";
import NavBar from "./components/Nav-Bar";

const albertSans = Albert_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Print Forge",
  description: "A powerful tool for creating stunning prints",
};

export default function RootLayout({
  children,
}: RootLayoutProps) {
  return (
    <html lang="en">
     
      <body className={`${albertSans.className} bg-white`}>
        <NavBar/>
        {children}</body>
    </html>
  );
}

export {  albertSans };
