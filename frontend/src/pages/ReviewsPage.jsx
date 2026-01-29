import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Filter, PenSquare } from 'lucide-react';
import { reviewsAPI } from '../api';
import { useAuth } from '../context/AuthContext';
import ReviewCard from '../components/ReviewCard';
import './ReviewsPage.css';

export default function ReviewsPage({ onAuthClick }) {
  const { isAuthenticated } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [location, setLocation] = useState(searchParams.get('location') || '');
  const [minRating, setMinRating] = useState(searchParams.get('rating') || '');
  const [cities, setCities] = useState([]);

  useEffect(() => {
    fetchReviews();
  }, [searchParams]);

  useEffect(() => {
    // fetchCities();
  }, []);

  const fetchCities = async () => {
    try {
      const response = await reviewsAPI.getCities();
      setCities(response.data);
    } catch (err) {
      console.error('Error fetching cities:', err);
    }
  };

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const params = {
        search: searchParams.get('search') || undefined,
        location: searchParams.get('location') || undefined,
        min_rating: searchParams.get('rating') || undefined,
        limit: 50
      };
      const response = await reviewsAPI.getAll(params);
      setReviews(response.data);
    } catch (err) {
      console.error('Error fetching reviews:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (location) params.set('location', location);
    if (minRating) params.set('rating', minRating);
    setSearchParams(params);
  };

  const clearFilters = () => {
    setSearch('');
    setLocation('');
    setMinRating('');
    setSearchParams({});
  };

  const hasFilters = search || location || minRating;

  return (
    <main className="reviews-page">
      <div className="reviews-header">
        <div className="reviews-header-content">
          <h1 className="reviews-title">Bar Reviews</h1>
          <p className="reviews-subtitle">
            Discover the best bars through honest, detailed reviews from fellow enthusiasts
          </p>
        </div>
        
        {isAuthenticated ? (
          <Link to="/write-review" className="btn btn-primary">
            <PenSquare size={18} />
            Write Review
          </Link>
        ) : (
          <button 
            className="btn btn-primary"
            onClick={() => onAuthClick('login')}
          >
            Sign In to Review
          </button>
        )}
      </div>

      <form className="search-bar" onSubmit={handleSearch}>
        <div className="search-inputs">
          <div className="search-field">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search bars or reviews..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="search-field">
            <Filter size={18} className="search-icon" />
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="search-input"
            >
              <option value="">All Locations</option>
              {/* {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))} */}
            </select>
          </div>
          
          <select
            value={minRating}
            onChange={(e) => setMinRating(e.target.value)}
            className="rating-select"
          >
            <option value="">Any Rating</option>
            <option value="4">4+ Stars</option>
            <option value="4.5">4.5+ Stars</option>
            <option value="5">5 Stars</option>
          </select>
        </div>
        
        <div className="search-actions">
          <button type="submit" className="btn btn-primary">
            Search
          </button>
          {hasFilters && (
            <button 
              type="button" 
              className="btn btn-ghost"
              onClick={clearFilters}
            >
              Clear
            </button>
          )}
        </div>
      </form>

      <div className="reviews-content">
        {loading ? (
          <div className="reviews-grid">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="loading-card"></div>
            ))}
          </div>
        ) : reviews.length > 0 ? (
          <>
            <p className="results-count">
              {reviews.length} review{reviews.length !== 1 ? 's' : ''} found
            </p>
            <div className="reviews-grid">
              {reviews.map((review, index) => (
                <ReviewCard key={review.id} review={review} index={index} />
              ))}
            </div>
          </>
        ) : (
          <div className="empty-state">
            <h3>No reviews found</h3>
            <p>
              {hasFilters 
                ? 'Try adjusting your search filters'
                : 'Be the first to share your bar experience!'
              }
            </p>
            {!hasFilters && isAuthenticated && (
              <Link to="/write-review" className="btn btn-outline" style={{ marginTop: '1.5rem' }}>
                Write the First Review
              </Link>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
