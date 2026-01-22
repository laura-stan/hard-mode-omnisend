import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface PhaseOneIntroProps {
  onComplete: () => void;
}

export const PhaseOneIntro: React.FC<PhaseOneIntroProps> = ({ onComplete }) => {
  const [btnPosition, setBtnPosition] = useState({ x: 0, y: 0 });

  const handleHover = () => {
    // Jump to a random position
    const range = 120; 
    const newX = (Math.random() - 0.5) * range * 2;
    const newY = (Math.random() - 0.5) * range * 2;
    setBtnPosition({ x: newX, y: newY });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-omni-bg p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-xl w-full text-center relative"
      >
        <div className="mb-8 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-omni-teal text-omni-lime font-black text-3xl shadow-lg shadow-omni-teal/20">
            O
        </div>

        <h1 className="text-5xl md:text-6xl font-black text-omni-black mb-6 tracking-tight leading-tight">
          Not Boring<br/><span className="text-omni-teal">Email Builder</span>
        </h1>
        
        <p className="text-xl text-gray-500 mb-16 font-medium max-w-md mx-auto leading-relaxed">
          Marketing shouldn't be easy. It should be memorable.
        </p>

        <div className="relative h-40 w-full flex justify-center items-center">
          <motion.button
            animate={{ x: btnPosition.x, y: btnPosition.y }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            onMouseEnter={handleHover}
            onClick={onComplete}
            className="bg-omni-black hover:bg-gray-900 text-omni-lime font-bold py-5 px-12 rounded-2xl text-lg shadow-2xl shadow-omni-black/20 transform transition-all z-10 uppercase tracking-widest border border-transparent hover:border-omni-lime/50"
          >
            Enter Hard Mode
          </motion.button>
        </div>
        
        <p className="mt-12 text-xs font-mono text-omni-teal/40 uppercase tracking-widest">
            Proceed at your own risk
        </p>
      </motion.div>
    </div>
  );
};