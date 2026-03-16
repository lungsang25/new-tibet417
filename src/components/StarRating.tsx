import { Star } from "lucide-react";

const StarRating = ({ rating, reviews }: { rating: number; reviews?: number }) => {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${i <= Math.round(rating) ? "fill-star text-star" : "text-muted-foreground/30"}`}
        />
      ))}
      <span className="text-xs text-muted-foreground ml-1">
        {rating}{reviews !== undefined && ` (${reviews})`}
      </span>
    </div>
  );
};

export default StarRating;
