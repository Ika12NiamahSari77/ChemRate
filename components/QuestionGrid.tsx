
import React from 'react';
import { QuizTopic } from '../App';
import { UserAnswer } from '../types';

interface QuestionGridProps {
  topic: QuizTopic;
  onSelectQuestion: (id: number) => void;
  onBack: () => void;
  onHome: () => void;
  onNext: () => void;
  answers: UserAnswer[];
}

const QuestionGrid: React.FC<QuestionGridProps> = ({ topic, onSelectQuestion, onBack, onHome, onNext, answers }) => {
  const questionNumbers = topic.questions;

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="relative border-[5px] border-black bg-black/40 backdrop-blur-xl p-10 rounded-[3rem] shadow-[15px_15px_0px_#000] text-white">
        <div className="mb-10 text-center relative z-10">
          <span className="inline-block px-4 py-1 bg-yellow-400 text-black border-2 border-black font-black uppercase tracking-widest mb-4 rotate-1 shadow-[4px_4px_0px_#000]">
             Pilih Nomor Soal
          </span>
          <h2 className="text-3xl font-black text-white comic-font uppercase italic tracking-tighter action-text">
            {topic.title}
          </h2>
        </div>

        <div className="grid grid-cols-5 sm:grid-cols-10 gap-4 justify-items-center mb-12 relative z-10">
          {questionNumbers.map((num) => {
            const isAnswered = answers.some(a => a.questionId === num);
            return (
              <button
                key={num}
                onClick={() => onSelectQuestion(num)}
                className={`w-12 h-12 rounded-xl border-4 flex items-center justify-center font-black text-lg transition-all transform hover:scale-110 active:scale-95 shadow-[4px_4px_0px_#000] ${
                  isAnswered 
                    ? 'bg-yellow-400 text-black border-black' 
                    : 'bg-white/10 backdrop-blur-md border-black text-white hover:border-yellow-400'
                }`}
              >
                {num}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap justify-between items-center mt-12 w-full gap-4 relative z-10">
          <button onClick={onBack} className="flex-1 sm:flex-none px-8 py-3 bg-white text-black border-4 border-black font-black uppercase shadow-[4px_4px_0px_#000] impact-btn">
            Kembali
          </button>
          <button onClick={onHome} className="flex-1 sm:flex-none px-8 py-3 bg-amber-400 text-black border-4 border-black font-black uppercase shadow-[4px_4px_0px_#000] impact-btn">
            Home
          </button>
          <button onClick={onNext} className="flex-1 sm:flex-none px-10 py-3 bg-yellow-400 text-black border-4 border-black font-black uppercase shadow-[6px_6px_0px_#000] impact-btn">
            Mulai!
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuestionGrid;
