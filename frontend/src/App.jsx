import { useState, useCallback } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';

import HomePage from './pages/HomePage';
import DestinationsPage from './pages/DestinationsPage';
import DestinationDetailPage from './pages/DestinationDetailPage';
import HomestaysPage from './pages/HomestaysPage';
import GuidesPage from './pages/GuidesPage';
import PackagesPage from './pages/PackagesPage';
import FoodPage from './pages/FoodPage';
import GalleryPage from './pages/GalleryPage';
import MapWeatherPage from './pages/MapWeatherPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3800);
  }, []);

  return (
    <AuthProvider>
      <BrowserRouter>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<HomePage showToast={showToast} />} />
              <Route path="/destinations" element={<DestinationsPage />} />
              <Route path="/destinations/:id" element={<DestinationDetailPage showToast={showToast} />} />
              <Route path="/homestays" element={<HomestaysPage showToast={showToast} />} />
              <Route path="/guides" element={<GuidesPage showToast={showToast} />} />
              <Route path="/packages" element={<PackagesPage showToast={showToast} />} />
              <Route path="/food" element={<FoodPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/map-weather" element={<MapWeatherPage />} />
              <Route path="/login" element={<LoginPage showToast={showToast} />} />
              <Route path="/register" element={<RegisterPage showToast={showToast} />} />
              <Route path="/dashboard" element={<UserDashboard showToast={showToast} />} />
              <Route path="/admin" element={<AdminDashboard showToast={showToast} />} />
            </Routes>
          </main>
          <Footer />
          <Toast toast={toast} />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
