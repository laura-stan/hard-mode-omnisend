import React, { useState, useEffect, useRef } from 'react';
import { Play, Check, RotateCcw } from 'lucide-react';

interface BouncingSubjectProps {
  value: string;
  onChange: (val: string) => void;
}

export const BouncingSubject: React.FC<BouncingSubjectProps> = ({ value, onChange }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isWon, setIsWon] = useState(false);
  const [isLost, setIsLost] = useState(false);
  const [timer, setTimer] = useState(30);
  const pos = useRef({ x: 20, y: 20 });
  const vel = useRef({ vx: 2, vy: 2 });
  const reqRef = useRef<number>(0);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isPlaying && timer > 0) {
      interval = setInterval(() => { setTimer((t) => t - 1); }, 1000);
    } else if (timer === 0 && isPlaying) {
      setIsPlaying(false);
      setIsLost(true);
    }
    return () => clearInterval(interval);
  }, [isPlaying, timer]);

  const updatePosition = () => {
    if (!containerRef.current || !inputRef.current) return;
    const container = containerRef.current.getBoundingClientRect();
    const input = inputRef.current.getBoundingClientRect();
    pos.current.x += vel.current.vx;
    pos.current.y += vel.current.vy;
    const maxX = container.width - input.width;
    const maxY = container.height - input.height;
    if (pos.current.x <= 0) { pos.current.x = 0; vel.current.vx *= -1; } 
    else if (pos.current.x >= maxX) { pos.current.x = maxX; vel.current.vx *= -1; }
    if (pos.current.y <= 0) { pos.current.y = 0; vel.current.vy *= -1; } 
    else if (pos.current.y >= maxY) { pos.current.y = maxY; vel.current.vy *= -1; }
    inputRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px)`;
    if (isPlaying) reqRef.current = requestAnimationFrame(updatePosition);
  };

  useEffect(() => {
    if (isPlaying) reqRef.current = requestAnimationFrame(updatePosition);
    else if (reqRef.current) cancelAnimationFrame(reqRef.current);
    return () => { if (reqRef.current) cancelAnimationFrame(reqRef.current); };
  }, [isPlaying]);

  const handleStart = () => {
    setIsPlaying(true); setIsLost(false); setIsWon(false); setTimer(30); onChange('');
  };

  const handleDone = () => { if (value.length > 3) { setIsPlaying(false); setIsWon(true); } };

  return (
    <div className="relative space-y-2">
      <div className="flex justify-between items-center">
        <label className="block text-sm font-medium text-omni-black">Subject line</label>
        <div className={`font-mono text-xs font-bold ${timer < 10 ? 'text-red-500' : 'text-gray-400'}`}>
          {isWon ? 'LOCKED' : `00:${timer.toString().padStart(2, '0')}`}
        </div>
      </div>

      <div 
        ref={containerRef}
        className={`relative h-[240px] w-full border border-gray-200 rounded-md overflow-hidden transition-all duration-300 bg-white shadow-sm
          ${isWon ? 'border-omni-teal' : ''}
        `}
      >
        {!isPlaying && !isWon && !isLost && (
          <div className="absolute inset-0 flex items-center justify-center z-10 bg-gray-50/50 backdrop-blur-[1px]">
            <button 
              onClick={handleStart}
              className="flex items-center gap-2 bg-omni-black text-white px-5 py-2.5 rounded-md font-medium text-sm hover:bg-gray-800 transition"
            >
              <Play size={16} fill="currentColor" /> Start typing
            </button>
          </div>
        )}

        {isLost && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10 bg-white/90">
            <p className="text-red-600 font-bold mb-2 text-sm">Session Expired</p>
            <button onClick={handleStart} className="flex items-center gap-2 bg-gray-100 text-gray-900 px-4 py-2 rounded-md text-xs font-bold hover:bg-gray-200">
              <RotateCcw size={14} /> Retry
            </button>
          </div>
        )}

        <div 
          ref={inputRef}
          className="absolute top-0 left-0 w-64 p-1 shadow-lg rounded-md bg-white border border-omni-teal flex gap-2 items-center"
          style={{ willChange: 'transform' }}
        >
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            disabled={!isPlaying && !isWon}
            placeholder={isWon ? "Saved" : "Type subject..."}
            className="flex-1 outline-none text-sm px-2 py-1 font-medium bg-transparent text-omni-black"
            onClick={(e) => e.stopPropagation()} 
          />
          {isPlaying && (
            <button onClick={handleDone} className="bg-omni-teal text-white p-1.5 rounded hover:bg-teal-800 text-[10px] font-bold uppercase">
              OK
            </button>
          )}
          {isWon && <div className="text-omni-teal pr-2"><Check size={16} /></div>}
        </div>
      </div>
    </div>
  );
};