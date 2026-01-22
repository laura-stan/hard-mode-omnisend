import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { OMNI_TEAL } from '../types';

interface PhaseTwoScratchProps {
  onComplete: () => void;
}

export const PhaseTwoScratch: React.FC<PhaseTwoScratchProps> = ({ onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Fill with Omni Deep Teal
    ctx.fillStyle = OMNI_TEAL;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add instructions text
    ctx.fillStyle = '#C4FC88'; // Lime
    ctx.font = '900 40px Inter';
    ctx.textAlign = 'center';
    ctx.fillText("SCRATCH TO REVEAL", canvas.width / 2, canvas.height / 2);
    ctx.font = '500 20px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText("(Nothing comes easy)", canvas.width / 2, canvas.height / 2 + 50);

  }, []);

  const getFilledInPixels = (stride: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const ctx = canvas.getContext('2d');
    if (!ctx) return 0;
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pdata = pixels.data;
    const total = pdata.length / stride;
    let count = 0;
    for (let i = 0; i < pdata.length; i += stride) {
      if (pdata[i + 3] === 0) count++;
    }
    return Math.round((count / total) * 100);
  };

  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    let x, y;
    if ('touches' in e) {
      x = e.touches[0].clientX - rect.left;
      y = e.touches[0].clientY - rect.top;
    } else {
      x = (e as React.MouseEvent).clientX - rect.left;
      y = (e as React.MouseEvent).clientY - rect.top;
    }

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 60, 0, Math.PI * 2, false);
    ctx.fill();

    if (Math.random() > 0.8) {
       const cleared = getFilledInPixels(128); 
       if (cleared > 60) {
         setOpacity(0);
         setTimeout(onComplete, 800);
       }
    }
  };

  return (
    <motion.div 
      ref={containerRef}
      className="fixed inset-0 z-50 cursor-crosshair overflow-hidden touch-none"
      animate={{ opacity: opacity }}
      transition={{ duration: 0.8 }}
      style={{ pointerEvents: opacity === 0 ? 'none' : 'auto' }}
    >
      <canvas
        ref={canvasRef}
        className="block"
        onMouseDown={() => setIsDrawing(true)}
        onMouseUp={() => setIsDrawing(false)}
        onMouseMove={handleMouseMove}
        onTouchStart={() => setIsDrawing(true)}
        onTouchEnd={() => setIsDrawing(false)}
        onTouchMove={handleMouseMove}
      />
    </motion.div>
  );
};