import { Star } from "@/components/icons";
import { cn } from "@/lib/utils";

interface RatingBarProps {
  rating: number;
  maxRating?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const RatingBar = ({
  rating,
  maxRating = 5,
  size = "md",
  className,
}: RatingBarProps) => {
  const sizeClasses = {
    sm: "h-3 w-3",
    md: "h-4 w-4",
    lg: "h-5 w-5",
  };

  const gapClasses = {
    sm: "gap-0.5",
    md: "gap-1",
    lg: "gap-1.5",
  };

  return (
    <div className={cn("flex items-center", gapClasses[size], className)}>
      {Array.from({ length: maxRating }, (_, index) => {
        const starNumber = index + 1;
        const isFilled = starNumber <= rating;
        const isHalfFilled =
          starNumber === Math.ceil(rating) && rating % 1 !== 0;

        return (
          <Star
            key={index}
            className={cn(
              sizeClasses[size],
              "transition-colors duration-200",
              isFilled || isHalfFilled
                ? "fill-yellow-400 text-yellow-400"
                : "fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-700"
            )}
          />
        );
      })}
    </div>
  );
};
