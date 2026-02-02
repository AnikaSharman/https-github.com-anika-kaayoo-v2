import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './src/pages/Home';
import TechnologyPage from './src/pages/TechnologyPage';
import SolutionsPage from './src/pages/SolutionsPage';
import PartnersPage from './src/pages/PartnersPage';
import FAQPage from './src/pages/FAQPage';
import AboutPage from './src/pages/AboutPage';
import ContactPage from './src/pages/ContactPage';
import CareersPage from './src/pages/CareersPage';
import UniversalMapPage from './src/pages/UniversalMapPage';

const ConditionalLayout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const showNavbar = location.pathname !== '/';
  const isHome = location.pathname === '/';

  return (
    <>
      <div style={{ zoom: '78%' }}>
        {showNavbar && <Navbar />}
      </div>

      <div>
        {children}
      </div>

      <div style={{ zoom: '78%' }}>
        {/* Footer is also scaled to 78% for a consistent "packed" feel */}
        <Footer />
      </div>
    </>
  );
};

const App = () => {
  return (
    <Router basename="/kaayoo/">
      <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-green-500 selection:text-white font-sans">
        <ConditionalLayout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/technology" element={<TechnologyPage />} />
            <Route path="/solutions" element={<SolutionsPage />} />
            <Route path="/partners" element={<PartnersPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/solutions/universal-map" element={<UniversalMapPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FAQPage />} />
          </Routes>
        </ConditionalLayout>
      </div>
    </Router>
  );
};

export default App;