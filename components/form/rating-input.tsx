import { Star } from "lucide-react";
import { RATINGS } from "@/lib/fields";

type Props = { id: string; value: string; onChange: (value: string) => void };

export function RatingInput({ id, value, onChange }: Props) {
  return (
    <div className="flex gap-1">
      {RATINGS.map((rating) => (
        <label
          key={rating}
          className="cursor-pointer rounded-md p-1 text-primary has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
        >
          <input
            type="radio"
            name={id}
            checked={value === rating}
            onChange={() => onChange(rating)}
            className="sr-only"
            aria-label={`${rating} out of 5`}
          />
          <Star
            className={rating <= value ? "size-8 fill-current" : "size-8"}
            strokeWidth={1.5}
            aria-hidden
          />
        </label>
      ))}
    </div>
  );
}
