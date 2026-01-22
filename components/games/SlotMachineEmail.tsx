import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';

interface SlotMachineEmailProps {
  value: string;
  onChange: (val: string) => void;
}

const EMAIL_OPTIONS = [
  "marketing_wizard_99@omnisend.com",
  "spam_king_123@aol.com",
  "noreply_please@hotmail.com",
  "ceo_of_internet@gmail.com",
  "super_secure_email@protonmail.com",
  "definitely_not_a_bot@yahoo.com",
  "hello@omnisend.com"
];

export const SlotMachineEmail: React.FC<SlotMachineEmailProps> = ({ value, onChange }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const pullLever = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    let iterations = 0;
    
    timerRef.current = setInterval(() => {
      const randomEmail = EMAIL_OPTIONS[Math.floor(Math.random() * EMAIL_OPTIONS.length)];
      onChange(randomEmail);
      iterations++;
      if (iterations >= 20) {
        if (timerRef.current) clearInterval(timerRef.current);
        setIsSpinning(false);
      }
    }, 80);
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-omni-black">Sender's email address</label>
      
      <div className="flex items-stretch gap-4">
        {/* The Display */}
        <div className="flex-1 h-12 bg-gray-50 border border-gray-200 rounded-md flex items-center justify-start px-3 overflow-hidden shadow-sm relative">
          <span className={`text-sm text-omni-black ${isSpinning ? 'blur-sm opacity-50' : ''}`}>
            {value || "Pull lever to generate email"}
          </span>
        </div>

        {/* The Lever */}
        <div className="relative w-12 shrink-0">
            <div className="absolute right-3 top-1 bottom-1 w-1.5 bg-gray-200 rounded-full"></div>
            <motion.div 
                className="absolute right-0 top-1 w-8 h-8 flex items-center justify-center cursor-pointer"
                animate={isSpinning ? { rotate: 45, y: 10 } : { rotate: 0, y: 0 }}
                whileHover={{ scale: 1.1 }}
                onClick={pullLever}
            >
                <div className="w-6 h-6 bg-omni-black rounded-full shadow-md border-2 border-white"></div>
                <div className="absolute right-6 top-3 w-4 h-1.5 bg-gray-400 origin-right"></div>
            </motion.div>
        </div>
      </div>
    </div>
  );
};