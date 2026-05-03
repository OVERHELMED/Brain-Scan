import { Link } from 'react-router-dom';
import { ArrowRight, Brain, Shield, Zap, Activity } from 'lucide-react';
import './HeroSection.css';

function HeroSection() {
  return (
    <section className="hero-section" id="hero-section">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h2 className="hero-greeting">
              Welcome back, <span>Dr. Rajan</span>
            </h2>
            <p className="hero-subtitle">
              Upload an MRI scan to get AI-powered multi-grade brain tumor
              classification with high accuracy and instant results.
            </p>
            <div className="hero-actions">
              <Link to="/upload" className="btn btn-primary btn-lg" id="upload-cta">
                Upload New Scan <ArrowRight size={18} />
              </Link>
              <Link to="/history" className="btn btn-outline btn-lg" id="history-cta">
                View History
              </Link>
            </div>
            <div className="hero-pills">
              <div className="hero-pill">
                <Shield size={14} /> 99.2% Accuracy
              </div>
              <div className="hero-pill">
                <Zap size={14} /> Instant Results
              </div>
              <div className="hero-pill">
                <Activity size={14} /> 4-Grade Classification
              </div>
            </div>
          </div>

          <div className="hero-illustration">
            <div className="hero-brain-icon">
              <Brain size={80} strokeWidth={1.2} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
