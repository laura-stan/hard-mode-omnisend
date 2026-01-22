import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GameState, OMNI_TEAL } from '../types';
import { BouncingSubject } from './games/BouncingSubject';
import { LetterRainName } from './games/LetterRainName';
import { SlotMachineEmail } from './games/SlotMachineEmail';
import { HaystackLanguage } from './games/HaystackLanguage';
import { BuzzwordWheel } from './games/BuzzwordWheel';
import { ShufflingKeyboard } from './games/ShufflingKeyboard';
import { EndgameGauntlet } from './games/EndgameGauntlet';
import { CheckCircle2, ChevronRight, X } from 'lucide-react';

export const PhaseThreeForm: React.FC = () => {
  const [formState, setFormState] = useState<GameState>({
    subject: '',
    senderName: '',
    senderEmail: '',
    preheader: '',
    campaignName: '',
    language: ''
  });

  const [showGauntlet, setShowGauntlet] = useState(false);

  const updateField = (field: keyof GameState, value: string) => {
    setFormState(prev => ({ ...prev, [field]: value }));
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-omni-bg font-sans text-omni-black pb-24"
    >
      {/* Header - mimicking Standard View but with Hard Mode tweaks */}
      <div className="bg-white px-8 py-4 flex items-center justify-between sticky top-0 z-20 border-b border-gray-100">
        <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-md flex items-center justify-center" style={{ backgroundColor: OMNI_TEAL }}></div>
        </div>
        
        <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-2 text-sm font-medium text-gray-500">
                <span className="text-omni-black font-bold">Hard Mode</span>
                <ChevronRight size={16} />
                <span>Survival</span>
            </div>
            <button className="text-gray-400 hover:text-omni-black transition-colors">
                <X size={24} strokeWidth={1.5} />
            </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* LEFT COLUMN: THE GAMES */}
        <div className="lg:col-span-7 space-y-12">
            <div>
                <h1 className="text-3xl font-bold text-omni-black mb-8">Campaign Settings</h1>
                
                <div className="space-y-10">
                    <BouncingSubject 
                        value={formState.subject} 
                        onChange={(val) => updateField('subject', val)} 
                    />

                    <div className="space-y-2">
                        <LetterRainName 
                            value={formState.senderName}
                            onChange={(val) => updateField('senderName', val)}
                        />
                    </div>

                    <div className="space-y-2">
                        <SlotMachineEmail 
                            value={formState.senderEmail}
                            onChange={(val) => updateField('senderEmail', val)}
                        />
                        <p className="text-xs text-gray-500 mt-2">
                            Only approved corporate domains allowed.
                        </p>
                    </div>

                    <div className="space-y-2">
                        <BuzzwordWheel 
                            value={formState.preheader}
                            onChange={(val) => updateField('preheader', val)}
                        />
                    </div>
                    
                    <div className="space-y-2">
                         <ShufflingKeyboard 
                            value={formState.campaignName}
                            onChange={(val) => updateField('campaignName', val)}
                        />
                    </div>

                    <div className="pt-6 border-t border-gray-100">
                        <HaystackLanguage 
                            value={formState.language}
                            onChange={(val) => updateField('language', val)}
                        />
                    </div>
                </div>
            </div>
        </div>

        {/* RIGHT COLUMN: PREVIEW */}
        <div className="hidden lg:block lg:col-span-5">
           <div className="sticky top-24">
               <label className="block text-sm font-medium text-omni-black mb-4">Inbox preview</label>
               <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                    {/* Ghost Items */}
                    {[1, 2].map((i) => (
                        <div key={i} className="flex gap-3 opacity-30">
                            <div className="w-4 h-4 border border-gray-300 rounded-sm"></div>
                            <div className="w-4 h-4 border-2 border-gray-300 rounded-sm"></div>
                            <div className="flex-1 space-y-2">
                                <div className="h-2 bg-gray-200 rounded w-1/4"></div>
                                <div className="h-2 bg-gray-200 rounded w-1/3"></div>
                            </div>
                        </div>
                    ))}

                    {/* Active Item */}
                    <div className="flex gap-3 bg-white p-3 -mx-2 rounded shadow-md border border-gray-100 transform scale-105 transition-transform">
                         <div className="mt-1 text-yellow-400">★</div>
                         <div className="flex-1 min-w-0">
                             <div className="flex justify-between items-baseline mb-1">
                                 <span className="text-xs font-bold text-gray-900 truncate pr-2">
                                     {formState.senderName || "Sender Name"}
                                 </span>
                                 <span className="text-[10px] text-gray-400 shrink-0">Now</span>
                             </div>
                             <div className="text-xs font-bold text-gray-900 truncate mb-1">
                                 {formState.subject || "Subject Line"}
                             </div>
                             <div className="text-xs text-gray-500 line-clamp-2">
                                 {formState.preheader || "Preheader content..."}
                             </div>
                         </div>
                     </div>
               </div>
           </div>
        </div>
      </div>

       {/* Footer Bar */}
       <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-20">
         <div className="max-w-7xl mx-auto flex justify-end items-center gap-4">
             <button className="text-omni-teal font-medium text-sm hover:underline px-4">Cancel</button>
             <button 
                onClick={() => setShowGauntlet(true)}
                className="bg-omni-black text-white font-medium px-6 py-2.5 rounded-md hover:bg-gray-800 shadow-lg text-sm flex items-center gap-2"
             >
                 <CheckCircle2 size={16} />
                 Save & close
             </button>
         </div>
      </div>

      {showGauntlet && (
          <EndgameGauntlet 
            onVictory={() => {
                setShowGauntlet(false);
                window.location.reload();
            }} 
            onFail={() => {
                setShowGauntlet(false);
            }} 
          />
      )}
    </motion.div>
  );
};