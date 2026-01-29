import { useState } from 'react';
import { Star } from 'lucide-react';
import './StarRating.css';

export default function StarRating({ 
  rating = 0, 
  onChange, 
  readonly = false, 
  size = 20,
  showValue = false 
}) {
  const [hoverRating, setHoverRating] = useState(0);
  
  const handleClick = (value) => {
    if (!readonly && onChange) {
      onChange(value);
    }
  };

  const handleMouseEnter = (value) => {
    if (!readonly) {
      setHoverRating(value);
    }
  };

  const handleMouseLeave = () => {
    setHoverRating(0);
  };

  const displayRating = hoverRating || rating;

  return (
    <div className="star-rating-container">
      <div 
        className={`star-rating ${readonly ? 'readonly' : ''}`}
        onMouseLeave={handleMouseLeave}
      >
        {[1, 2, 3, 4, 5].map((value) => (
          <Star
            key={value}
            size={size}
            className={`star ${value <= displayRating ? 'star-filled' : 'star-empty'}`}
            onClick={() => handleClick(value)}
            onMouseEnter={() => handleMouseEnter(value)}
          />
        ))}
      </div>
      {showValue && (
        <span className="star-value">{rating.toFixed(1)}</span>
      )}
    </div>
  );
}
