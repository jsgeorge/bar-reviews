import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PenSquare, Trash2, Edit } from 'lucide-react';
import { reviewsAPI } from '../api';
import { useAuth } from '../context/AuthContext';
import StarRating from '../components/StarRating';
import './MyReviewsPage.css';

export default function MyReviewsPage() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/');
      return;
    }
    fetchMyReviews();
  }, [isAuthenticated, navigate]);

  const fetchMyReviews = async () => {
    try {
      const response = await reviewsAPI.getMyReviews({ limit: 50 });
      setReviews(response.data);
    } catch (err) {
      console.error('Error fetching reviews:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await reviewsAPI.delete(id);
      setReviews(prev => prev.filter(r => r.id !== id));
      setDeleteId(null);
    } catch (err) {
      console.error('Error deleting review:', err);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (!isAuthenticated) return null;

  return (
    <main className="my-reviews-page">
      <header className="my-reviews-header">
        <div>
          <h1 className="my-reviews-title">My Reviews</h1>
          <p className="my-reviews-subtitle">
            Welcome back, {user?.full_name || user?.username}! Here are all your bar reviews.
          </p>
        </div>
        <Link to="/write-review" className="btn btn-primary">
          <PenSquare size={18} />
          Write New Review
        </Link>
      </header>

      {loading ? (
        <div className="loading-list">
          {[1, 2, 3].map(i => (
            <div key={i} className="loading-item"></div>
          ))}
        </div>
      ) : reviews.length > 0 ? (
        <div className="reviews-list">
          {reviews.map((review) => (
            <article key={review.id} className="review-item">
              <div className="review-item-main">
                <div className="review-item-header">
                  <h3 className="review-item-bar">
                    <Link to={`/reviews/${review.id}`}>{review.bar_name}</Link>
                  </h3>
                  <span className="review-item-location">{review.location}</span>
                </div>
                
                <h4 className="review-item-title">{review.title}</h4>
                
                <p className="review-item-content">
                  {review.content.length > 200 
                    ? `${review.content.substring(0, 200)}...` 
                    : review.content}
                </p>
                
                <div className="review-item-footer">
                  <StarRating rating={review.rating} readonly size={16} showValue />
                  <span className="review-item-date">
                    {formatDate(review.created_at)}
                  </span>
                </div>
              </div>
              
              <div className="review-item-actions">
                <Link 
                  to={`/reviews/${review.id}`} 
                  className="action-btn"
                  title="View"
                >
                  <Edit size={18} />
                </Link>
                <button
                  className="action-btn delete"
                  onClick={() => setDeleteId(review.id)}
                  title="Delete"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No reviews yet</h3>
          <p>You haven't written any reviews. Start sharing your bar discoveries!</p>
          <Link to="/write-review" className="btn btn-outline" style={{ marginTop: '1.5rem' }}>
            <PenSquare size={18} />
            Write Your First Review
          </Link>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="modal-overlay" onClick={() => setDeleteId(null)}>
          <div className="delete-modal" onClick={(e) => e.stopPropagation()}>
            <h3>Delete Review?</h3>
            <p>This action cannot be undone. Are you sure you want to delete this review?</p>
            <div className="delete-modal-actions">
              <button 
                className="btn btn-ghost"
                onClick={() => setDeleteId(null)}
              >
                Cancel
              </button>
              <button 
                className="btn btn-delete"
                onClick={() => handleDelete(deleteId)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
