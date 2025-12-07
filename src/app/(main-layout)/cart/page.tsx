"use client";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from "@/state/cart/cartSlice";
import { RootState } from "@/state/store";
import { ArrowRight, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";

const ProductCardPage = () => {
  const cartItems = useSelector((state: RootState) => state.cart.items);

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const shipping = 5;
  const total = subtotal + shipping;
  const dispatch = useDispatch();

  const placeOrder = async () => {
    for (const item of cartItems) {
      try {
        const res = await fetch(`http://localhost:4200/orders/${item.id}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            productId: item.id,
            totalPrice: item.price * item.quantity,
            count: item.quantity,
            addres: "penis",
          }),
        });

        const data = await res.json();
        console.log("Ответ:", data);
      } catch (err) {
        console.error("Ошибка запроса:", err);
      }
    }
  };

  return (
    <>
      {cartItems.length === 0 ?(
        <div className="min-h-[80vh] mx-6 flex items-center justify-center text-slate-400">
          <h1 className="text-2xl sm:text-4xl font-semibold">Your cart is empty</h1>
        </div>
      ): (
        <div className="min-h-screen mx-6 text-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="my-6">
            <h2 className="text-2xl font-semibold">My Cart</h2>
            <div className="flex items-center gap-3">
              <p className="text-slate-600">items in your cart</p>
              <Link
                className="flex items-center gap-1 text-green-500 text-sm"
                href="/shop"
              >
                Add more
                <ArrowRight width={14} />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6">
            <div className="flex flex-col gap-5 w-full">
              <table className="w-full max-w-4xl text-slate-600 table-auto border-b pb-4">
                <thead>
                  <tr className="max-sm:text-sm">
                    <th className="text-left">Product</th>
                    <th>Quantity</th>
                    <th>Total Price</th>
                    <th className="max-md:hidden">Remove</th>
                  </tr>
                </thead>
                {cartItems.map((item) => (
                  <tbody key={item.id}>
                    <tr className="space-x-2">
                      <td className="flex gap-3 my-4">
                        <div className="flex gap-3 items-center justify-center bg-slate-100 size-18 rounded-md">
                          <Image
                            src={item.image || "/cat2.jpg"}
                            width={50}
                            height={50}
                            alt=""
                          />
                        </div>

                        <div>
                          <p className="max-sm:text-sm">{item.name}</p>
                          <p className="text-xs text-slate-500">{"Product"}</p>
                          <p>${item.price}</p>
                        </div>
                      </td>

                      <td className="text-center">
                        <div className="inline-flex items-center gap-1 sm:gap-3 px-3 py-1 rounded border border-slate-200 text-slate-600">
                          <button
                            className="p-1 select-none cursor-pointer"
                            onClick={() => dispatch(decreaseQuantity(item.id))}
                          >
                            -
                          </button>
                          <p className="p-1">{item.quantity}</p>
                          <button
                            className="p-1 select-none cursor-pointer"
                            onClick={() => dispatch(increaseQuantity(item.id))}
                          >
                            +
                          </button>
                        </div>
                      </td>

                      <td className="text-center">
                        ${item.price * item.quantity}
                      </td>

                      <td className="text-center max-md:hidden">
                        <button
                          className="text-red-500 hover:bg-red-50 p-2.5 rounded-full active:scale-95 transition-all"
                          onClick={() => dispatch(removeFromCart(item.id))}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  </tbody>
                ))}
              </table>
            </div>

            <div className="w-full max-w-lg lg:max-w-[340px] bg-slate-50/30 border border-slate-200 text-slate-500 text-sm rounded-xl p-7">
              <h2 className="text-xl font-medium text-slate-600">
                Payment Summery
              </h2>

              <p className="text-slate-400 text-sm my-4">Payment Method</p>

              <div className="flex gap-2 items-center">
                <input
                  className="accent-gray-500"
                  type="radio"
                  name="payment"
                  id="cash"
                />
                <label className="cursor-pointer" htmlFor="cash">
                  COD
                </label>
              </div>

              <div className="flex gap-2 items-center mt-1">
                <input
                  className="accent-gray-500"
                  type="radio"
                  name="payment"
                  id="stripe"
                />
                <label className="cursor-pointer" htmlFor="stripe">
                  Stripe Payment
                </label>
              </div>

              <div className="my-4 py-4 border-y border-slate-200 text-slate-400">
                <p>Address</p>

                <Select>
                  <SelectTrigger className="mt-2 w-full">
                    <SelectValue placeholder="Select Address" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Select Address</SelectLabel>
                      <SelectItem value="John Doe, New York, NY, 10001">
                        John Doe, New York, NY, 10001
                      </SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>

                <Dialog>
                  <DialogTrigger asChild>
                    <button className="flex items-center gap-1 text-slate-600 mt-2 cursor-pointer">
                      Add Address
                      <Plus className="size-[18px]" />
                    </button>
                  </DialogTrigger>

                  <DialogContent>
                    <DialogTitle></DialogTitle>

                    <div className="flex flex-col gap-5 text-slate-700 w-full max-w-sm mx-6">
                      <h2 className="text-3xl">
                        Add New <span className="font-semibold">Address</span>
                      </h2>

                      <input
                        type="text"
                        placeholder="Enter your name"
                        className="p-2 px-4 border border-slate-200 rounded"
                      />
                      <input
                        type="text"
                        placeholder="Email address"
                        className="p-2 px-4 border border-slate-200 rounded"
                      />
                      <input
                        type="text"
                        placeholder="Street"
                        className="p-2 px-4 border border-slate-200 rounded"
                      />

                      <div className="flex gap-4">
                        <input
                          type="text"
                          placeholder="City"
                          className="p-2 px-4 border border-slate-200 rounded w-full"
                        />
                        <input
                          type="text"
                          placeholder="State"
                          className="p-2 px-4 border border-slate-200 rounded w-full"
                        />
                      </div>

                      <div className="flex gap-4">
                        <input
                          type="number"
                          placeholder="Zip code"
                          className="p-2 px-4 border border-slate-200 rounded w-full"
                        />
                        <input
                          type="text"
                          placeholder="Country"
                          className="p-2 px-4 border border-slate-200 rounded w-full"
                        />
                      </div>

                      <input
                        type="text"
                        placeholder="Phone"
                        className="p-2 px-4 border border-slate-200 rounded"
                      />

                      <button className="bg-slate-800 text-white py-2.5 rounded-md hover:bg-slate-900 active:scale-95 transition-all">
                        SAVE ADDRESS
                      </button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="pb-4 border-b border-slate-200">
                <div className="flex justify-between">
                  <div className="text-slate-400">
                    <p>Subtotal:</p>
                    <p>Shipping:</p>
                  </div>

                  <div className="font-medium text-right">
                    <p>${subtotal}</p>
                    <p>${shipping}</p>
                  </div>
                </div>
              </div>

              <div className="flex justify-between py-4">
                <p>Total:</p>
                <p className="font-medium text-right">${total}</p>
              </div>
              <Link href={"/orders"}>
                <button
                  className="w-full bg-slate-700 text-white py-2.5 rounded hover:bg-slate-900 active:scale-95 transition-all"
                  onClick={() => placeOrder()}
                >
                  Place Order
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      )}
      
    </>
  );
};

export default ProductCardPage;
