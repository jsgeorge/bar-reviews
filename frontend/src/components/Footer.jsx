import { Instagram, Twitter, Youtube } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="footer-text">
          © {new Date().getFullYear()} Hipster's Bar Reviews. Drink responsibly. Review honestly.
        </p>
        
        <div className="social-links">
          <a href="#" aria-label="Instagram">
            <Instagram size={18} />
          </a>
          <a href="#" aria-label="Twitter">
            <Twitter size={18} />
          </a>
          <a href="#" aria-label="YouTube">
            <Youtube size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
