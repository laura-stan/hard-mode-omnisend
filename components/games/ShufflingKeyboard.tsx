import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useSnarky } from '../../contexts/SnarkyContext';
import { Delete } from 'lucide-react';

interface ShufflingKeyboardProps {
  value: string;
  onChange: (val: string) => void;
}

const KEYS = "QWERTYUIOPASDFGHJKLZXCVBNM 1234567890".split('');

export const ShufflingKeyboard: React.FC<ShufflingKeyboardProps> = ({ value, onChange }) => {
  const [currentKeys, setCurrentKeys] = useState<string[]>(KEYS);
  const { speak } = useSnarky();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentKeys(prev => {
        const shuffled = [...prev];
        for (let i = shuffled.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
      });
    }, 2500); 
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-omni-black">Campaign name</label>
      
      <div className="bg-white border border-gray-200 rounded-md py-2.5 px-3 mb-3 min-h-[42px] flex items-center justify-between text-omni-black shadow-sm">
          <span className="text-sm">{value || <span className="text-gray-300">Campaign name</span>}</span>
          <button onClick={() => onChange(value.slice(0, -1))} className="text-gray-400 hover:text-red-500">
              <Delete size={16} />
          </button>
      </div>

      <div className="bg-gray-50 p-3 rounded-md border border-gray-100">
        <div className="grid grid-cols-10 gap-1.5">
            {currentKeys.map((char, index) => (
            <motion.button
                layout
                key={`${char}-${index}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="aspect-square bg-white border border-gray-200 text-gray-700 rounded text-xs font-bold hover:bg-omni-teal hover:text-white hover:border-omni-teal transition-colors shadow-sm"
                onClick={() => onChange(value + char)}
            >
                {char}
            </motion.button>
            ))}
        </div>
      </div>
      <p className="text-[10px] text-gray-400">Security keyboard enabled (rotates every 2.5s)</p>
    </div>
  );
};