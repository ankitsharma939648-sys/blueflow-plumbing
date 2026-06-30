import React from 'react';
import { Star, StarHalf } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  size?: 'sm' | 'md' | 'lg';
  showValue?: boolean;
  className?: string;
}

const sizeMap: Record<string, string> = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
};

export default function StarRating({
  rating,
  size = 'md',
  showValue = false,
  className = '',
}: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);
  const iconSize = sizeMap[size];

  return (
    <div className={`inline-flex items-center gap-0.5 ${className}`} aria-label={`Rating: ${rating} out of 5 stars`}>
      {Array.from({ length: fullStars }).map((_, i) => (
        <Star key={`full-${i}`} className={`${iconSize} fill-amber-400 text-amber-400`} />
      ))}
      {hasHalf && <StarHalf className={`${iconSize} fill-amber-400 text-amber-400`} />}
      {Array.from({ length: emptyStars }).map((_, i) => (
        <Star key={`empty-${i}`} className={`${iconSize} text-gray-300`} />
      ))}
      {showValue && (
        <span className="ml-1.5 font-semibold text-dark">{rating}</span>
      )}
    </div>
  );
}
