import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import HeroSection from '../../components/HeroSection/HeroSection';
import StatsCards from '../../components/StatsCards/StatsCards';
import QuickUpload from '../../components/QuickUpload/QuickUpload';
import RecentResults from '../../components/RecentResults/RecentResults';
import HowItWorks from '../../components/HowItWorks/HowItWorks';
import Footer from '../../components/Footer/Footer';
import { brainTumorApi } from '../../brain_tumor_api';
import { auth } from '../../firebase/config';
import './Dashboard.css';

function Dashboard() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const token = await auth.currentUser?.getIdToken();
        if (token) {
          const data = await brainTumorApi.fetchHistory(token);
          setHistory(data.history || []);
        }
      } catch (error) {
        console.error('Failed to load dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadHistory();
  }, []);

  return (
    <div className="dashboard-page" id="dashboard-page">
      <Navbar />
      <main>
        <HeroSection />
        <StatsCards history={history} loading={loading} />
        <QuickUpload />
        <RecentResults history={history} loading={loading} />
        <HowItWorks />
      </main>
      <Footer />
    </div>
  );
}

export default Dashboard;
