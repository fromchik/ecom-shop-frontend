"use client";

import { formatDate } from "@/lib/utils";
import { ArrowRight, Dot } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Order {
  id: number;
  totalPrice: number;
  addres: string;
  count: number;
  createdAt: string;
  product: {
    name: string;
    price: number;
    image: string;
  };
}
const Orders = () => {
  const [orders, setOrders] = useState<Order[] | null>(null);

  useEffect(() => {
    async function fetchOrders() {
      const res = await fetch("http://localhost:4200/orders/");
      const data = await res.json();
      console.log(data);
      setOrders(data);
    }
    fetchOrders();
  }, []);

  return (
    <div className="min-h-[70vh] mx-6">
      <div className="my-20 max-w-7xl mx-auto">
        <div className="my-6">
          <h2 className="text-2xl font-semibold">My Orders</h2>
          <div className="flex items-center gap-3">
            <p className="text-slate-600">Showing total 2 orders</p>
            <Link
              href={"/"}
              className="flex items-center gap-1 text-green-500 text-sm"
            >
              Go to home
              <ArrowRight className="pt-1" width={16}></ArrowRight>
            </Link>
          </div>
        </div>
        <table className="w-full max-w-5xl text-slate-500 table-auto border-separate border-spacing-y-12 border-spacing-x-4">
          <thead>
            <tr className="max-sm:text-sm text-slate-600 max-md:hidden">
              <th className="text-left">Product</th>
              <th className="text-center">Total Price</th>
              <th className="text-left">Addres</th>
              <th className="text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders?.map((order) => (
              <tr key={order.id} className="text-sm">
                <td className="text-left">
                  <div className="flex flex-col gap-6">
                    <div className="flex items-center gap-4">
                      <div className="w-20 aspect-square bg-slate-100 flex items-center justify-center rounded-md">
                        <Image
                          src={order.product.image}
                          width={50}
                          height={50}
                          alt={"cat"}
                        ></Image>
                      </div>
                      <div className="flex flex-col justify-center text-sm">
                        <p className="font-medium text-slate-600 text-base">
                          {order.product.name}
                        </p>
                        <p>${order.product.price} Qty: {order.count} </p>
                        <p className="mb-1">{formatDate(order.createdAt)}</p>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="text-center max-md:hidden">${order.totalPrice}</td>
                <td className="text-left max-md:hidden">
                  <p>{order.addres}</p>
                  <p>asdasdasd</p>
                  <p>1234567890</p>
                </td>
                <td className="text-left space-y-2 text-sm max-md:hidden">
                  <div className="flex items-center text-center justify-center gap-1 rounded-full p-1 text-slate-500 bg-slate-100">
                    <Dot className="scale-115 pt-0.5"></Dot>
                    delivered
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Orders;
