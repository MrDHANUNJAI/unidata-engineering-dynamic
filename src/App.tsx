import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';
import { CadModelViewerModal } from './components/CadModelViewerModal';
import { ChatAssistant } from './components/ChatAssistant';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesHubPage } from './pages/ServicesHubPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { CapabilitiesPage } from './pages/CapabilitiesPage';
import { DeliverablesStandardsPage } from './pages/DeliverablesStandardsPage';
import { SectorsPage } from './pages/SectorsPage';
import { OurApproachPage } from './pages/OurApproachPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { NotFoundPage } from './pages/NotFoundPage';

// Helper component to reset scroll position on route change
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export function AppContent() {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const [cadModalOpen, setCadModalOpen] = useState(false);
  const [selectedCadModelId, setSelectedCadModelId] = useState<string>('skid-package-3d');

  const handleOpenConsultation = (serviceTitle?: string) => {
    setSelectedService(serviceTitle || '');
    setConsultationOpen(true);
  };

  const handleCloseConsultation = () => {
    setConsultationOpen(false);
  };

  const handleOpenCadViewer = (modelId?: string) => {
    if (modelId) setSelectedCadModelId(modelId);
    setCadModalOpen(true);
  };

  const handleCloseCadViewer = () => {
    setCadModalOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E293B]">
      <ScrollToTop />
      <Header onOpenConsultation={handleOpenConsultation} onOpenCadViewer={handleOpenCadViewer} />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onOpenConsultation={handleOpenConsultation} onOpenCadViewer={handleOpenCadViewer} />} />
          <Route path="/about-us" element={<AboutPage onOpenConsultation={handleOpenConsultation} />} />
          <Route path="/services" element={<ServicesHubPage onOpenConsultation={handleOpenConsultation} />} />
          <Route path="/services/:slug" element={<ServiceDetailPage onOpenConsultation={handleOpenConsultation} />} />
          <Route path="/capabilities" element={<CapabilitiesPage onOpenConsultation={handleOpenConsultation} />} />
          <Route path="/deliverables-standards" element={<DeliverablesStandardsPage onOpenConsultation={handleOpenConsultation} />} />
          <Route path="/sectors" element={<SectorsPage onOpenConsultation={handleOpenConsultation} />} />
          <Route path="/our-approach" element={<OurApproachPage onOpenConsultation={handleOpenConsultation} />} />
          <Route path="/contact-us" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />

      <ConsultationModal
        isOpen={consultationOpen}
        onClose={handleCloseConsultation}
        servicePreselect={selectedService}
      />

      <CadModelViewerModal
        isOpen={cadModalOpen}
        onClose={handleCloseCadViewer}
        initialModelId={selectedCadModelId}
      />

      <ChatAssistant onOpenConsultation={handleOpenConsultation} />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
