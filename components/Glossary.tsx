
import React, { useState, useMemo, useEffect } from 'react';
import { GLOSSARY } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Book, 
  Sparkles, 
  ArrowRight, 
  Home, 
  ArrowLeft, 
  Filter, 
  X, 
  Zap, 
  Brain, 
  RotateCcw,
  Eye,
  EyeOff
} from 'lucide-react';

interface GlossaryProps {
  onBack: () => void;
  onHome: () => void;
  onNext: () => void;
}

const Glossary: React.FC<GlossaryProps> = ({ onBack, onHome, onNext }) => {
  const [search, setSearch] = useState("");
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [wordOfTheDay, setWordOfTheDay] = useState(GLOSSARY[0]);
  const [isFlashcardMode, setIsFlashcardMode] = useState(false);
  const [revealedTerms, setRevealedTerms] = useState<Set<string>>(new Set());

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * GLOSSARY.length);
    setWordOfTheDay(GLOSSARY[randomIndex]);
  }, []);

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  const filteredItems = useMemo(() => {
    return GLOSSARY.filter(item => {
      const matchesSearch = item.term.toLowerCase().includes(search.toLowerCase()) ||
                          item.definition.toLowerCase().includes(search.toLowerCase());
      const matchesLetter = selectedLetter ? item.term.startsWith(selectedLetter) : true;
      return matchesSearch && matchesLetter;
    });
  }, [search, selectedLetter]);

  const toggleReveal = (term: string) => {
    const newRevealed = new Set(revealedTerms);
    if (newRevealed.has(term)) {
      newRevealed.delete(term);
    } else {
      newRevealed.add(term);
    }
    setRevealedTerms(newRevealed);
  };

  const highlightText = (text: string, highlight: string) => {
    if (!highlight.trim()) return text;
    const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
    return (
      <span>
        {parts.map((part, i) => 
          part.toLowerCase() === highlight.toLowerCase() ? (
            <span key={i} className="bg-yellow-400 text-black px-1 rounded-sm">{part}</span>
          ) : (
            part
          )
        )}
      </span>
    );
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 md:px-6">
      {/* Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12 relative"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10 pointer-events-none">
          <Book className="w-64 h-64 text-yellow-400" />
        </div>
        
        <div className="inline-flex items-center gap-3 px-6 py-2 bg-yellow-400 border-4 border-black rounded-full shadow-[6px_6px_0px_#000] mb-6 -rotate-1 relative z-10">
          <Zap className="w-6 h-6 text-amber-500 fill-amber-500" />
          <span className="font-black text-black uppercase tracking-widest text-sm">Chemical Intel Center</span>
        </div>
        
        <h2 className="text-6xl md:text-8xl font-black comic-font text-amber-500 action-text italic tracking-tighter mb-4 relative z-10 drop-shadow-[4px_4px_0px_#000]">
          GLOSARIUM <span className="text-rose-400">HOTS</span>
        </h2>
        
        <p className="text-slate-600 font-bold max-w-2xl mx-auto text-lg relative z-10">
          Arsip rahasia mengenai istilah-istilah kunci dalam Laju Reaksi. Kuasai intel ini untuk mendominasi setiap misi!
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Controls & Word of the Day */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Mode Toggle Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/40 backdrop-blur-xl border-4 border-black p-8 rounded-[2.5rem] shadow-[10px_10px_0px_#000] relative overflow-hidden"
          >
            <div className={`absolute inset-0 transition-opacity duration-500 ${isFlashcardMode ? 'bg-yellow-400/20 opacity-100' : 'opacity-0'}`}></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Brain className={`w-6 h-6 ${isFlashcardMode ? 'text-yellow-600' : 'text-slate-400'}`} />
                  <span className="font-black text-slate-900 uppercase tracking-tighter">Training Mode</span>
                </div>
                <button 
                  onClick={() => setIsFlashcardMode(!isFlashcardMode)}
                  className={`w-14 h-8 rounded-full border-2 border-black relative transition-all ${isFlashcardMode ? 'bg-yellow-400' : 'bg-slate-300'}`}
                >
                  <motion.div 
                    animate={{ x: isFlashcardMode ? 24 : 4 }}
                    className="w-6 h-6 bg-white rounded-full border-2 border-black shadow-[2px_2px_0px_#000]"
                  />
                </button>
              </div>
              <p className="text-xs font-bold text-slate-600 leading-relaxed">
                {isFlashcardMode 
                  ? "Mode Flashcard Aktif! Definisi disembunyikan. Klik kartu untuk mengungkap rahasia." 
                  : "Mode Kamus Aktif. Semua definisi ditampilkan secara terbuka."}
              </p>
            </div>
          </motion.div>

          {/* Word of the Day Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gradient-to-br from-yellow-400 to-amber-500 border-4 border-black p-8 rounded-[2.5rem] shadow-[10px_10px_0px_#000] relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Sparkles className="w-24 h-24 text-white" />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 bg-white text-black text-[10px] font-black uppercase rounded-full border-2 border-black">
                  Daily Intel
                </span>
              </div>
              <h3 className="text-4xl font-black text-white italic mb-3 comic-font tracking-tight">
                {wordOfTheDay.term}
              </h3>
              <p className="text-white font-bold text-sm leading-relaxed mb-6">
                {wordOfTheDay.definition}
              </p>
              <button 
                onClick={() => {
                  const randomIndex = Math.floor(Math.random() * GLOSSARY.length);
                  setWordOfTheDay(GLOSSARY[randomIndex]);
                }}
                className="w-full py-4 bg-slate-900 text-white border-4 border-black font-black uppercase text-xs shadow-[4px_4px_0px_#000] impact-btn flex items-center justify-center gap-2"
              >
                Randomize <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Search & Index */}
          <div className="bg-white/40 backdrop-blur-xl border-4 border-black p-8 rounded-[2.5rem] shadow-[10px_10px_0px_#000]">
            <div className="mb-8">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Cari istilah..." 
                  className="w-full p-5 pl-14 border-4 border-black rounded-2xl bg-white text-slate-900 font-black placeholder:text-slate-400 outline-none focus:border-yellow-500 transition-all shadow-[4px_4px_0px_#000]"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-yellow-600" />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-4">
                <label className="text-[10px] font-black uppercase text-yellow-600 tracking-widest">A-Z Index</label>
                {selectedLetter && (
                  <button onClick={() => setSelectedLetter(null)} className="text-[10px] font-black uppercase text-rose-500 hover:underline">Reset</button>
                )}
              </div>
              <div className="grid grid-cols-6 gap-2">
                {alphabet.map(letter => {
                  const hasItems = GLOSSARY.some(item => item.term.startsWith(letter));
                  return (
                    <button
                      key={letter}
                      disabled={!hasItems}
                      onClick={() => setSelectedLetter(selectedLetter === letter ? null : letter)}
                      className={`h-10 flex items-center justify-center rounded-xl border-2 font-black text-xs transition-all ${
                        selectedLetter === letter 
                          ? 'bg-yellow-400 border-black text-black shadow-[3px_3px_0px_#000]' 
                          : hasItems 
                            ? 'bg-white border-black/40 text-slate-800 hover:bg-yellow-50' 
                            : 'bg-slate-100 border-transparent text-slate-400 cursor-not-allowed opacity-30'
                      }`}
                    >
                      {letter}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Main Content */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="bg-white/40 backdrop-blur-xl border-4 border-black p-8 rounded-[3rem] shadow-[15px_15px_0px_#000] flex-grow flex flex-col overflow-hidden">
            
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-yellow-400 border-4 border-black rounded-xl flex items-center justify-center shadow-[3px_3px_0px_#000]">
                  <Filter className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h4 className="font-black text-slate-900 uppercase tracking-tighter text-2xl">
                    {filteredItems.length} Intel Terdeteksi
                  </h4>
                  <p className="text-[10px] font-black text-amber-600 uppercase tracking-[0.2em]">Database Status: Online</p>
                </div>
              </div>
              {isFlashcardMode && (
                <div className="px-4 py-2 bg-rose-400 border-4 border-black rounded-xl font-black text-xs text-white shadow-[4px_4px_0px_#000] animate-pulse">
                  FLASHCARD MODE
                </div>
              )}
            </div>

            <div className="flex-grow overflow-y-auto pr-4 custom-scrollbar space-y-6 max-h-[700px]">
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item, i) => {
                  const isRevealed = revealedTerms.has(item.term) || !isFlashcardMode;
                  
                  return (
                    <motion.div 
                      key={item.term}
                      layout
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ delay: i * 0.02 }}
                      onClick={() => isFlashcardMode && toggleReveal(item.term)}
                      className={`group relative border-4 border-black p-8 rounded-[2rem] shadow-[8px_8px_0px_#000] transition-all cursor-pointer overflow-hidden ${
                        isFlashcardMode && !isRevealed 
                          ? 'bg-yellow-50 hover:bg-yellow-100 border-yellow-400' 
                          : 'bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/5 rounded-bl-full -mr-12 -mt-12 group-hover:bg-yellow-400/10 transition-colors"></div>
                      
                      <div className="flex justify-between items-start mb-4 relative z-10">
                        <h4 className={`text-3xl font-black uppercase italic tracking-tighter transition-colors ${
                          isFlashcardMode && !isRevealed ? 'text-amber-600' : 'text-rose-500'
                        }`}>
                          {highlightText(item.term, search)}
                        </h4>
                        {isFlashcardMode && (
                          <div className="p-2 bg-slate-900 rounded-lg border border-black">
                            {isRevealed ? <Eye className="w-5 h-5 text-emerald-400" /> : <EyeOff className="w-5 h-5 text-yellow-400" />}
                          </div>
                        )}
                      </div>

                      <div className="relative z-10">
                        {isFlashcardMode && !isRevealed ? (
                          <div className="py-4 flex flex-col items-center justify-center gap-3 text-slate-500 italic font-black uppercase text-xs tracking-widest">
                            <Zap className="w-8 h-8 animate-bounce" />
                            Klik untuk mengungkap definisi
                          </div>
                        ) : (
                          <motion.p 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-slate-800 font-bold leading-relaxed text-lg"
                          >
                            {highlightText(item.definition, search)}
                          </motion.p>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              {filteredItems.length === 0 && (
                <div className="flex flex-col items-center justify-center py-32 text-center">
                  <div className="text-9xl mb-8 opacity-20 grayscale animate-bounce">🕵️‍♂️</div>
                  <h4 className="text-3xl font-black text-slate-500 uppercase italic mb-4">Intel Tidak Ditemukan!</h4>
                  <p className="text-slate-600 font-bold text-xl max-w-md">Database tidak menemukan istilah yang kamu cari. Coba kata kunci lain atau reset filter.</p>
                  <button 
                    onClick={() => { setSearch(""); setSelectedLetter(null); }}
                    className="mt-10 px-12 py-5 bg-yellow-400 text-black border-4 border-black font-black uppercase text-sm shadow-[6px_6px_0px_#000] impact-btn"
                  >
                    Reset Database
                  </button>
                </div>
              )}
            </div>

            {/* Navigation Footer */}
            <div className="mt-10 pt-10 border-t-4 border-black flex flex-wrap gap-6 justify-between items-center">
              <div className="flex gap-6">
                <button onClick={onBack} className="px-10 py-5 bg-white text-black border-4 border-black font-black uppercase text-sm shadow-[6px_6px_0px_#000] impact-btn flex items-center gap-3">
                  <ArrowLeft className="w-5 h-5" /> Kembali
                </button>
                <button onClick={onHome} className="px-10 py-5 bg-amber-400 text-black border-4 border-black font-black uppercase text-sm shadow-[6px_6px_0px_#000] impact-btn flex items-center gap-3">
                  <Home className="w-5 h-5" /> Home
                </button>
              </div>
              <button onClick={onNext} className="px-16 py-5 bg-yellow-400 text-black border-4 border-black font-black uppercase text-sm shadow-[10px_10px_0px_#000] impact-btn flex items-center gap-3">
                Selanjutnya <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Glossary;
