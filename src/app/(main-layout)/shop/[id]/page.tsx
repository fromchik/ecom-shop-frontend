"use client";

import StarRating from "@/components/StarRating";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { cn, formatDate } from "@/lib/utils";
import {
  addToCart,
  decreaseQuantity,
  increaseQuantity,
} from "@/state/cart/cartSlice";
import { RootState } from "@/state/store";
import { DialogClose } from "@radix-ui/react-dialog";
import { CreditCard, Earth, Star, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

interface ProductInfo {
  id: number;
  name: string;
  description: string;
  image: string;
  price: number;
  rating: number;
  category: string;
  reviews: {
    content: string;
    createdAt: string;
    id: number;
    productId: number;
    rating: number;
    user: number;
  }[];
}
const ProductPage = () => {
  const param = useParams();
  const [showReviews, setShowReviews] = useState(false);
  const [productInfo, setProductInfo] = useState<ProductInfo | null>(null);
  const [selectedRating, setSelectedRating] = useState<number>(0);
  const [reviewContent, setReviewContent] = useState<string>("");

  const currentUser = useSelector((state: RootState) => state.user.name);
  const quantity = useSelector((state: RootState) => {
    const item = state.cart.items.find((i) => i.id === productInfo?.id);
    return item?.quantity;
  });
  const allProducts = useSelector((state: RootState) => state.cart.items);


  const dispatch = useDispatch();

  async function fetchProductInfo() {
    const res = await fetch(`http://localhost:4200/products/${param.id}`);
    const data = await res.json();
    setProductInfo(data);
    console.log(data);
  }

  useEffect(() => {
    fetchProductInfo();
  }, []);

  const addReview = async () => {
    const res = await fetch(`http://localhost:4200/reviews/${param.id}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user: currentUser,
        content: reviewContent,
        rating: selectedRating,
      }),
    });

    if (res.ok) {
      await fetchProductInfo();
      setReviewContent("");
      setSelectedRating(0);
    }
  };

  return (
    <div className="mx-6">
      <div className="max-w-7xl mx-auto">
        <div className="  text-gray-600 text-sm mt-8 mb-5">
          Home / Products / {productInfo?.category}
        </div>
        <div className="flex max-lg:flex-col gap-12">
          <div className="flex max-sm:flex-col-reverse gap-3">
            <div className="flex sm:flex-col gap-3">
              <div className="bg-slate-100 flex items-center justify-center size-26 rounded-lg group cursor-pointer">
                <Image
                  src={productInfo?.image || "/cat2.jpg"}
                  alt=""
                  width={70}
                  height={70}
                  className="group-hover:scale-103 group-active:scale-95 transition"
                ></Image>
              </div>
            </div>
            <div className="flex justify-center items-center h-100 sm:size-113 bg-slate-100 rounded-lg">
              <Image
                src={productInfo?.image || "/cat2.jpg"}
                alt=""
                width={300}
                height={400}
              ></Image>
            </div>
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-semibold text-slate-800">
              {productInfo?.name}
            </h1>
            <div className="flex items-center mt-2">
              <StarRating rating={productInfo?.rating || 0}></StarRating>
              <p className="text-sm ml-3 text-slate-500">
                {productInfo?.reviews.length} reviews
              </p>
            </div>
            <div className="flex items-start my-6 gap-3 text-2xl font-semibold text-slate-800">
              <p>${productInfo?.price}</p>
              <p className="text-xl text-slate-500 line-through">
                ${productInfo && productInfo?.price + 21}
              </p>
            </div>
            <div className="flex items-end gap-5 mt-10">
              {!quantity ? (
                <button
                  onClick={() =>
                    dispatch(
                      addToCart({
                        id: productInfo!.id,
                        name: productInfo!.name,
                        price: productInfo!.price,
                        quantity: 1,
                        image: productInfo!.image,
                      })
                    )
                  }
                  className="bg-slate-800 text-white px-10 py-3 text-sm font-medium rounded hover:bg-slate-900 active:scale-95 transition"
                >
                  Add to Cart
                </button>
              ) : (
                <>
                  <div className="flex flex-col gap-3">
                    <p className="text-lg text-slate-800 font-semibold">
                      Quantity
                    </p>
                    <div className="inline-flex items-center gap-1 sm:gap-3 px-3 py-1 rounded border border-slate-200 max-sm:text-sm text-slate-600">
                      <button
                        className="p-1 select-none cursor-pointer"
                        onClick={() => {
                          dispatch(decreaseQuantity(productInfo!.id));
                          console.log(quantity);
                        }}
                      >
                        -
                      </button>
                      <p className="p-1">{quantity}</p>
                      <button
                        className="p-1 select-none cursor-pointer"
                        onClick={() =>
                          dispatch(increaseQuantity(productInfo!.id))
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <Link href={"/cart"}>
                        
                    <button
                      className="bg-slate-800 text-white px-10 py-3 text-sm font-medium rounded hover:bg-slate-900 active:scale-95 transition"
                    >
                      View Cart
                    </button>
                  </Link>
                </>
              )}
            </div>
            <hr className="border-gray-300 my-5" />
            <div className="flex flex-col gap-4 text-slate-500">
              <p className="flex gap-3">
                {" "}
                <Earth></Earth> Free shipping worldwide{" "}
              </p>
              <p className="flex gap-3">
                {" "}
                <CreditCard></CreditCard> 100% Secured Payment{" "}
              </p>
              <p className="flex gap-3">
                {" "}
                <Users></Users> Trusted by top brands{" "}
              </p>
            </div>
          </div>
        </div>
        <div className="my-18 text-sm text-slate-600">
          <div className="flex border-b border-slate-200 mb-6 max-w-2xl">
            <button
              className={cn(
                !showReviews
                  ? "border-b-[1.5px] font-semibold px-3 py-2"
                  : "text-slate-400 px-3 py-2 font-medium",
                "cursor-pointer"
              )}
              onClick={() => {
                setShowReviews(false);
              }}
            >
              Description
            </button>
            <button
              className={cn(
                showReviews
                  ? "border-b-[1.5px] font-semibold px-3 py-2"
                  : "text-slate-400 px-3 py-2 font-medium",
                "cursor-pointer"
              )}
              onClick={() => {
                setShowReviews(true);
              }}
            >
              Reviews
            </button>
          </div>
          {!showReviews && (
            <p className="max-w-xl">{productInfo?.description}</p>
          )}
          {showReviews && (
            <div className="flex flex-col gap-3 mt-14">
              {productInfo?.reviews.map((review) => (
                <div key={review.id} className="flex gap-5 mb-10">
                  <Image
                    src="/cat2.jpg"
                    alt=""
                    width={50}
                    height={50}
                    className="rounded-full size-10"
                  ></Image>
                  <div>
                    <StarRating rating={review.rating}></StarRating>
                    <p className="text-md max-w-lg my-2">{review.content}</p>
                    <p className="mt-3 font-semibold">
                      {formatDate(review.createdAt)}
                    </p>
                  </div>
                </div>
              ))}
              <div className="flex flex-col mt-2">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline">Add Review</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogTitle>Add a review</DialogTitle>
                    <div className="flex flex-col mt-2">
                      <div className="flex flex-row justify-between items-center">
                        <div className="flex flex-col">
                          <p className="text-sm text-slate-600 mb-1">
                            Rate this product
                          </p>
                          <div className="flex gap-1">
                            {Array.from({ length: 5 }).map((_, index) => (
                              <Star
                                key={index}
                                width={25}
                                className={
                                  index < selectedRating
                                    ? "text-[#00C950] fill-current"
                                    : "text-gray-300 fill-none hover:text-green-300"
                                }
                                onClick={() => {
                                  setSelectedRating(index + 1);
                                }}
                              />
                            ))}
                          </div>
                        </div>
                        <p
                          className={cn(
                            selectedRating > 3
                              ? "!text-green-500"
                              : selectedRating < 3 && "!text-red-400",
                            "text-yellow-400"
                          )}
                        >
                          {selectedRating}/5
                        </p>
                      </div>
                      <div className="flex flex-col mt-4">
                        Your review
                        <Textarea
                          rows={4}
                          className="mt-2"
                          placeholder="Type your review"
                          value={reviewContent}
                          onChange={(e) => setReviewContent(e.target.value)}
                        ></Textarea>
                      </div>
                      <DialogFooter>
                        <DialogClose asChild>
                          <Button className="w-full mt-5" onClick={addReview}>
                            Submit
                          </Button>
                        </DialogClose>
                      </DialogFooter>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
