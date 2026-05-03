import { useState, useEffect } from 'react';
import { Brain } from 'lucide-react';
import './Loader.css';

function Loader({ message = "Processing..." }) {
  const [percentage, setPercentage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPercentage((prev) => {
        if (prev >= 98) return prev;
        const inc = Math.floor(Math.random() * 5) + 1;
        return Math.min(prev + inc, 98);
      });
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loader-overlay">
      <div className="loader-container">
        <div className="loader-visual">
          <div className="loader-ring"></div>
          <div className="loader-ring"></div>
          <div className="loader-ring"></div>
          <div className="loader-brain">
            <Brain size={40} />
          </div>
        </div>
        <div className="loader-text">
          <p>{message}</p>
          <div className="loader-progress-wrapper">
            <div className="loader-progress-bar">
              <div className="loader-progress-fill" style={{ width: `${percentage}%` }}></div>
            </div>
            <span className="loader-percentage">{percentage}%</span>
          </div>
          <div className="loader-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Loader;
