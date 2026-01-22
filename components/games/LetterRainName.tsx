import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Delete, Trash2, CloudRain } from 'lucide-react';

interface LetterRainNameProps {
  value: string;
  onChange: (val: string) => void;
}

interface Drop {
  id: number;
  char: string;
  x: number;
  y: number;
  speed: number;
}

export const LetterRainName: React.FC<LetterRainNameProps> = ({ value, onChange }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [drops, setDrops] = useState<Drop[]>([]);
  const requestRef = useRef<number>(0);
  const dropsRef = useRef<Drop[]>([]); // Ref to hold drops for the animation loop without stale closures
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

  // Initialize drops
  useEffect(() => {
    const containerWidth = containerRef.current?.offsetWidth || 300;
    const initialDrops: Drop[] = [];
    for (let i = 0; i < 25; i++) {
      initialDrops.push({
        id: i,
        char: chars.charAt(Math.floor(Math.random() * chars.length)),
        x: Math.random() * (containerWidth - 40),
        y: Math.random() * 200 - 200, // Start spread out above
        speed: 1 + Math.random() * 2 // Slightly faster speed
      });
    }
    dropsRef.current = initialDrops;
    setDrops(initialDrops);
  }, []);

  const animate = useCallback(() => {
    if (!containerRef.current) return;
    const containerHeight = 200;
    const containerWidth = containerRef.current.offsetWidth;

    // Update positions based on ref to avoid dependency issues
    const newDrops = dropsRef.current.map(drop => {
      let newY = drop.y + drop.speed;
      let newX = drop.x;
      let newChar = drop.char;

      // Reset if hits bottom
      if (newY > containerHeight) {
        newY = -30;
        newX = Math.random() * (containerWidth - 40);
        newChar = chars.charAt(Math.floor(Math.random() * chars.length));
      }

      return { ...drop, x: newX, y: newY, char: newChar };
    });

    dropsRef.current = newDrops;
    setDrops(newDrops); // Trigger render
    requestRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [animate]);

  const handleDropClick = (char: string) => {
    onChange(value + char);
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-omni-black">Sender's name</label>
      
      <div className="flex gap-2">
        <div className="flex-1 px-3 py-2.5 bg-white border border-gray-200 rounded-md shadow-sm flex items-center text-sm text-omni-black min-h-[42px] overflow-hidden">
          <span className="truncate">{value || <span className="text-gray-300 italic">Catch letters below...</span>}</span>
        </div>
        <button onClick={() => onChange(value.slice(0, -1))} className="p-2 bg-gray-50 border border-gray-200 rounded-md hover:bg-gray-100 text-gray-600">
          <Delete size={18} />
        </button>
         <button onClick={() => onChange("")} className="p-2 bg-gray-50 border border-gray-200 rounded-md hover:bg-red-50 text-red-500">
          <Trash2 size={18} />
        </button>
      </div>

      <div 
        ref={containerRef}
        className="relative h-[200px] w-full bg-omni-teal/95 rounded-md overflow-hidden shadow-inner border border-omni-teal touch-action-none"
      >
        <div className="absolute top-2 right-2 text-white/20 pointer-events-none">
            <CloudRain size={24} />
        </div>
        
        {drops.map((drop) => (
          <div
            key={drop.id}
            onMouseDown={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleDropClick(drop.char);
            }}
            onTouchStart={(e) => {
              e.preventDefault(); // Prevent scroll/etc
              handleDropClick(drop.char);
            }}
            className="absolute cursor-pointer select-none text-omni-lime font-mono font-bold text-xl flex items-center justify-center hover:text-white hover:scale-125 transition-transform active:scale-95 w-10 h-10"
            style={{ 
              left: drop.x, 
              top: drop.y,
              textShadow: '0 2px 4px rgba(0,0,0,0.3)'
            }}
          >
            {drop.char}
          </div>
        ))}
      </div>
      <p className="text-[10px] text-gray-400">Click the falling letters to spell your name.</p>
    </div>
  );
};