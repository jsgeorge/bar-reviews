import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import HomePage from './pages/HomePage';
import ReviewsPage from './pages/ReviewsPage';
import WriteReviewPage from './pages/WriteReviewPage';
import MyReviewsPage from './pages/MyReviewsPage';
import ReviewDetailPage from './pages/ReviewDetailPage';

function App() {
  const [authModal, setAuthModal] = useState({ open: false, mode: 'login' });

  const openAuthModal = (mode = 'login') => {
    setAuthModal({ open: true, mode });
  };

  const closeAuthModal = () => {
    setAuthModal({ open: false, mode: 'login' });
  };

  const switchAuthMode = () => {
    setAuthModal(prev => ({
      ...prev,
      mode: prev.mode === 'login' ? 'register' : 'login'
    }));
  };

  return (
    <div className="app">
      <Navbar onAuthClick={openAuthModal} />
      
      <Routes>
        <Route path="/" element={<HomePage onAuthClick={openAuthModal} />} />
        <Route path="/reviews" element={<ReviewsPage onAuthClick={openAuthModal} />} />
        <Route path="/reviews/:id" element={<ReviewDetailPage />} />
        <Route path="/write-review" element={<WriteReviewPage />} />
        <Route path="/my-reviews" element={<MyReviewsPage />} />
      </Routes>
      
      <Footer />

      {authModal.open && (
        <AuthModal
          mode={authModal.mode}
          onClose={closeAuthModal}
          onSwitchMode={switchAuthMode}
        />
      )}
    </div>
  );
}

export default App;
