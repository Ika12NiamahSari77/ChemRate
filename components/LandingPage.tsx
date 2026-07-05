
import React, { useState, useEffect } from 'react';
import { getMotivationalQuote, MotivationalData } from '../services/geminiService';

interface LandingPageProps {
  onStart: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  const [data, setData] = useState<MotivationalData | null>(null);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchQuote = async (force = false) => {
    if (force) {
      setIsRefreshing(true);
      setData(null); 
      await new Promise(r => setTimeout(r, 800));
    }
    
    try {
      const newData = await getMotivationalQuote(force);
      setData(newData);
      setLoading(false);
      setIsRefreshing(false);
    } catch (err) {
      console.error(err);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchQuote();
    const interval = setInterval(() => fetchQuote(), 300000);
    
    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] py-12">
      <div className="max-w-5xl w-full glass-comic p-8 md:p-16 rounded-[4rem] relative overflow-hidden animate-comic-pop text-center">
        
        {/* Dynamic Badge */}
        <div className="absolute top-8 left-8 bg-yellow-400 text-black px-8 py-2 border-4 border-black font-black comic-font text-2xl -rotate-6 z-10 shadow-[6px_6px_0px_#000]">
          HOTS EDITION
        </div>

        {/* Brand Name */}
        <div className="relative mb-16">
            <h1 
              className="text-8xl md:text-[10rem] font-black tracking-tighter comic-font uppercase italic leading-none"
              style={{
                textShadow: '-3px -3px 0 #000, 3px -3px 0 #000, -3px 3px 0 #000, 3px 3px 0 #000, 8px 8px 0px #000'
              }}
            >
              <span className="text-yellow-400 text-stroke-black">Chem</span>
              <span className="text-rose-500">Rate</span>
            </h1>
            <div className="absolute -bottom-4 right-1/2 translate-x-1/2 bg-white text-yellow-600 border-4 border-black px-8 py-2 font-black text-xl uppercase tracking-widest rotate-2 shadow-[6px_6px_0px_#000]">
              LAJU REAKSI MASTER!
            </div>
        </div>
        
        <div className="min-h-[200px] flex flex-col items-center justify-center mb-16">
          {(loading || isRefreshing) && !data ? (
            <div className="flex flex-col items-center gap-6">
              <div className="w-16 h-16 border-8 border-black border-t-yellow-400 rounded-full animate-spin"></div>
              <p className="game-font uppercase tracking-widest text-yellow-600">Syncing Intelligence...</p>
            </div>
          ) : (
            <div className="w-full space-y-8 animate-slide-up">
              <div className="relative inline-block">
                <span className="text-6xl text-amber-300 absolute -top-10 -left-4 opacity-50">"</span>
                <p className="text-2xl md:text-4xl font-black text-slate-800 italic px-8 tracking-tight leading-tight">
                  {data?.motivation}
                </p>
                <span className="text-6xl text-amber-300 absolute -bottom-10 -right-4 opacity-50">"</span>
              </div>
              
              <div className="bg-white/80 backdrop-blur-md text-black border-4 border-black p-6 rounded-3xl max-w-2xl mx-auto shadow-[12px_12px_0px_#000] rotate-1 transition-transform hover:scale-105">
                <h4 className="game-font text-xs uppercase tracking-[0.2em] mb-3 text-amber-600 font-black">DAILY MISSION</h4>
                <p className="font-bold text-lg md:text-xl italic text-slate-800">{data?.action}</p>
              </div>
            </div>
          )}
        </div>

        <button
          onClick={onStart}
          className="group relative bg-yellow-400 text-black font-black py-8 px-24 rounded-3xl border-4 border-black transition-all duration-300 shadow-[18px_18px_0px_#000] hover:shadow-[10px_10px_0px_#000] hover:translate-x-2 hover:translate-y-2 active:shadow-none active:translate-x-4 active:translate-y-4 flex flex-col items-center gap-2 mx-auto"
        >
          <div className="flex items-center gap-6">
            <span className="text-4xl comic-font uppercase tracking-widest italic">START EXPLORING</span>
            <span className="text-5xl group-hover:scale-125 group-hover:rotate-12 transition-transform">🧪</span>
          </div>
          <span className="text-[10px] font-bold opacity-90 uppercase tracking-[0.2em]">Klik untuk Menjelajahi ChemRate</span>
        </button>
      </div>

      <div className="mt-12 flex items-center gap-4 bg-black/30 backdrop-blur-sm px-8 py-3 rounded-full border-2 border-white/20">
         <span className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></span>
         <span className="text-white font-black text-[10px] uppercase tracking-[0.3em]">System Online • V.1.0 Build</span>
      </div>
    </div>
  );
};

export default LandingPage;
