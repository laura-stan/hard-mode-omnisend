import React, { useState, useEffect, useRef } from 'react';
import { useSnarky } from '../../contexts/SnarkyContext';
import { Search } from 'lucide-react';

interface HaystackLanguageProps {
  value: string;
  onChange: (val: string) => void;
}

const LANGUAGES_RAW = [
  "Afrikaans", "Albanian", "Amharic", "Arabic", "Armenian", "Azerbaijani", "Basque", "Belarusian", "Bengali", "Bosnian", 
  "Bulgarian", "Catalan", "Cebuano", "Chichewa", "Chinese", "Corsican", "Croatian", "Czech", "Danish", "Dutch", 
  "Esperanto", "Estonian", "Filipino", "Finnish", "French", "Frisian", "Galician", "Georgian", "German", "Greek", 
  "Gujarati", "Haitian Creole", "Hausa", "Hawaiian", "Hebrew", "Hindi", "Hmong", "Hungarian", "Icelandic", "Igbo", 
  "Indonesian", "Irish", "Italian", "Japanese", "Javanese", "Kannada", "Kazakh", "Khmer", "Kinyarwanda", "Korean", 
  "Kurdish", "Kyrgyz", "Lao", "Latin", "Latvian", "Luxembourgish", "Macedonian", "Malagasy", "Malay", "Malayalam", 
  "Maltese", "Maori", "Marathi", "Mongolian", "Myanmar", "Nepali", "Norwegian", "Odia", "Pashto", "Persian", 
  "Polish", "Portuguese", "Punjabi", "Romanian", "Russian", "Samoan", "Scots Gaelic", "Serbian", "Sesotho", "Shona", 
  "Sindhi", "Sinhala", "Slovak", "Slovenian", "Somali", "Spanish", "Sundanese", "Swahili", "Swedish", "Tajik", 
  "Tamil", "Tatar", "Telugu", "Thai", "Turkish", "Turkmen", "Ukrainian", "Urdu", "Uyghur", "Uzbek", "Vietnamese", 
  "Welsh", "Xhosa", "Yiddish", "Yoruba", "Zulu"
];

export const HaystackLanguage: React.FC<HaystackLanguageProps> = ({ value, onChange }) => {
  const [list, setList] = useState<string[]>([]);
  const { speak } = useSnarky();
  const startTimeRef = useRef<number>(Date.now());
  const hasSpokenRef = useRef(false);

  useEffect(() => {
    let temp = [...LANGUAGES_RAW].filter(l => l !== "English" && l !== "Lithuanian");
    for (let i = temp.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [temp[i], temp[j]] = [temp[j], temp[i]];
    }
    const mid = Math.floor(temp.length / 2);
    temp.splice(mid, 0, "English");
    temp.splice(mid + 1, 0, "Lithuanian");
    setList(temp);
  }, []);

  const handleScroll = () => {
    if (!hasSpokenRef.current && Date.now() - startTimeRef.current > 3000) {
        speak("Most users find English in under 3 seconds.");
        hasSpokenRef.current = true;
    }
  };

  return (
    <div>
      <label className="block text-sm font-bold text-omni-teal uppercase tracking-widest mb-3">Language</label>
      <div className="relative border border-gray-200 rounded-xl bg-white overflow-hidden shadow-sm">
        <div className="bg-gray-50 px-4 py-3 border-b border-gray-100 flex items-center justify-between">
            <span className="text-sm font-medium text-omni-black">{value || "Select..."}</span>
            <Search size={16} className="text-gray-400" />
        </div>
        <div 
            className="h-[140px] overflow-y-auto p-1 scrollbar-thin scrollbar-thumb-omni-teal"
            onScroll={handleScroll}
        >
            {list.map((lang) => (
                <div 
                    key={lang}
                    onClick={() => onChange(lang)}
                    className="px-4 py-2 text-sm text-gray-600 rounded-lg hover:bg-omni-bg hover:text-omni-teal cursor-pointer transition-colors"
                >
                    {lang}
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};