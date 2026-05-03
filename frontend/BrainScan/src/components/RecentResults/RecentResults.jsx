import { ArrowRight, Brain } from 'lucide-react';
import { Link } from 'react-router-dom';
import './RecentResults.css';

function RecentResults({ history = [], loading = false }) {
  const getGradeClass = (prediction) => {
    if (!prediction) return 'badge-no-tumor';
    const p = prediction.toLowerCase();
    if (p === 'notumor') return 'badge-no-tumor';
    if (p === 'glioma') return 'badge-grade-3';
    if (p === 'meningioma') return 'badge-grade-2';
    if (p === 'pituitary') return 'badge-grade-4';
    return 'badge-grade-1';
  };

  const formatGrade = (prediction) => {
    if (!prediction) return 'N/A';
    if (prediction.toLowerCase() === 'notumor') return 'No Tumor';
    return prediction.charAt(0).toUpperCase() + prediction.slice(1);
  };

  const formatDate = (dateStr) => {
    try {
      if (!dateStr) return 'N/A';
      return new Date(dateStr).toLocaleDateString();
    } catch (e) {
      return 'N/A';
    }
  };

  return (
    <section className="results-section" id="recent-results-section">
      <div className="container">
        <div className="results-header">
          <h2 className="results-title">Recent Scan History</h2>
          <Link to="/history" className="results-view-all" id="view-all-results">
            View All <ArrowRight size={14} />
          </Link>
        </div>

        <div className="card results-card">
          {loading ? (
            <div style={{ padding: '24px' }}>
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="skeleton-row"></div>
              ))}
            </div>
          ) : history.length === 0 ? (
            <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
              <div style={{ 
                width: '64px', height: '64px', borderRadius: '50%', 
                background: 'var(--primary-light)', color: 'var(--primary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 1.5rem auto'
              }}>
                <Brain size={32} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.5rem' }}>No Analysis Records</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: '320px', margin: '0 auto 2rem auto' }}>
                Your scan history is empty. Upload an MRI image to begin your first AI analysis.
              </p>
              <Link to="/upload" className="btn btn-primary" style={{ display: 'inline-flex', padding: '12px 24px' }}>
                Start New Scan
              </Link>
            </div>
          ) : (
            <>
              {/* Desktop Table */}
              <div className="results-table-wrapper">
                <table className="results-table" id="results-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Scan ID</th>
                      <th>Tumor Grade</th>
                      <th>Confidence</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((scan, index) => (
                      <tr key={index}>
                        <td>{formatDate(scan.timestamp)}</td>
                        <td><span className="scan-id">{scan.scan_id?.substring(0, 8) || 'N/A'}...</span></td>
                        <td>
                          <span className={`badge ${getGradeClass(scan.prediction)}`}>
                            {formatGrade(scan.prediction)}
                          </span>
                        </td>
                        <td>{scan.confidence}%</td>
                        <td>
                          <span className="status-badge completed">
                            <span className="status-dot"></span>
                            Completed
                          </span>
                        </td>
                        <td>
                          <Link to="/results" className="result-action">
                            View Report
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="results-mobile-list">
                {history.map((scan, index) => (
                  <div className="results-mobile-card" key={index}>
                    <div className="results-mobile-row">
                      <span className="results-mobile-label">Scan ID</span>
                      <span className="results-mobile-value scan-id">{scan.scan_id?.substring(0, 8) || 'N/A'}...</span>
                    </div>
                    <div className="results-mobile-row">
                      <span className="results-mobile-label">Date</span>
                      <span className="results-mobile-value">{formatDate(scan.timestamp)}</span>
                    </div>
                    <div className="results-mobile-row">
                      <span className="results-mobile-label">Grade</span>
                      <span className={`badge ${getGradeClass(scan.prediction)}`}>{formatGrade(scan.prediction)}</span>
                    </div>
                    <div className="results-mobile-row">
                      <span className="results-mobile-label">Action</span>
                      <Link to="/results" className="result-action">View Report</Link>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default RecentResults;
