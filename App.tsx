import React, { useState } from 'react';
import { DesignAuditPreview } from './design-audit-preview/DesignAuditPreview';
import { CurriculumPage } from './CurriculumPage';
import { BusinessKPIsPage } from './BusinessKPIsPage';
import { ContactPage } from './ContactPage';
import CumulativeEffortCalculator from './CumulativeEffortCalculator';
import { PORTAL_ENDPOINTS } from './config/endpoints';

type ViewState = 'landing' | 'curriculum' | 'business-kpis' | 'contact' | 'cei-calculator';

export default function App() {
  const [view, setView] = useState<ViewState>('landing');
  const [scrollPos, setScrollPos] = useState(0);

  // Navigate to target page
  const handleNavigate = (page: string) => {
    setScrollPos(window.scrollY);
    if (page === 'curriculum') setView('curriculum');
    else if (page === 'business-kpis') setView('business-kpis');
    else if (page === 'contact') setView('contact');
    else if (page === 'cei-calculator') setView('cei-calculator');
    else setView('landing');
    window.scrollTo(0, 0);
  };

  // Back button functionality: restores scroll position
  const goBack = () => {
    setView('landing');
    setTimeout(() => {
      window.scrollTo(0, scrollPos);
    }, 0);
  };

  // Enroll button: direct express single-item checkout
  const goToEnroll = () => {
    window.location.href = PORTAL_ENDPOINTS.buyCourse(61);
  };

  // Render secondary sub-pages if navigated away from landing
  if (view === 'curriculum') {
    return <CurriculumPage onBack={goBack} onEnroll={goToEnroll} />;
  }

  if (view === 'business-kpis') {
    return <BusinessKPIsPage onBack={goBack} onEnroll={goToEnroll} />;
  }

  if (view === 'contact') {
    return <ContactPage onBack={goBack} />;
  }

  if (view === 'cei-calculator') {
    return <CumulativeEffortCalculator onBack={goBack} onNavigate={handleNavigate} />;
  }

  return (
    <DesignAuditPreview onNavigate={handleNavigate} />
  );
}
