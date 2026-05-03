import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Brain,
  Check,
  Globe,
} from 'lucide-react';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../../firebase/config';
import { brainTumorApi } from '../../brain_tumor_api';
import Loader from '../../components/Loader/Loader';
import './Login.css';

function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    // If already authenticated, redirect to dashboard
    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
    console.log('Checking authentication status:', isAuthenticated);
    if (isAuthenticated) {
      console.log('User already authenticated, redirecting to dashboard...');
      navigate('/dashboard');
    }
  }, [navigate]);

  const handleGoogleLogin = async () => {
    console.log('Starting Google login process...');
    setLoading(true);
    setErrors({});
    try {
      const result = await signInWithPopup(auth, googleProvider);
      console.log('Firebase Authentication successful:', result.user.email);
      
      // Get the ID token
      const idToken = await result.user.getIdToken();
      console.log('ID Token retrieved, syncing with backend...');
      
      // Send token to backend to sync user data to Firestore
      const userData = await brainTumorApi.googleLogin(idToken);
      console.log('Backend synchronization successful:', userData);
      
      // Persist user data in localStorage
      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('isAuthenticated', 'true');
      console.log('User data persisted to localStorage');
      
      setSuccess('Logged in and synced! Redirecting...');
      setTimeout(() => {
        console.log('Redirecting to dashboard now...');
        navigate('/dashboard');
      }, 1200);
    } catch (error) {
      console.error('Login process failed:', error);
      setErrors({ google: 'Google authentication failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page" id="login-page">
      {loading && <Loader message="Signing in..." />}
      {/* ========== Left Panel ========== */}
      <div className="login-left">
        <div className="login-illustration">
          <div className="login-brain-icon">
            <Brain size={48} strokeWidth={1.5} />
          </div>
          <h1 className="login-brand-title">BrainScan AI</h1>
          <p className="login-brand-subtitle">
            Multi-Grade Brain Tumor Classification using Deep Learning & MRI
            Scan Analysis
          </p>
          <div className="login-features">
            <div className="login-feature-item">
              <span className="login-feature-icon">
                <Check size={12} />
              </span>
              AI-Powered MRI Analysis
            </div>
            <div className="login-feature-item">
              <span className="login-feature-icon">
                <Check size={12} />
              </span>
              4-Grade Tumor Classification
            </div>
            <div className="login-feature-item">
              <span className="login-feature-icon">
                <Check size={12} />
              </span>
              Instant Results & Reports
            </div>
          </div>
        </div>
      </div>

      {/* ========== Right Panel ========== */}
      <div className="login-right">
        <div className="login-form-wrapper">
          {/* Title */}
          <h2 className="login-form-title">Welcome to BrainScan AI</h2>
          <p className="login-form-desc">
            Sign in to start analyzing brain MRI scans with our advanced deep learning model.
          </p>

          {/* Success Message */}
          {success && (
            <div className="login-success-msg">
              <Check size={16} /> {success}
            </div>
          )}

          {/* Error Message */}
          {errors.google && (
            <div className="login-error-msg" style={{ color: '#ef4444', marginBottom: '1rem', fontSize: '0.875rem', textAlign: 'center' }}>
              {errors.google}
            </div>
          )}

          {/* Social Login */}
          <div className="login-social-row" style={{ marginTop: '2rem' }}>
            <button 
              className="login-social-btn" 
              id="google-login" 
              onClick={handleGoogleLogin}
              disabled={loading}
              type="button"
              style={{ width: '100%', justifyContent: 'center', gap: '12px', padding: '14px' }}
            >
              {loading ? (
                'Connecting...'
              ) : (
                <>
                  <Globe size={20} /> Continue with Google
                </>
              )}
            </button>
          </div>

          {/* Footer */}
          <p className="login-footer-text" style={{ marginTop: '3rem', opacity: 0.7 }}>
            Secure authentication powered by Firebase
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
