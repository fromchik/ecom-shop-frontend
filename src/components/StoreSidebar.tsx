"use client"

import { storeSidebarLinks } from "@/constants";
import { useUser } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const StoreSidebar = () => {
  const {user} = useUser();
  const currentPath = usePathname();

  return (
    <div className="inline-flex h-full flex-col gap-5 border-r border-slate-200 sm:min-w-60">
      <div className="flex flex-col gap-3 justify-center items-center pt-8 max-sm:hidden">
        <Image className="rounded-full w-16 h-16 shadow-md" src={"/cat2.jpg"} alt="" width={56} height={56}></Image>
        <p className="text-slate-700">{user?.firstName}</p>
      </div>
      <div className="max-sm:mt-6">
        {storeSidebarLinks.map(({Icon, name, href})=>(
          <Link className="relative flex items-center gap-3 text-slate-500 hover:bg-slate-50 p-2.5 transition false" href={href} key={name}>
            <Icon className="sm:ml-5 w-4 h-4"></Icon>
            <p className="max-sm:hidden">{name}</p>
            {currentPath === href && <div className="absolute bg-green-500 right-0 top-1.5 bottom-1.5 w-1 sm:w-1.5 rounded-l"></div>}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default StoreSidebar;
