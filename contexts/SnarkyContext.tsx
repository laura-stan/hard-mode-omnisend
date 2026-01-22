import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';
import { Bot } from 'lucide-react';

interface SnarkyContextType {
  speak: (message: string) => void;
  isIdle: boolean;
  setEnabled: (enabled: boolean) => void;
}

const SnarkyContext = createContext<SnarkyContextType | undefined>(undefined);

const SASS_LIBRARY = [
  "I've seen faster dial-up connections.",
  "Is this your strategy? Just staring at it?",
  "Wow, that click was... adequate.",
  "I bet you use Comic Sans in your spare time.",
  "Are we A/B testing how long I can wait?",
  "That choice was certainly... a choice.",
  "You type like you're wearing oven mitts.",
  "Optimizing for 'slowest campaign builder' award?",
  "I'm calculating the ROI of your current speed. It's zero.",
  "Don't worry, the deadline is only... looming.",
  "Have you considered a career in snail racing?",
  "Just pick an option. It's not a marriage proposal.",
  "My grandmother codes faster. She's a thermostat.",
  "Did you read the manual? Oh wait, there isn't one. Good luck.",
  "I'd offer to help, but I prefer watching you struggle.",
  "Efficiency is clearly not a KPI here.",
  "You're making the loading spinner look productive.",
  "Clicking harder doesn't make it work better.",
  "I'm updating my resume while you decide.",
  "This UI is designed to build character.",
  "Are you waiting for permission? Granted. Move on.",
  "Your mouse movements are trembling. Nervous?",
  "I'm bored. Entertain me with a correct input."
];

export const SnarkyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [message, setMessage] = useState<string | null>(null);
  const [isIdle, setIsIdle] = useState(false);
  const [enabled, setEnabled] = useState(false);
  
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sassIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const speak = useCallback((msg: string) => {
    setMessage(msg);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setMessage(null);
    }, 4000);
  }, []);

  // Idle Detection
  useEffect(() => {
    if (!enabled) return;

    const resetIdle = () => {
      setIsIdle(false);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      idleTimerRef.current = setTimeout(() => {
        setIsIdle(true);
        speak("I assume you're meditating on the perfect subject line?");
      }, 10000);
    };

    window.addEventListener('mousemove', resetIdle);
    window.addEventListener('keydown', resetIdle);
    window.addEventListener('click', resetIdle);
    resetIdle();

    return () => {
      window.removeEventListener('mousemove', resetIdle);
      window.removeEventListener('keydown', resetIdle);
      window.removeEventListener('click', resetIdle);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [speak, enabled]);

  // Random Sass Generator
  useEffect(() => {
    if (!enabled) return;

    sassIntervalRef.current = setInterval(() => {
      // 30% chance to say something if currently silent and not idle
      if (!isIdle && Math.random() > 0.7) {
        // Only speak if no message is currently showing to avoid overwriting specific game feedback
        setMessage((prev) => {
          if (prev === null) {
            const randomSass = SASS_LIBRARY[Math.floor(Math.random() * SASS_LIBRARY.length)];
            // Auto-clear this sass after 4 seconds
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            timeoutRef.current = setTimeout(() => setMessage(null), 4000);
            return randomSass;
          }
          return prev;
        });
      }
    }, 8000); // Check every 8 seconds

    return () => {
      if (sassIntervalRef.current) clearInterval(sassIntervalRef.current);
    };
  }, [isIdle, enabled]);

  return (
    <SnarkyContext.Provider value={{ speak, isIdle, setEnabled }}>
      {children}
      {enabled && (
        <div className="fixed bottom-8 right-8 z-[90] flex flex-col items-end pointer-events-none">
          {message && (
               <div className="bg-omni-black text-white p-5 rounded-2xl rounded-br-none shadow-2xl mb-4 max-w-xs border border-white/10 animate-bounce">
                  <p className="text-sm font-medium leading-relaxed">{message}</p>
               </div>
          )}
          <div className="bg-omni-teal w-16 h-16 rounded-2xl flex items-center justify-center shadow-xl shadow-omni-teal/30 relative overflow-hidden group hover:scale-105 transition-transform duration-300">
               <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent"></div>
               <div className="relative z-10">
                  <Bot size={32} className="text-omni-lime" />
               </div>
          </div>
        </div>
      )}
    </SnarkyContext.Provider>
  );
};

export const useSnarky = () => {
  const context = useContext(SnarkyContext);
  if (!context) {
    throw new Error('useSnarky must be used within a SnarkyProvider');
  }
  return context;
};