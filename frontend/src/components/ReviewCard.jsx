import { Link } from 'react-router-dom';
import { MapPin, Calendar } from 'lucide-react';
import StarRating from './StarRating';
import './ReviewCard.css';

export default function ReviewCard({ review, index = 0 }) {
  const formatDate = (dateString) => {
    if (!dateString) return null;
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <article 
      className="review-card"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {index !== null && (
        <span className="card-number">
          {String(index + 1).padStart(2, '0')}
        </span>
      )}
      
      <div className="card-content">
        <h3 className="card-title">
          <Link to={`/reviews/${review.id}`}>{review.bar_name}</Link>
        </h3>
        
        <div className="card-meta">
          <span className="card-location">
            <MapPin size={14} />
            {review.location}
          </span>
          {review.visit_date && (
            <span className="card-date">
              <Calendar size={14} />
              {formatDate(review.visit_date)}
            </span>
          )}
        </div>

        <h4 className="card-review-title">{review.title}</h4>
        
        <p className="card-description">
          {review.content.length > 180 
            ? `${review.content.substring(0, 180)}...` 
            : review.content}
        </p>
        
        <div className="card-footer">
          <StarRating rating={review.rating} readonly size={16} />
          {review.author && (
            <span className="card-author">
              by {review.author.username}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
