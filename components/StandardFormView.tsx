import React from 'react';
import { X, Smile, Info, ChevronRight, LayoutTemplate, Sparkles, Globe, Bot } from 'lucide-react';
import { OMNI_TEAL } from '../types';

interface StandardFormViewProps {
  onEnableHardMode: () => void;
}

export const StandardFormView: React.FC<StandardFormViewProps> = ({ onEnableHardMode }) => {
  return (
    <div className="min-h-screen bg-omni-bg font-sans text-omni-black pb-20">
      <style>{`
        @keyframes rainbow-glow {
            0% { box-shadow: 0 0 0 2px #ff6b6b, 0 0 15px rgba(255, 107, 107, 0.3); border-color: #ff6b6b; }
            25% { box-shadow: 0 0 0 2px #feca57, 0 0 15px rgba(254, 202, 87, 0.3); border-color: #feca57; }
            50% { box-shadow: 0 0 0 2px #48dbfb, 0 0 15px rgba(72, 219, 251, 0.3); border-color: #48dbfb; }
            75% { box-shadow: 0 0 0 2px #ff9ff3, 0 0 15px rgba(255, 159, 243, 0.3); border-color: #ff9ff3; }
            100% { box-shadow: 0 0 0 2px #ff6b6b, 0 0 15px rgba(255, 107, 107, 0.3); border-color: #ff6b6b; }
        }
      `}</style>

      {/* Top Navigation */}
      <div className="bg-white px-8 py-4 flex items-center justify-between sticky top-0 z-10 border-b border-gray-100">
        <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-md flex items-center justify-center" style={{ backgroundColor: OMNI_TEAL }}></div>
        </div>
        
        <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-2 text-sm font-medium text-gray-500">
                <span className="text-omni-black font-bold">Email settings</span>
                <ChevronRight size={16} />
                <span>Email template</span>
                <ChevronRight size={16} />
                <span>Edit content</span>
                <ChevronRight size={16} />
                <span>Campaign audience</span>
                <ChevronRight size={16} />
                <span>Review</span>
            </div>
            
            <div className="relative">
                {/* Snarky Bot Tooltip */}
                <div className="absolute top-14 right-0 w-64 pointer-events-none z-50 hidden lg:block">
                    <div className="flex flex-col items-end">
                         <div className="mr-8 text-2xl animate-bounce mb-1">☝️</div>
                         <div className="bg-omni-black text-white p-3 rounded-xl rounded-tr-none shadow-2xl flex items-center gap-3 border border-gray-700">
                            <div className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center shrink-0">
                                <Bot size={20} className="text-omni-lime" />
                            </div>
                            <div className="space-y-0.5">
                                <p className="text-xs font-bold text-omni-lime">Bored?</p>
                                <p className="text-[10px] text-gray-300 leading-tight">I double dog dare you to flip this switch.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div 
                    className="flex items-center gap-3 cursor-pointer group bg-white px-4 py-2 rounded-full transition-all hover:scale-105" 
                    style={{ animation: 'rainbow-glow 3s linear infinite' }}
                    onClick={onEnableHardMode}
                    title="Turn on Hard Mode"
                >
                    <span className="text-xs font-bold text-omni-black uppercase tracking-widest">
                        Hard Mode
                    </span>
                    <div className="w-8 h-4 bg-gray-200 rounded-full relative transition-all duration-300">
                        <div className="absolute left-0.5 top-0.5 w-3 h-3 bg-white rounded-full shadow-sm transition-all duration-300 group-hover:translate-x-4 group-hover:bg-omni-black"></div>
                    </div>
                </div>
            </div>
            
            <button className="text-gray-400 hover:text-omni-black transition-colors">
                <X size={24} strokeWidth={1.5} />
            </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
         
         {/* Left Column - Form */}
         <div className="lg:col-span-7 space-y-10">
             <div className="">
                <h1 className="text-3xl font-bold text-omni-black mb-8">Email settings</h1>
                
                <div className="space-y-8">
                    {/* Subject Line */}
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-omni-black">Subject line</label>
                        <div className="relative group">
                            <input 
                                type="text" 
                                className="w-full bg-white border border-gray-200 focus:border-omni-teal rounded-md py-2.5 px-3 outline-none transition-all placeholder:text-gray-300 text-omni-black text-sm shadow-sm" 
                            />
                            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-2 text-gray-400">
                                <Smile size={18} strokeWidth={1.5} className="hover:text-omni-teal cursor-pointer" />
                                <span className="font-mono text-xs pt-0.5">{`{...}`}</span>
                                <div className="bg-indigo-500 text-white p-1 rounded-sm">
                                    <Sparkles size={12} />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sender Name */}
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-omni-black">Sender's name</label>
                        <input 
                            type="text" 
                            placeholder="Sender's name"
                            className="w-full bg-white border border-gray-200 focus:border-omni-teal rounded-md py-2.5 px-3 outline-none transition-all text-sm shadow-sm placeholder:text-gray-300" 
                        />
                    </div>

                    {/* Sender Email */}
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-omni-black">Sender's email address</label>
                        <input 
                            type="text" 
                            placeholder="Shared Omnisend email"
                            className="w-full bg-white border border-gray-200 rounded-md py-2.5 px-3 text-gray-500 text-sm shadow-sm bg-gray-50" 
                            readOnly 
                        />
                        <p className="text-xs text-gray-500 leading-relaxed">
                            You're using our default domain to send campaigns. To switch, go to <span className="text-omni-teal cursor-pointer hover:underline">domains</span> and choose your verified domain.
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                            <div className="w-4 h-4 rounded border border-gray-300"></div>
                            <span className="text-sm text-omni-black">Receive replies to a different email address</span>
                        </div>
                    </div>

                    {/* Preheader */}
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-omni-black">Preheader</label>
                        <div className="relative">
                            <input 
                                type="text" 
                                className="w-full bg-white border border-gray-200 focus:border-omni-teal rounded-md py-2.5 px-3 outline-none transition-all text-sm shadow-sm" 
                            />
                             <div className="absolute right-2 top-1/2 -translate-y-1/2">
                                <div className="bg-indigo-500 text-white p-1 rounded-sm">
                                    <Sparkles size={12} />
                                </div>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500">Short text that follows the subject line of your emails</p>
                    </div>

                    {/* Campaign Name */}
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-omni-black">Campaign name</label>
                        <input 
                            type="text" 
                            className="w-full bg-white border border-gray-200 focus:border-omni-teal rounded-md py-2.5 px-3 outline-none transition-all text-sm shadow-sm" 
                        />
                         <p className="text-xs text-gray-500">Optional campaign name for internal use</p>
                    </div>

                    {/* Language */}
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-omni-black">Language</label>
                        <div className="relative">
                            <select className="w-full bg-white border border-gray-200 focus:border-omni-teal rounded-md py-2.5 px-3 outline-none transition-all text-sm shadow-sm appearance-none cursor-pointer">
                                <option>English</option>
                            </select>
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                                <ChevronRight size={14} className="rotate-90 text-gray-400" />
                            </div>
                        </div>
                        <p className="text-sm text-omni-teal font-medium cursor-pointer hover:underline">Manage translations</p>
                    </div>
                </div>
             </div>
         </div>

         {/* Right Column - Preview */}
         <div className="hidden lg:block lg:col-span-5">
            <div className="sticky top-24">
                <label className="block text-sm font-medium text-omni-black mb-4">Inbox preview</label>
                <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                    {/* Skeleton Loader Style Preview */}
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="flex gap-3 opacity-50">
                            <div className="mt-1">
                                <div className="w-4 h-4 border border-gray-300 rounded-sm"></div>
                            </div>
                            <div className="mt-1">
                                <div className="w-4 h-4 border-2 border-gray-300 rounded-sm"></div> // Star
                            </div>
                            <div className="flex-1 space-y-2">
                                <div className="h-2 bg-gray-200 rounded w-1/4"></div>
                                <div className="h-2 bg-gray-200 rounded w-1/3"></div>
                                <div className="h-2 bg-gray-100 rounded w-full"></div>
                            </div>
                        </div>
                    ))}
                     {/* The 'Active' Preview */}
                     <div className="flex gap-3 bg-white p-2 -mx-2 rounded shadow-sm border border-gray-100">
                         <div className="mt-1 text-gray-300">★</div>
                         <div className="flex-1 min-w-0">
                             <div className="flex justify-between items-baseline mb-1">
                                 <span className="text-xs font-bold text-gray-900">Sender name</span>
                                 <span className="text-[10px] text-gray-400">10:42 AM</span>
                             </div>
                             <div className="text-xs font-bold text-gray-900 truncate">Email subject line</div>
                             <div className="text-xs text-gray-400 truncate">Content pre-header</div>
                         </div>
                     </div>
                </div>
            </div>
         </div>
      </div>

      {/* Footer Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-20">
         <div className="max-w-7xl mx-auto flex justify-end items-center gap-4">
             <button className="text-omni-teal font-medium text-sm hover:underline px-4">Save & close</button>
             <button className="bg-teal-700 text-white font-medium px-6 py-2.5 rounded-md hover:bg-teal-800 shadow-sm text-sm">
                 Choose email template
             </button>
         </div>
      </div>
    </div>
  );
};