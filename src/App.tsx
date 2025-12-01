import { useState, useEffect } from 'react';
import CoverSlide from './components/CoverSlide';
import BusinessScopeSlide from './components/BusinessScopeSlide';
import CurrentChallengesSlide from './components/CurrentChallengesSlide';
import MVPBlockDiagramSlide from './components/MVPBlockDiagramSlide';
import FinancialLeasingSlide from './components/FinancialLeasingSlide';
import ContractAssetLinkageSlide from './components/ContractAssetLinkageSlide';
import MultiBranchSyncSlide from './components/MultiBranchSyncSlide';
import PermissionsSecuritySlide from './components/PermissionsSecuritySlide';
import ReportingSystemSlide from './components/ReportingSystemSlide';
import ERPScalabilitySlide from './components/ERPScalabilitySlide';
import FigmaPrototypeSlide from './components/FigmaPrototypeSlide';
import SystemArchitectureSlide from './components/SystemArchitectureSlide';
import ImplementationConfidenceSlide from './components/ImplementationConfidenceSlide';
import DemoPlaceholderSlide from './components/DemoPlaceholderSlide';
import NextStepsSlide from './components/NextStepsSlide';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    <CoverSlide key="cover" />,
    <BusinessScopeSlide key="business" />,
    <CurrentChallengesSlide key="challenges" />,
    <MVPBlockDiagramSlide key="diagram" />,
    <FinancialLeasingSlide key="leasing" />,
    <ContractAssetLinkageSlide key="linkage" />,
    <MultiBranchSyncSlide key="sync" />,
    <PermissionsSecuritySlide key="permissions" />,
    <ReportingSystemSlide key="reporting" />,
    <ERPScalabilitySlide key="scalability" />,
    <FigmaPrototypeSlide key="figma" />,
    <SystemArchitectureSlide key="architecture" />,
    <ImplementationConfidenceSlide key="confidence" />,
    <DemoPlaceholderSlide key="demo" />,
    <NextStepsSlide key="next" />
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        nextSlide();
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        prevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  return (
    <div className="h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col" dir="rtl">
      {/* Presentation Container */}
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full h-full bg-white overflow-hidden relative">
          {/* Slides */}
          <div className="w-full h-full overflow-y-auto">
            {slides[currentSlide]}
          </div>

          {/* Slide Counter */}
          <div className="absolute bottom-6 left-6 bg-slate-900/80 text-white px-4 py-2 rounded-full backdrop-blur-sm z-10">
            <span className="font-medium">{currentSlide + 1} / {slides.length}</span>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 left-8 flex items-center gap-4 z-10">
        <div className="flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all ${index === currentSlide
                  ? 'w-8 bg-blue-600'
                  : 'w-2 bg-slate-400 hover:bg-slate-600'
                }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
