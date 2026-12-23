import { AnimatePresence, MotionConfig } from 'framer-motion';
import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer.jsx';
import { MobileContactBar } from './components/MobileContactBar.jsx';
import { Navbar } from './components/Navbar.jsx';
import { Preloader } from './components/Preloader.jsx';
import { ScrollProgress } from './components/ScrollProgress.jsx';
import { SeoHead } from './components/SeoHead.jsx';
import { LanguageProvider } from './context/LanguageContext.jsx';
import { AboutPage } from './pages/AboutPage.jsx';
import { ContactPage } from './pages/ContactPage.jsx';
import { DoctorProfilePage } from './pages/DoctorProfilePage.jsx';
import { DoctorsPage } from './pages/DoctorsPage.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { NotFoundPage } from './pages/NotFoundPage.jsx';
import { PatientCarePage } from './pages/PatientCarePage.jsx';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage.jsx';
import { ServicesPage } from './pages/ServicesPage.jsx';
import { TermsPage } from './pages/TermsPage.jsx';
import { TreatmentPage } from './pages/TreatmentPage.jsx';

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
        <Route
          path="/doctors/dr-akash-sutariya"
          element={<Navigate to="/doctors/dr-aakash-sutariya" replace />}
        />
        <Route path="/doctors/:doctorId" element={<DoctorProfilePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<TreatmentPage />} />
        <Route path="/patient-care" element={<PatientCarePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <SeoHead />
          <ScrollToTop />
          <Preloader />
          <ScrollProgress />
          <div className="flex min-h-screen flex-col bg-white">
            <Navbar />
            <main className="flex-1">
              <AnimatedRoutes />
            </main>
            <Footer />
            <MobileContactBar />
          </div>
        </BrowserRouter>
      </LanguageProvider>
    </MotionConfig>
  );
}
