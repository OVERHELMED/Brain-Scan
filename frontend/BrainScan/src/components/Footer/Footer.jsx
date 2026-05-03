import { Brain, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer" id="main-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="footer-logo-icon">
                <Brain size={18} />
              </div>
              <div className="footer-logo-text">
                Brain<span>Scan</span> AI
              </div>
            </div>
            <p className="footer-desc">
              AI-powered multi-grade brain tumor classification system for
              medical professionals. Final year college project.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/dashboard">Dashboard</Link></li>
              <li><Link to="/upload">Upload Scan</Link></li>
              <li><Link to="/history">Scan History</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="footer-column">
            <h4>Resources</h4>
            <ul>
              <li><a href="#">Documentation</a></li>
              <li><a href="#">Research Paper</a></li>
              <li><a href="#">Model Details</a></li>
              <li><a href="#">FAQ</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-column">
            <h4>Contact</h4>
            <div className="footer-contact-item">
              <Mail size={14} />
              <span>brainscan@university.edu</span>
            </div>
            <div className="footer-contact-item">
              <Phone size={14} />
              <span>+91 98765 43210</span>
            </div>
            <div className="footer-contact-item">
              <MapPin size={14} />
              <span>CS Department, University</span>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <span>© 2026 BrainScan AI — College Final Year Project</span>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
