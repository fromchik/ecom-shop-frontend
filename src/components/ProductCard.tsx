"use client"
import Image from "next/image"
import StarRating from "./StarRating"
import Link from "next/link"

interface ProductCardProps {
    id: string
    name:string,
    image:string
    price:number
    rating:number
}

const ProductCard = ({ name , image , price , rating, id}:ProductCardProps) => {
return (
    <Link href={`/shop/${id}`}> 

    <div className="flex flex-col">
        <div className="group  bg-[#F5F5F5] h-40  sm:w-60 sm:h-68 rounded-lg flex items-center justify-center">
            <Image className="group-hover:scale-110 transition duration-300" src={image} alt={name} width={170} height={170}></Image>
        </div>
        <div className="flex justify-between gap-3 text-sm text-slate-800 pt-2 max-w-60">
            <div>
                <p>{name}</p>
                <StarRating rating={rating}></StarRating>
            </div>

            <p>${price}</p>
        </div>
    </div>
    </Link>
  )
}

export default ProductCard