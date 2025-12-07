import StoreNavbar from "@/components/StoreNavbar";
import StoreSidebar from "@/components/StoreSidebar";
import { ReactNode } from "react";

export default function StoreLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <StoreNavbar />
      <div className="flex">
        <StoreSidebar />
        <div className="flex-1 h-full p-5 lg:pl-12 lg:pt-12 overflow-y-scroll">
          {children}
        </div>
      </div>
    </>
  );
}
