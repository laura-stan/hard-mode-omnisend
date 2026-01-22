import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { GauntletStage } from '../../types';
import { useSnarky } from '../../contexts/SnarkyContext';
import { Activity, Grid } from 'lucide-react';
import confetti from 'canvas-confetti';

interface EndgameGauntletProps {
  onVictory: () => void;
  onFail: () => void;
}

export const EndgameGauntlet: React.FC<EndgameGauntletProps> = ({ onVictory, onFail }) => {
  const [stage, setStage] = useState<GauntletStage>(GauntletStage.MATH);
  const { speak } = useSnarky();

  // STAGE 0: MATH
  const [mathAns, setMathAns] = useState('');
  const [mathProblem, setMathProblem] = useState({ a: 2, b: 3 });

  // Initialize random math on mount
  useEffect(() => {
    setMathProblem({
        a: Math.floor(Math.random() * 8) + 1, // 1-9
        b: Math.floor(Math.random() * 8) + 1  // 1-9
    });
  }, []);

  const handleMathCheck = () => {
    const sum = mathProblem.a + mathProblem.b;
    if (mathAns.trim() === sum.toString()) {
        setStage(GauntletStage.TETRIS);
    } else { 
        speak(`It was ${sum}. Embarrassing.`); 
        onFail(); 
    }
  };

  // STAGE 2: TETRIS (Falling Blocks)
  const [blocks, setBlocks] = useState<{id: number, x: number, y: number, color: string}[]>([]);
  const [score, setScore] = useState(0);
  
  useEffect(() => {
    if (stage === GauntletStage.TETRIS) {
        const spawn = setInterval(() => {
             const colors = ['bg-omni-teal', 'bg-omni-lime', 'bg-omni-black', 'bg-gray-400'];
             setBlocks(prev => [...prev, { 
                 id: Date.now(), x: Math.floor(Math.random() * 85), y: 0,
                 color: colors[Math.floor(Math.random() * colors.length)]
             }]);
        }, 500);

        const drop = setInterval(() => {
            setBlocks(prev => {
                const moved = prev.map(b => ({ ...b, y: b.y + 2 })); 
                if (moved.some(b => b.y > 90)) {
                    speak("Blocks hit the floor. Clean up on Aisle You."); 
                    onFail(); 
                    return [];
                }
                return moved;
            });
        }, 50);

        return () => { clearInterval(spawn); clearInterval(drop); };
    }
  }, [stage, speak, onFail]);

  const clickBlock = (id: number) => {
     setBlocks(prev => prev.filter(b => b.id !== id));
     setScore(s => {
         const newS = s + 1;
         if (newS >= 10) setStage(GauntletStage.CONNECTIONS);
         return newS;
     });
  };

  // STAGE 3: CONNECTIONS
  // Categories: Food, Metrics, Time, Buzzwords
  const GRID_WORDS = [
      { t: "Pizza", c: "Food" }, { t: "Open Rate", c: "Metric" }, { t: "Tuesday", c: "Time" }, { t: "Synergy", c: "Buzzword" },
      { t: "Burger", c: "Food" }, { t: "CTR", c: "Metric" }, { t: "Taco", c: "Food" }, { t: "Leverage", c: "Buzzword" },
      { t: "Bounce", c: "Metric" }, { t: "Fries", c: "Food" }, { t: "Churn", c: "Metric" }, { t: "Friday", c: "Time" },
      { t: "Blast", c: "Buzzword" }, { t: "Sunday", c: "Time" }, { t: "ROI", c: "Buzzword" }, { t: "Monday", c: "Time" }
  ]; 
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  
  const toggleWord = (word: string) => {
      if (selectedWords.includes(word)) setSelectedWords(s => s.filter(w => w !== word));
      else if (selectedWords.length < 4) setSelectedWords(s => [...s, word]);
  };

  const checkConnections = () => {
     const metrics = ["Open Rate", "CTR", "Bounce", "Churn"];
     if (selectedWords.length === 4 && selectedWords.every(w => metrics.includes(w))) {
         confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 }, colors: ['#02564E', '#C4FC88', '#ffffff'] });
         setTimeout(() => setStage(GauntletStage.VICTORY), 1000);
     } else {
         speak("Those don't go together. Unlike you and failure."); 
         setSelectedWords([]);
     }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-omni-teal/90 backdrop-blur-md p-6">
       <motion.div 
         className="bg-white w-full max-w-lg rounded-[2rem] overflow-hidden shadow-2xl relative"
         initial={{ scale: 0.9, opacity: 0 }}
         animate={{ scale: 1, opacity: 1 }}
       >
          <div className="bg-omni-black p-6 flex items-center justify-center gap-3">
              <Activity className="text-omni-lime" />
              <h2 className="text-white font-black uppercase tracking-widest text-lg">Final Verification</h2>
          </div>

          <div className="p-10">
             {/* STAGE 0: MATH */}
             {stage === GauntletStage.MATH && (
                 <div className="text-center">
                     <h3 className="text-2xl font-bold text-omni-black mb-2">Math Challenge</h3>
                     <p className="mb-8 text-gray-500 text-sm">Prove you are human.</p>
                     <p className="mb-6 text-4xl font-black text-omni-teal">{mathProblem.a} + {mathProblem.b}</p>
                     <input 
                        type="text" autoFocus
                        className="border-2 border-gray-200 p-4 rounded-xl w-full text-center text-2xl font-bold mb-6 outline-none focus:border-omni-teal"
                        placeholder="?"
                        value={mathAns} onChange={e => setMathAns(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleMathCheck()}
                     />
                     <button onClick={handleMathCheck} className="block w-full bg-omni-black text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition">VERIFY</button>
                 </div>
             )}

             {/* STAGE 2: TETRIS */}
             {stage === GauntletStage.TETRIS && (
                 <div className="text-center">
                     <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-omni-black">Security Blocks</h3>
                        <span className="bg-omni-bg text-omni-teal px-3 py-1 rounded-full text-xs font-bold">{score}/10</span>
                     </div>
                     <p className="text-xs text-gray-400 mb-2">Tap blocks before they hit the bottom</p>
                     <div className="relative w-full h-[320px] bg-gray-50 overflow-hidden rounded-2xl border-2 border-gray-100 select-none cursor-crosshair">
                         {blocks.map(b => (
                             <div 
                                key={b.id} 
                                onMouseDown={(e) => {e.preventDefault(); clickBlock(b.id);}}
                                onTouchStart={(e) => {e.preventDefault(); clickBlock(b.id);}}
                                className={`absolute w-12 h-12 rounded-lg cursor-pointer shadow-sm active:scale-95 transition-transform ${b.color}`}
                                style={{ top: `${b.y}%`, left: `${b.x}%` }}
                             ></div>
                         ))}
                     </div>
                 </div>
             )}

             {/* STAGE 3: CONNECTIONS */}
             {stage === GauntletStage.CONNECTIONS && (
                 <div className="text-center">
                     <h3 className="text-xl font-bold mb-2 flex items-center justify-center gap-2 text-omni-black"><Grid size={20} /> Grouping</h3>
                     <p className="mb-6 text-xs font-bold uppercase tracking-wide text-gray-400">Select 4 Email Metrics</p>
                     <div className="grid grid-cols-4 gap-3 mb-8">
                         {GRID_WORDS.map((w, i) => (
                             <button
                                key={i} onClick={() => toggleWord(w.t)}
                                className={`
                                    p-2 text-[10px] font-bold rounded-xl transition-all aspect-square flex items-center justify-center shadow-sm border
                                    ${selectedWords.includes(w.t) 
                                        ? 'bg-omni-teal text-white border-omni-teal scale-95' 
                                        : 'bg-white border-gray-100 text-gray-600 hover:border-omni-lime'}
                                `}
                             >
                                 {w.t}
                             </button>
                         ))}
                     </div>
                     <button 
                        onClick={checkConnections} 
                        className="w-full bg-omni-black text-omni-lime py-4 rounded-xl font-bold tracking-widest disabled:opacity-50 hover:bg-gray-900 transition-colors shadow-lg"
                        disabled={selectedWords.length !== 4}
                     >
                         SUBMIT
                     </button>
                 </div>
             )}

             {/* STAGE 4: VICTORY */}
             {stage === GauntletStage.VICTORY && (
                 <div className="text-center">
                     <div className="w-20 h-20 bg-omni-teal rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl border-4 border-omni-lime">
                        <span className="text-4xl">😌</span>
                     </div>
                     <h3 className="text-2xl font-black text-omni-black mb-4 leading-tight">
                         Appreciating now how<br/>boring Omnisend is?
                     </h3>
                     <p className="text-sm text-gray-500 mb-8 font-medium">
                         Sometimes, "boring" email marketing is exactly what you want.
                     </p>
                     <button 
                        onClick={onVictory} 
                        className="w-full bg-omni-black text-omni-lime py-4 rounded-xl font-bold tracking-widest hover:bg-gray-900 transition-colors shadow-lg flex items-center justify-center gap-2"
                     >
                         YES, TAKE ME BACK
                     </button>
                 </div>
             )}
          </div>
       </motion.div>
    </div>
  );
};