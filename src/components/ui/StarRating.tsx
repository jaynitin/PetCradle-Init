"use client";

interface StarRatingProps {
  rating: number;
  max?: number;
  size?: "sm" | "md" | "lg";
  interactive?: boolean;
  onChange?: (rating: number) => void;
}

const sizes = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-xl",
};

export default function StarRating({
  rating,
  max = 5,
  size = "md",
  interactive = false,
  onChange,
}: StarRatingProps) {
  const stars = Array.from({ length: max }, (_, i) => i + 1);

  return (
    <div className={`flex items-center gap-0.5 ${sizes[size]}`}>
      {stars.map((star) => (
        <span
          key={star}
          className={[
            interactive ? "cursor-pointer transition-transform hover:scale-110" : "",
            star <= rating ? "text-amber" : "text-sand",
          ].join(" ")}
          onClick={() => interactive && onChange?.(star)}
        >
          ★
        </span>
      ))}
    </div>
  );
}
