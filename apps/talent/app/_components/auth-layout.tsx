"use client";

import Image from "next/image";
import React from "react";

type LayoutProps = {
  imagePath: string;
  children: React.ReactNode;
};

export const AuthLayout: React.FC<LayoutProps> = ({ imagePath, children }) => (
  <div className="min-h-screen">
    <div className=" bg-[#000106] grid md:grid-cols-2 grid-cols-1">
      <div className="h-screen md:block hidden overflow-hidden">
        <Image
          src={imagePath}
          width={1000}
          height={1000}
          className="object-cover w-full h-screen" alt={"auth"} />
      </div>
      <div className="min-h-screen- overflow-auto form bg-white flex flex-col items-center w-full md:p-8 p-6">
        {children}
      </div>
    </div>
  </div>
);
