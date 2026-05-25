import { Star } from "lucide-react";

export function Rating({ value = 0 }: { value?: number }) {
  return (
    <div className="flex items-center gap-0.5 text-[#f6a355]" aria-label={`${value} de 5 estrelas`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          size={14}
          fill={index < value ? "currentColor" : "none"}
          strokeWidth={1.8}
        />
      ))}
    </div>
  );
}
