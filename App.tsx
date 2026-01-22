import React, { useState, useEffect, useRef } from 'react';
import { AppPhase } from './types';
import { PhaseOneIntro } from './components/PhaseOneIntro';
import { PhaseTwoScratch } from './components/PhaseTwoScratch';
import { PhaseThreeForm } from './components/PhaseThreeForm';
import { StandardFormView } from './components/StandardFormView';
import { SnarkyProvider, useSnarky } from './contexts/SnarkyContext';

// --- Custom Vegetable Cursor Component ---
const VEGGIES = ['🥦', '🥕', '🌽', '🍆', '🥔', '🍅', '🥒', '🧅', '🫑', '🌶️'];

const VegetableCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [veggieIndex, setVeggieIndex] = useState(0);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };
    
    // Change veggie every 3 seconds
    const interval = setInterval(() => {
      setVeggieIndex(prev => (prev + 1) % VEGGIES.length);
    }, 3000);

    window.addEventListener('mousemove', updatePosition);
    return () => {
      window.removeEventListener('mousemove', updatePosition);
      clearInterval(interval);
    };
  }, []);

  return (
    <div 
      ref={cursorRef}
      className="fixed top-0 left-0 pointer-events-none z-[9999] text-3xl select-none"
      style={{ 
        marginTop: '-12px', 
        marginLeft: '-12px',
        willChange: 'transform'
      }}
    >
      {VEGGIES[veggieIndex]}
    </div>
  );
};

// --- Main App Logic ---
const AppContent: React.FC = () => {
  const [phase, setPhase] = useState<AppPhase>(AppPhase.NORMAL);
  const { speak, setEnabled } = useSnarky();

  // Control Snarky Bot presence
  useEffect(() => {
    setEnabled(phase !== AppPhase.NORMAL);
  }, [phase, setEnabled]);

  // Global Enter Key Blocker
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        e.stopPropagation();
        speak("Nice try. We don't do shortcuts here.");
      }
    };
    
    // Capture phase to ensure we block it before forms submit
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [speak]);

  return (
    <div className={`antialiased text-gray-900 bg-gray-50 min-h-screen font-sans ${phase !== AppPhase.NORMAL ? 'cursor-none' : ''}`}>
      {phase !== AppPhase.NORMAL && <VegetableCursor />}
      
      {(phase === AppPhase.NORMAL || phase === AppPhase.INTRO) ? (
         <StandardFormView onEnableHardMode={() => setPhase(AppPhase.INTRO)} />
      ) : (
         <PhaseThreeForm />
      )}

      {/* Overlays */}
      {phase === AppPhase.INTRO && (
        <PhaseOneIntro onComplete={() => setPhase(AppPhase.SCRATCH)} />
      )}

      {phase === AppPhase.SCRATCH && (
        <PhaseTwoScratch onComplete={() => setPhase(AppPhase.FORM)} />
      )}

    </div>
  );
};

const App: React.FC = () => {
  return (
    <SnarkyProvider>
        <AppContent />
    </SnarkyProvider>
  );
};

export default App;