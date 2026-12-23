import { AnimatePresence, MotionConfig } from 'framer-motion';
import { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer.jsx';
import { Navbar } from './components/Navbar.jsx';
import { Preloader } from './components/Preloader.jsx';
import { ScrollProgress } from './components/ScrollProgress.jsx';
import { LanguageProvider } from './context/LanguageContext.jsx';
import { AboutPage } from './pages/AboutPage.jsx';
import { ContactPage } from './pages/ContactPage.jsx';
import { DoctorProfilePage } from './pages/DoctorProfilePage.jsx';
import { DoctorsPage } from './pages/DoctorsPage.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { PatientCarePage } from './pages/PatientCarePage.jsx';
import { ServicesPage } from './pages/ServicesPage.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/doctors" element={<DoctorsPage />} />
        <Route path="/doctors/:doctorId" element={<DoctorProfilePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/patient-care" element={<PatientCarePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <HashRouter>
          <ScrollToTop />
          <Preloader />
          <ScrollProgress />
          <div className="flex min-h-screen flex-col bg-white">
            <Navbar />
            <main className="flex-1">
              <AnimatedRoutes />
            </main>
            <Footer />
          </div>
        </HashRouter>
      </LanguageProvider>
    </MotionConfig>
  );
}
