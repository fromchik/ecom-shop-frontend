"use client";

import { navLinks } from "@/constants";
import { cn } from "@/lib/utils";
import { Box, BoxIcon, LogOut, Package, Settings, ShoppingCart } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import Image from "next/image";
import { SignInButton, SignOutButton, useUser } from "@clerk/nextjs";
import { useSelector } from "react-redux";
import { RootState } from "@/state/store";

type NavLink = {
  name: string;
  href: string;
  adminOnly?: boolean;
};

const Navbar = () => {
  const isLoggedIn = useSelector((state: RootState)=> state.user.isLoggedIn);
  const email = useSelector((state: RootState)=> state.user.email);
  const name = useSelector((state: RootState)=> state.user.name);
  const isAdmin = useSelector((state: RootState)=> state.user.isAdmin);
  const {user} = useUser();
  
  const cartItems = useSelector((state: RootState) => state.cart.items.length);
  
  
  return (

    <div className="flex justify-between items-center font-outfit my-4 mx-4 lg:mx-auto max-w-7xl  ">
      <Link href="/">
        <h1 className="text-4xl font-semibold text-green-600">
          go<span className="text-slate-700">cart</span>.
        </h1>
      </Link>
      <div className="flex items-center text-slate-600 gap-4  lg:gap-8">
        {navLinks.map(({ name, href, adminOnly }: NavLink) => {
          if (adminOnly && !isAdmin) return null;
          
          return (
            <Link
              href={href}
              key={name}
              className={cn(
                "hidden md:block lg:block",
                adminOnly && "border-b-2 border-green-600"
              )}
            >
              {name}
            </Link>
          );
        })}

        <div className="relative cursor-pointer hidden md:block lg:block">
          <Link className="flex gap-1" href={"/cart"}>
            <button className="absolute -top-2 left-5 rounded-full  size-3.5 bg-slate-600 text-[8px] text-white">
              {cartItems}
            </button>
            <ShoppingCart width={24}></ShoppingCart> <p>Cart</p>
          </Link>
        </div>

        {isLoggedIn ? (
          <DropdownMenu>
            <DropdownMenuTrigger>
              <Image
                className="rounded-full w-7 h-7"
                src={user?.imageUrl || "/cat2.jpg"}
                width={40}
                height={40}
                alt=""
              />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>
                <div className="flex justify-center">
                  <Image
                    className="rounded-full w-9 h-9"
                    src={user?.imageUrl || "/cat2.jpg"}
                    width={40}
                    height={40}
                    alt=""
                  />
                  <div className="flex flex-col  ml-4 mr-20">
                    <h2 className="font-semibold text-xs">{name}</h2>
                    <p className="text-xs text-gray-500">
                      {email}
                    </p>
                  </div>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <div className=" items-center flex lg:hidden md:hidden font-semibold text-gray-500 gap-4 mx-2 my-2">
                    <ShoppingCart></ShoppingCart>
                    <p className="text-xs ">Cart</p>
                  </div>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href={'/orders'}>
                    <div className="flex items-center font-semibold text-gray-500 gap-4 mx-2 my-2">
                      <Package></Package>
                      <p className="text-xs ">My Orders</p>
                    </div>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <div className="flex items-center font-semibold text-gray-500 gap-4 mx-2 my-2">
                    <Settings></Settings>
                    <p className="text-xs ">Manage account</p>
                  </div>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <SignOutButton>
                    <div className="flex items-center font-semibold text-gray-500 gap-4 mx-2 my-2">
                      <LogOut></LogOut>
                      <p className="text-xs ">Sign out</p>
                    </div>
                  </SignOutButton>
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (

          <SignInButton>
              <Button className="bg-green-600 rounded-2xl px-8 py-2">Login</Button>
          </SignInButton>
                
      
        )}
      </div>
    </div>
  );
};

export default Navbar;
