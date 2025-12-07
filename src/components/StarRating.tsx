import { Star } from "lucide-react";

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex items-center gap-[1px]">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          width={14}
          className={
            index < rating
              ? "text-[#00C950] fill-current" 
              : "text-gray-300 fill-none"     
          }
        />
      ))}
    </div>
  );
};

export default StarRating;
