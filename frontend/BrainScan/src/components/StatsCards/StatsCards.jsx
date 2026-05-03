import { FileSearch, ShieldCheck, HeartPulse, Target } from 'lucide-react';
import { TrendingUp } from 'lucide-react';
import './StatsCards.css';

function StatsCards({ history = [], loading = false }) {
  const totalScans = history.length;
  const tumorsDetected = history.filter(s => s.prediction && s.prediction.toLowerCase() !== 'notumor').length;
  const healthyScans = history.filter(s => s.prediction && s.prediction.toLowerCase() === 'notumor').length;
  const avgConfidence = totalScans > 0 
    ? (history.reduce((acc, curr) => acc + (curr.confidence || 0), 0) / totalScans).toFixed(1) 
    : '99.2';

  const stats = [
    {
      icon: <FileSearch size={22} />,
      iconClass: 'blue',
      number: loading ? '...' : totalScans.toLocaleString(),
      label: 'Total Scans',
      change: '+12%',
      changeDir: 'up',
    },
    {
      icon: <ShieldCheck size={22} />,
      iconClass: 'orange',
      number: loading ? '...' : tumorsDetected.toLocaleString(),
      label: 'Tumors Detected',
      change: '+8%',
      changeDir: 'up',
    },
    {
      icon: <HeartPulse size={22} />,
      iconClass: 'green',
      number: loading ? '...' : healthyScans.toLocaleString(),
      label: 'Healthy Scans',
      change: '+15%',
      changeDir: 'up',
    },
    {
      icon: <Target size={22} />,
      iconClass: 'teal',
      number: loading ? '...' : `${avgConfidence}%`,
      label: 'Avg. Confidence',
      change: '+0.3%',
      changeDir: 'up',
    },
  ];

  return (
    <section className="stats-section" id="stats-section">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div className="card stat-card" key={index} id={`stat-card-${index}`}>
              <div className={`stat-icon ${stat.iconClass}`}>
                {stat.icon}
              </div>
              <div className="stat-info">
                <span className="stat-number">{stat.number}</span>
                <span className="stat-label">{stat.label}</span>
                <span className={`stat-change ${stat.changeDir}`}>
                  <TrendingUp size={12} /> {stat.change}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsCards;
