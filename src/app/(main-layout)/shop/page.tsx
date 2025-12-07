"use client";

import ProductCard from "@/components/ProductCard";
import { Spinner } from "@/components/ui/spinner";
import { useEffect, useState } from "react";

interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  rating: number;
}

const Shop = () => {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    setIsLoading(true);
    async function fetchProducts() {
      const res = await fetch("http://localhost:4200/products");
      const data = await res.json();
      setProducts(data);
    }
    fetchProducts();
    setIsLoading(false);
  }, []);

  return (
    <div className="min-h-[70vh] mx-6 font-outfit">
      <div className=" max-w-7xl mx-auto">
        <h1 className="text-2xl text-slate-500 my-6 flex items-center gap-2 cursor-pointer">
          All<span className="text-slate-700 font-medium">Produscts</span>
        </h1>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6  mx-auto mb-32">
          {isLoading ? (
            <div className="col-span-full flex justify-center py-20">
              <Spinner className="h-8 w-8" />
            </div>
          ) : (
            products &&
            products.map((product) => (
              <ProductCard
                key={product.id}
                name={product.name}
                image={product.image}
                price={product.price}
                rating={product.rating}
                id={product.id}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;
