
import React from 'react';
import { QuizTopic } from '../App';

interface QuizSelectionProps {
  topics: QuizTopic[];
  onSelectTopic: (topic: QuizTopic) => void;
  onBack: () => void;
  onHome: () => void;
  onNext: () => void;
}

const QuizSelection: React.FC<QuizSelectionProps> = ({ topics, onSelectTopic, onBack, onHome, onNext }) => {
  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="relative border-[5px] border-black bg-black/40 backdrop-blur-xl p-10 rounded-[3rem] shadow-[15px_15px_0px_#000] overflow-hidden text-white">
        <h2 className="text-5xl font-black text-center mb-6 comic-font text-yellow-400 uppercase italic action-text">
          Select Your Mission
        </h2>
        <p className="text-center text-slate-300 mb-12 font-bold uppercase tracking-widest text-xs">
          Silahkan pilih sub-bab materi untuk memulai latihan:
        </p>

        <div className="space-y-6 relative z-10">
          {topics.map((topic) => (
            <button
              key={topic.id}
              onClick={() => onSelectTopic(topic)}
              className="w-full p-6 rounded-2xl bg-white/5 backdrop-blur-md border-4 border-black hover:bg-white/10 transition-all duration-200 flex items-center justify-between group shadow-[6px_6px_0px_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[10px_10px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            >
              <div className="flex items-center gap-6 text-left">
                <span className="w-14 h-14 bg-yellow-400 text-black border-4 border-black flex items-center justify-center font-black text-2xl group-hover:rotate-12 transition-transform shadow-[3px_3px_0px_#000]">
                  {topic.id}
                </span>
                <div>
                  <h4 className="font-black text-white text-xl uppercase tracking-tighter italic">{topic.title}</h4>
                </div>
              </div>
              <span className="text-3xl font-black text-yellow-400 group-hover:translate-x-2 transition-transform">→</span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap justify-between items-center mt-12 w-full gap-4 relative z-10">
          <button onClick={onBack} className="flex-1 sm:flex-none px-8 py-3 bg-white text-black border-4 border-black font-black uppercase shadow-[4px_4px_0px_#000] impact-btn">
            KEMBALI
          </button>
          <button onClick={onHome} className="flex-1 sm:flex-none px-8 py-3 bg-amber-400 text-black border-4 border-black font-black uppercase shadow-[4px_4px_0px_#000] impact-btn">
            HOME
          </button>
          <button onClick={onNext} className="flex-1 sm:flex-none px-10 py-3 bg-yellow-400 text-black border-4 border-black font-black uppercase shadow-[6px_6px_0px_#000] impact-btn">
            LANJUT!
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuizSelection;
