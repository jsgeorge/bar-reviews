import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PenSquare } from 'lucide-react';
import { reviewsAPI } from '../api';
import { useAuth } from '../context/AuthContext';
import ReviewCard from '../components/ReviewCard';
import heroImage from '/hero-image.png';
import './HomePage.css';

export default function HomePage({ onAuthClick }) {
  const { isAuthenticated } = useAuth();
  const [featuredReviews, setFeaturedReviews] = useState([]);
  const [stats, setStats] = useState({ total_reviews: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [reviewsRes, statsRes] = await Promise.all([
        reviewsAPI.getFeatured(3),
        reviewsAPI.getStats()
      ]);
      setFeaturedReviews(reviewsRes.data);
      setStats(statsRes.data);
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="deco-line deco-line-1"></div>
        <div className="deco-line deco-line-2"></div>
        
        <div className="floating-badge">
          <span>{stats.total_reviews || '0'}</span>
          <span>Bars Reviewed</span>
        </div>

        <div className="hero-image-container">
          <img 
            src={heroImage} 
            alt="Hipster's Bar Reviews" 
            className="hero-image"
          />
          <div className="hero-image-overlay"></div>
        </div>
      </section>

      {/* Tagline Section */}
      <section className="tagline-section">
        <p className="tagline">
          "Discovering the craft cocktails, hidden gems, and dive bars worth your time."
        </p>
        <p className="tagline-sub">Honest reviews from the underground</p>
        <div className="divider"></div>
      </section>

      {/* Featured Reviews */}
      <section className="featured-section">
        <div className="section-header">
          <h2 className="section-title">Latest Reviews</h2>
          <Link to="/reviews" className="view-all">
            View All
            <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <div className="loading-grid">
            {[1, 2, 3].map(i => (
              <div key={i} className="loading-card"></div>
            ))}
          </div>
        ) : featuredReviews.length > 0 ? (
          <div className="reviews-grid">
            {featuredReviews.map((review, index) => (
              <ReviewCard key={review.id} review={review} index={index} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>No reviews yet. Be the first to share your bar experience!</p>
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="cta-section" id="about">
        <h2 className="cta-title">Know a bar we should visit?</h2>
        <p className="cta-subtitle">
          We're always looking for the next great spot. Share your discoveries with fellow bar enthusiasts.
        </p>
        
        {isAuthenticated ? (
          <Link to="/write-review" className="btn btn-outline cta-button">
            <PenSquare size={18} />
            Write a Review
          </Link>
        ) : (
          <button 
            className="btn btn-outline cta-button"
            onClick={() => onAuthClick('register')}
          >
            Join & Start Reviewing
            <ArrowRight size={18} />
          </button>
        )}
      </section>
    </main>
  );
}
