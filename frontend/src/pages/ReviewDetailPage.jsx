import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, User } from 'lucide-react';
import { reviewsAPI } from '../api';
import StarRating from '../components/StarRating';
import './ReviewDetailPage.css';

export default function ReviewDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReview();
  }, [id]);

  const fetchReview = async () => {
    try {
      const response = await reviewsAPI.getById(id);
      setReview(response.data);
    } catch (err) {
      setError('Review not found');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return null;
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (loading) {
    return (
      <main className="review-detail-page">
        <div className="loading-detail">
          <div className="loading-block large"></div>
          <div className="loading-block"></div>
          <div className="loading-block small"></div>
        </div>
      </main>
    );
  }

  if (error || !review) {
    return (
      <main className="review-detail-page">
        <div className="error-state">
          <h2>Review Not Found</h2>
          <p>The review you're looking for doesn't exist or has been removed.</p>
          <Link to="/reviews" className="btn btn-outline">
            Browse All Reviews
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="review-detail-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={18} />
        Back
      </button>

      <article className="review-detail">
        <header className="review-detail-header">
          <div className="review-detail-meta">
            <span className="review-location">
              <MapPin size={16} />
              {review.location}
            </span>
            {review.visit_date && (
              <span className="review-visit-date">
                <Calendar size={16} />
                Visited {formatDate(review.visit_date)}
              </span>
            )}
          </div>
          
          <h1 className="review-bar-name">{review.bar_name}</h1>
          <h2 className="review-title">{review.title}</h2>
          
          <div className="review-rating-main">
            <StarRating rating={review.rating} readonly size={24} showValue />
          </div>
        </header>

        {/* Sub-ratings */}
        {(review.atmosphere_rating || review.drink_quality_rating || 
          review.service_rating || review.value_rating) && (
          <div className="sub-ratings-grid">
            {review.atmosphere_rating && (
              <div className="sub-rating-item">
                <span className="sub-rating-label">Atmosphere</span>
                <StarRating rating={review.atmosphere_rating} readonly size={16} />
              </div>
            )}
            {review.drink_quality_rating && (
              <div className="sub-rating-item">
                <span className="sub-rating-label">Drink Quality</span>
                <StarRating rating={review.drink_quality_rating} readonly size={16} />
              </div>
            )}
            {review.service_rating && (
              <div className="sub-rating-item">
                <span className="sub-rating-label">Service</span>
                <StarRating rating={review.service_rating} readonly size={16} />
              </div>
            )}
            {review.value_rating && (
              <div className="sub-rating-item">
                <span className="sub-rating-label">Value</span>
                <StarRating rating={review.value_rating} readonly size={16} />
              </div>
            )}
          </div>
        )}

        {/* Image */}
        {review.image_url && (
          <div className="review-image-container">
            <img src={review.image_url} alt={review.bar_name} className="review-image" />
          </div>
        )}

        {/* Content */}
        <div className="review-content">
          {review.content.split('\n').map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        {/* Author */}
        <footer className="review-detail-footer">
          <div className="review-author">
            <div className="author-avatar">
              {review.author?.username?.charAt(0).toUpperCase() || 'A'}
            </div>
            <div className="author-info">
              <span className="author-name">{review.author?.username || 'Anonymous'}</span>
              <span className="review-date">
                Published {formatDate(review.created_at)}
              </span>
            </div>
          </div>
        </footer>
      </article>
    </main>
  );
}
