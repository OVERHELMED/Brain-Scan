import { useState, useEffect } from 'react';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import Login from './pages/Login/Login';
import Dashboard from './pages/Dashboard/Dashboard';
import Result from './pages/Result/Result';
import Loader from './components/Loader/Loader';
import './index.css';

const ProtectedRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/login" replace />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/dashboard',
    element: <ProtectedRoute><Dashboard /></ProtectedRoute>,
  },
  {
    path: '/upload',
    element: <ProtectedRoute><Result /></ProtectedRoute>,
  },
  {
    path: '/results',
    element: <ProtectedRoute><Result /></ProtectedRoute>,
  },
  {
    path: '/history',
    element: <ProtectedRoute><Dashboard /></ProtectedRoute>,
  },
  {
    path: '/about',
    element: <ProtectedRoute><Dashboard /></ProtectedRoute>,
  },
]);

function App() {
  const [initialLoading, setInitialLoading] = useState(true);

  useEffect(() => {
    // Theme initialization
    const savedTheme = localStorage.getItem('theme');
    const isDark = savedTheme ? savedTheme === 'dark' : true; // Default to true (dark)
    
    if (isDark) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }

    // Simulate initial app initialization
    const timer = setTimeout(() => {
      setInitialLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  if (initialLoading) {
    return <Loader message="Initializing BrainScan AI..." />;
  }

  return <RouterProvider router={router} />;
}

export default App;
