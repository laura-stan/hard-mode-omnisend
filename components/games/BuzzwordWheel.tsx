import React, { useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useSnarky } from '../../contexts/SnarkyContext';
import { Sparkles } from 'lucide-react';

interface BuzzwordWheelProps {
  value: string;
  onChange: (val: string) => void;
}

const BUZZWORDS = [
  "Synergy", "Blast", "Explosive", "ROI", "Conversion", "Hurry", "Q4", "Pipeline", 
  "Growth", "Hack", "Viral", "Scale", "Deep-dive", "Unpack", "Leverage", "Pivot"
];

export const BuzzwordWheel: React.FC<BuzzwordWheelProps> = ({ value, onChange }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const controls = useAnimation();
  const { speak } = useSnarky();

  const handleSpin = async () => {
    if (isSpinning) return;
    setIsSpinning(true);
    const rotations = 5 + Math.random() * 5;
    const totalRotate = rotations * 360 + Math.random() * 360;

    await controls.start({
      rotate: totalRotate,
      transition: { duration: 3, ease: "circOut" }
    });

    const normalizedAngle = totalRotate % 360;
    const sliceDeg = 360 / BUZZWORDS.length;
    const wordIndex = Math.floor(((360 - normalizedAngle) % 360) / sliceDeg);
    const landedWord = BUZZWORDS[wordIndex];
    
    // Check for duplicates
    if (!value.includes(landedWord)) {
        onChange((value ? value + " " : "") + landedWord);
        speak(`"${landedWord}" added. Very professional.`);
    } else {
        speak(`"${landedWord}" again? You really love that word. I skipped it.`);
    }

    setIsSpinning(false);
    controls.set({ rotate: normalizedAngle });
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-omni-black">Preheader</label>

      <div className="flex flex-col md:flex-row items-center gap-6 bg-gray-50 border border-gray-200 rounded-md p-4">
        <div className="relative w-32 h-32 flex-shrink-0">
           <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-2 z-10 w-3 h-4 bg-omni-black clip-path-polygon"></div>
           <motion.div 
             className="w-full h-full rounded-full overflow-hidden border-4 border-white shadow-sm"
             animate={controls}
             style={{ background: '#1A1A1A' }}
           >
              {BUZZWORDS.map((word, i) => {
                  const angle = (360 / BUZZWORDS.length) * i;
                  return (
                      <div 
                        key={i}
                        className="absolute top-1/2 left-1/2 w-[50%] h-[1px] origin-left bg-white/20"
                        style={{ transform: `rotate(${angle}deg)` }}
                      />
                  )
              })}
           </motion.div>
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm text-[8px] font-bold text-omni-black">
               OMNI
           </div>
        </div>

        <div className="flex-1 w-full space-y-3">
            <div className="relative">
                <input 
                    type="text" 
                    value={value}
                    readOnly
                    placeholder="Spin for wisdom..."
                    className="w-full border border-gray-200 rounded-md py-2 px-3 bg-white text-omni-black text-sm shadow-sm"
                />
                 <div className="absolute right-2 top-1/2 -translate-y-1/2">
                    <div className="bg-indigo-500 text-white p-1 rounded-sm">
                        <Sparkles size={12} />
                    </div>
                </div>
            </div>
            <button 
                onClick={handleSpin}
                disabled={isSpinning}
                className="w-full bg-omni-black text-white py-2 rounded-md font-medium text-sm hover:bg-gray-800 disabled:opacity-50 transition-all shadow-sm"
            >
                {isSpinning ? "Generating..." : "Generate corporate buzzword"}
            </button>
        </div>
      </div>
    </div>
  );
};