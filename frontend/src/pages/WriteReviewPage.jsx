import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Calendar, ImageIcon, Loader, ArrowLeft } from 'lucide-react';
import { reviewsAPI } from '../api';
import { useAuth } from '../context/AuthContext';
import StarRating from '../components/StarRating';
import './WriteReviewPage.css';

export default function WriteReviewPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    bar_name: '',
    location: '',
    title: '',
    content: '',
    rating: 0,
    atmosphere_rating: 0,
    drink_quality_rating: 0,
    service_rating: 0,
    value_rating: 0,
    image_url: '',
    visit_date: ''
  });

  if (!isAuthenticated) {
    navigate('/');
    return null;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleRatingChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.rating === 0) {
      setError('Please select an overall rating');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const submitData = {
        ...formData,
        atmosphere_rating: formData.atmosphere_rating || null,
        drink_quality_rating: formData.drink_quality_rating || null,
        service_rating: formData.service_rating || null,
        value_rating: formData.value_rating || null,
        image_url: formData.image_url || null,
        visit_date: formData.visit_date ? new Date(formData.visit_date).toISOString() : null
      };

      await reviewsAPI.create(submitData);
      navigate('/my-reviews');
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to create review');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="write-review-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={18} />
        Back
      </button>

      <div className="write-review-container">
        <header className="write-review-header">
          <h1 className="write-review-title">Write a Review</h1>
          <p className="write-review-subtitle">
            Share your bar experience with the community
          </p>
        </header>

        <form className="review-form" onSubmit={handleSubmit}>
          {/* Bar Info Section */}
          <section className="form-section">
            <h2 className="section-label">Bar Information</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="bar_name">Bar Name *</label>
                <input
                  type="text"
                  id="bar_name"
                  name="bar_name"
                  className="form-input"
                  placeholder="e.g., The Whiskey Library"
                  value={formData.bar_name}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label" htmlFor="location">Location *</label>
                <div className="input-with-icon">
                  <MapPin size={18} className="input-icon" />
                  <input
                    type="text"
                    id="location"
                    name="location"
                    className="form-input with-icon"
                    placeholder="e.g., Portland, OR"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="visit_date">Visit Date</label>
                <div className="input-with-icon">
                  <Calendar size={18} className="input-icon" />
                  <input
                    type="date"
                    id="visit_date"
                    name="visit_date"
                    className="form-input with-icon"
                    value={formData.visit_date}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="image_url">Image URL</label>
                <div className="input-with-icon">
                  <ImageIcon size={18} className="input-icon" />
                  <input
                    type="url"
                    id="image_url"
                    name="image_url"
                    className="form-input with-icon"
                    placeholder="https://..."
                    value={formData.image_url}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Ratings Section */}
          <section className="form-section">
            <h2 className="section-label">Ratings</h2>
            
            <div className="rating-row main-rating">
              <label className="rating-label">Overall Rating *</label>
              <StarRating
                rating={formData.rating}
                onChange={(value) => handleRatingChange('rating', value)}
                size={28}
              />
            </div>

            <div className="sub-ratings">
              <div className="rating-row">
                <label className="rating-label">Atmosphere</label>
                <StarRating
                  rating={formData.atmosphere_rating}
                  onChange={(value) => handleRatingChange('atmosphere_rating', value)}
                  size={20}
                />
              </div>
              
              <div className="rating-row">
                <label className="rating-label">Drink Quality</label>
                <StarRating
                  rating={formData.drink_quality_rating}
                  onChange={(value) => handleRatingChange('drink_quality_rating', value)}
                  size={20}
                />
              </div>
              
              <div className="rating-row">
                <label className="rating-label">Service</label>
                <StarRating
                  rating={formData.service_rating}
                  onChange={(value) => handleRatingChange('service_rating', value)}
                  size={20}
                />
              </div>
              
              <div className="rating-row">
                <label className="rating-label">Value</label>
                <StarRating
                  rating={formData.value_rating}
                  onChange={(value) => handleRatingChange('value_rating', value)}
                  size={20}
                />
              </div>
            </div>
          </section>

          {/* Review Content Section */}
          <section className="form-section">
            <h2 className="section-label">Your Review</h2>
            
            <div className="form-group">
              <label className="form-label" htmlFor="title">Review Title *</label>
              <input
                type="text"
                id="title"
                name="title"
                className="form-input"
                placeholder="Summarize your experience in a few words"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label className="form-label" htmlFor="content">Review *</label>
              <textarea
                id="content"
                name="content"
                className="form-input form-textarea"
                placeholder="Tell us about your experience. What did you drink? How was the vibe? Would you go back?"
                value={formData.content}
                onChange={handleChange}
                required
                minLength={10}
                rows={8}
              />
              <span className="char-count">{formData.content.length} characters</span>
            </div>
          </section>

          {error && (
            <div className="form-error-message">
              {error}
            </div>
          )}

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => navigate(-1)}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader size={18} className="spinner" />
                  Publishing...
                </>
              ) : (
                'Publish Review'
              )}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
