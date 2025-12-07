import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { infiniteButtons, ourSpecifications } from "@/constants";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="max-w-7xl lg:mx-auto mx-4 font-outfit">
        <div className="flex flex-col lg:flex-row  gap-8  my-10 mx-3">
          <div className="group flex lg:flex-row md:flex-row flex-col rounded-3xl w-full bg-green-200 min-h-130 relative">
            <div className="flex-col sm:p-16 p-5">
              <button className="flex items-center gap-3 pr-4 p-1 rounded-full text-xs text-green-600 bg-green-300">
                <span className="rounded-full text-xs text-white bg-green-600 px-3 py-1">
                  NEWS
                </span>
                Free Shipping on Orders Above $50!
                <ArrowRight
                  className="transition-all duration-300 group-hover:ml-2"
                  width={16}
                />
              </button>

              <h1 className="text-3xl sm:text-5xl leading-[1.2] my-3 font-medium bg-gradient-to-r from-slate-600 to-[#A0FF74] bg-clip-text text-transparent max-w-xs  sm:max-w-md">
                Gadgets youll love. Prices youll trust.
              </h1>
              <p className=" text-slate-800 text-sm font-medium mt-4 sm:mt-8">
                Starts from
              </p>
              <p className=" text-slate-800 text-3xl font-medium ">$4.90</p>

              <Button className=" bg-slate-800  lg:px-13 lg:py-8 md:px-13 md:py-8 px-7 py-5 mt-8 hover:bg-slate-900 hover:px-14 hover:py-9">
                LEARN MORE
              </Button>
            </div>
            <Image
              className="lg:absolute lg:right-0 lg:bottom-0 md:absolute md:right-0 md:bottom-0"
              src="/images/hero_model_img.0d0d8155.png"
              alt="hero"
              width={400}
              height={400}
            ></Image>
          </div>
          <div className=" flex flex-col md:flex-row lg:flex-col  gap-4">
            <div className="group flex flex-row justify-between w-full h-1/2 bg-orange-200 rounded-3xl py-6 px-8 lg:pr-30">
              <div className="flex flex-col my-auto">
                <h3 className="text-3xl font-medium bg-gradient-to-r from-slate-800 to-[#FFAD51] bg-clip-text text-transparent max-w-40">
                  Best Products
                </h3>
                <button>
                  <p className="flex items-center text-sm text-slate-600 mt-2">
                    View more{" "}
                    <ArrowRight
                      className="transition-all duration-300 group-hover:ml-2"
                      width={16}
                    />
                  </p>
                </button>
              </div>

              <Image
                src="/images/airsosods.png"
                width={180}
                height={160}
                alt="hero"
              ></Image>
            </div>
            <div className="group flex flex-row justify-between w-full h-1/2 bg-blue-200 rounded-3xl py-6 px-8 lg:pr-30">
              <div className="flex flex-col my-auto">
                <h3 className="text-3xl font-medium bg-gradient-to-r from-slate-800 to-[#78B2FF] bg-clip-text text-transparent max-w-40">
                  20% discounts
                </h3>
                <button>
                  <p className="flex items-center text-sm text-slate-600 mt-2">
                    View more{" "}
                    <ArrowRight
                      className="transition-all duration-300 group-hover:ml-2"
                      width={16}
                    />
                  </p>
                </button>
              </div>

              <Image
                src="/images/pipinis.png"
                width={150}
                height={160}
                alt="hero"
              ></Image>
            </div>
          </div>
        </div>
        <div
          className="
        overflow-hidden
        relative
        mt-10
        [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]
      "
        >
          <div className="flex gap-3 whitespace-nowrap w-max animate-scroll">
            {[...infiniteButtons, ...infiniteButtons, ...infiniteButtons].map(
              (button, i) => (
                <button
                  key={i}
                  className="
                px-5 py-2
                bg-slate-100 
                rounded-lg 
                text-slate-500 
                text-xs sm:text-sm 
                hover:bg-slate-600 
                hover:text-white 
                active:scale-95 
                transition-all 
                duration-300
              "
                >
                  {button}
                </button>
              )
            )}
          </div>
        </div>
        <div className="px-6 my-30 max-w-6xl mx-auto">
          <div className="flex flex-col items-center">
            <h1 className="text-2xl font-semibold text-slate-800">
              {" "}
              Latest Products
            </h1>
            <Link href={"/shop"}>
              <p className="flex items-center gap-5 text-sm text-slate-600 mt-2">
                Showing 4 of 12 products{" "}
                <span className="text-green-500 flex items-center  gap-1">
                  View more <ArrowRight width={14}></ArrowRight>
                </span>
              </p>
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 sm:flex flex-wrap gap-6 justify-between sm:max-w-6xl">
            <ProductCard
              id="penis"
              name="Ergonomic Mouse"
              price={99}
              image="/images/mishka.png"
              rating={4}
            ></ProductCard>
            <ProductCard
              id="penis"
              name="Ergonomic Mouse"
              price={99}
              image="/images/mishka.png"
              rating={4}
            ></ProductCard>
            <ProductCard
              id="penis"
              name="Ergonomic Mouse"
              price={99}
              image="/images/mishka.png"
              rating={4}
            ></ProductCard>
            <ProductCard
              id="penis"
              name="Ergonomic Mouse"
              price={99}
              image="/images/mishka.png"
              rating={4}
            ></ProductCard>
            <ProductCard
              id="penis"
              name="Ergonomic Mouse"
              price={99}
              image="/images/mishka.png"
              rating={4}
            ></ProductCard>
            <ProductCard
              id="penis"
              name="Ergonomic Mouse"
              price={99}
              image="/images/mishka.png"
              rating={4}
            ></ProductCard>
          </div>
        </div>
        <div className="px-6 my-30 max-w-6xl mx-auto">
          <div className="flex flex-col items-center">
            <h1 className="text-2xl font-semibold text-slate-800">
              {" "}
              Best Selling
            </h1>
            <Link href={"/shop"}>
              <p className="flex items-center gap-5 text-sm text-slate-600 mt-2">
                Showing 8 of 12 products{" "}
                <span className="text-green-500 flex items-center  gap-1">
                  View more <ArrowRight width={14}></ArrowRight>
                </span>
              </p>
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 sm:flex flex-wrap gap-6 justify-between sm:max-w-6xl">
            <ProductCard
              id="penis"
              name="Ergonomic Mouse"
              price={99}
              image="/images/mishka.png"
              rating={4}
            ></ProductCard>
            <ProductCard
              id="penis"
              name="Ergonomic Mouse"
              price={99}
              image="/images/mishka.png"
              rating={4}
            ></ProductCard>
            <ProductCard
              id="penis"
              name="Ergonomic Mouse"
              price={99}
              image="/images/mishka.png"
              rating={4}
            ></ProductCard>
            <ProductCard
              id="penis"
              name="Ergonomic Mouse"
              price={99}
              image="/images/mishka.png"
              rating={4}
            ></ProductCard>
            <ProductCard
              id="penis"
              name="Ergonomic Mouse"
              price={99}
              image="/images/mishka.png"
              rating={4}
            ></ProductCard>
            <ProductCard
              id="penis"
              name="Ergonomic Mouse"
              price={99}
              image="/images/mishka.png"
              rating={4}
            ></ProductCard>
          </div>
        </div>
        <div className="px-6 my-20 max-w-6xl mx-auto">
          <div className="flex flex-col items-center">
            <h1 className="text-2xl font-semibold text-slate-800">
              {" "}
              Our Specifications
            </h1>

            <p className="gap-5 text-sm text-slate-600 max-w-lg text-center mt-2">
              We offer top-tier service and convenience to ensure your shopping
              experience is smooth, secure and completely hassle-free.{" "}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 gap-y-10 mt-26">
            {ourSpecifications.map(
              ({ title, discription, icon: Icon, color }) => (
                <div
                  key={title}
                  className="relative h-44 px-8 flex flex-col items-center justify-center w-full text-center border rounded-lg group"
                  style={{
                    borderColor: `${color}30`,
                    backgroundColor: `${color}10`,
                  }}
                >
                  <h3 className="text-slate-800 font-medium">{title}</h3>
                  <p className="text-sm text-slate-600 mt-3">{discription}</p>
                  <div
                    className="absolute -top-5 text-white size-10 flex items-center justify-center rounded-md group-hover:scale-105 transition"
                    style={{ backgroundColor: `${color}` }}
                  >
                    <Icon width={20} height={20}></Icon>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </>
  );
}
