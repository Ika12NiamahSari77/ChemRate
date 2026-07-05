
import React, { useState, useEffect } from 'react';

interface ResultsProps {
  score: number;
  onBack: () => void;
  onHome: () => void;
  onNext: () => void;
}

interface Particle {
  id: number;
  icon: string;
  left: number;
  top: number;
  duration: number;
  delay: number;
  rotation: number;
  size: number;
}

const Results: React.FC<ResultsProps> = ({ score, onBack, onHome, onNext }) => {
  const [selectedEmote, setSelectedEmote] = useState<number | null>(null);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [personalMessage, setPersonalMessage] = useState<string>('');

  const appreciationMessages = [
    "Keren banget! Kamu benar-benar menguasai materi ini! 🌟",
    "Luar biasa! Pertahankan semangat belajarmu yang membara! 🔥",
    "Hebat! Kamu adalah calon ahli kimia masa depan yang brilian! 🧪",
    "Sempurna! Pengetahuanmu tentang laju reaksi sangat tajam! 🎯",
    "Wow! Skor yang sangat memuaskan, teruslah bersinar terang! ✨"
  ];

  const motivationMessages = [
    "Jangan menyerah! Setiap tantangan adalah langkah menuju keberhasilan. 💪",
    "Tetap semangat! Sedikit lagi belajar pasti hasilnya jauh lebih mantap! 📚",
    "Ayo coba lagi! Fokus pada pembahasan soal, kamu pasti bisa! 🚀",
    "Jangan berkecil hati, perjalanan beribu mil dimulai dengan satu langkah. 🌱",
    "Kamu punya potensi besar! Mari kita ulas materi ini sekali lagi. 🧠"
  ];

  useEffect(() => {
    const list = score >= 80 ? appreciationMessages : motivationMessages;
    const randomIndex = Math.floor(Math.random() * list.length);
    setPersonalMessage(list[randomIndex]);
  }, [score]);

  const emotes = [
    { icon: '🥳', label: 'Luar Biasa' },
    { icon: '😊', label: 'Senang' },
    { icon: '😐', label: 'Biasa Saja' },
    { icon: '😢', label: 'Sedih' },
    { icon: '😤', label: 'Butuh Belajar' }
  ];

  const spawnParticles = (icon: string) => {
    const newParticles: Particle[] = [];
    const count = 25; // How many emoticons to spawn

    for (let i = 0; i < count; i++) {
      newParticles.push({
        id: Date.now() + i,
        icon: icon,
        left: Math.random() * 100, // Percentage
        top: 80 + Math.random() * 20, // Start near bottom
        duration: 2 + Math.random() * 3, // 2-5 seconds
        delay: Math.random() * 0.5,
        rotation: Math.random() * 360,
        size: 20 + Math.random() * 40 // 20px to 60px
      });
    }

    setParticles(prev => [...prev, ...newParticles]);

    // Clean up particles after they finish animating
    setTimeout(() => {
      setParticles(prev => prev.filter(p => !newParticles.find(np => np.id === p.id)));
    }, 6000);
  };

  const handleEmoteClick = (index: number, icon: string) => {
    setSelectedEmote(index);
    spawnParticles(icon);
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-6 relative">
      {/* Particle Overlay Container */}
      <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
        {particles.map(p => (
          <div
            key={p.id}
            className="absolute animate-float-up opacity-0"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              fontSize: `${p.size}px`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              transform: `rotate(${p.rotation}deg)`,
              filter: 'drop-shadow(0 5px 15px rgba(0,0,0,0.3))'
            }}
          >
            {p.icon}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes float-up {
          0% {
            transform: translateY(0) rotate(0deg) scale(0.5);
            opacity: 0;
          }
          10% {
            opacity: 1;
            transform: translateY(-10vh) rotate(45deg) scale(1.2);
          }
          100% {
            transform: translateY(-120vh) rotate(360deg) scale(1);
            opacity: 0;
          }
        }
        .animate-float-up {
          animation-name: float-up;
          animation-timing-function: cubic-bezier(0.25, 0.46, 0.45, 0.94);
          animation-fill-mode: forwards;
        }
      `}</style>

      <div className="relative border-[5px] border-black bg-white/60 backdrop-blur-xl p-12 rounded-[3rem] shadow-[15px_15px_0px_#000] text-center text-slate-900 z-10">
        <h2 className="text-5xl font-black mb-8 comic-font text-amber-500 uppercase italic tracking-tighter action-text drop-shadow-[4px_4px_0px_#000]">
          Mission Result
        </h2>
        
        <div className="mb-10 p-8 border-4 border-black bg-white shadow-[8px_8px_0px_#000] inline-block">
          <div className="text-sm font-black uppercase text-amber-600 mb-2">Total Score Acquired:</div>
          <div className="text-8xl font-black game-font text-amber-500 drop-shadow-[4px_4px_0px_rgba(0,0,0,0.1)]">
            {score}
          </div>
          <div className="mt-4 health-bar-container w-48 mx-auto">
             <div className="health-bar-fill !bg-yellow-400" style={{ width: `${score}%` }}></div>
          </div>
        </div>

        <div className="bg-yellow-50 backdrop-blur-sm p-8 border-4 border-black rounded-3xl mb-12 shadow-[6px_6px_0px_#000]">
          <p className="text-lg font-black mb-6 text-slate-900 uppercase tracking-tight">Pilih Ekspresimu Setelah Quest Ini:</p>
          <div className="flex flex-wrap justify-center gap-6">
            {emotes.map((e, i) => (
              <button
                key={i}
                onClick={() => handleEmoteClick(i, e.icon)}
                className={`flex flex-col items-center gap-2 p-4 border-4 transition-all rounded-xl relative group ${
                  selectedEmote === i 
                  ? 'bg-yellow-400 border-black -translate-y-2 shadow-[4px_4px_0px_#000]' 
                  : 'bg-white border-black/10 hover:border-black/50'
                }`}
              >
                {/* Visual Burst Effect on Selection */}
                {selectedEmote === i && (
                   <span className="absolute -inset-1 bg-white rounded-xl animate-ping opacity-20 pointer-events-none"></span>
                )}
                
                <span className="text-5xl mb-2 transition-transform group-hover:scale-125 group-active:scale-90">
                  {e.icon}
                </span>
                <span className={`text-[10px] font-black uppercase tracking-widest ${selectedEmote === i ? 'text-black' : 'text-slate-500'}`}>
                  {e.label}
                </span>
              </button>
            ))}
          </div>

          {/* Personalized Message Display */}
          <div className="mt-8 p-6 bg-white border-4 border-black rounded-2xl shadow-[4px_4px_0px_#000]">
            <p className="text-xl md:text-2xl font-black text-amber-600 italic tracking-tight">
              "{personalMessage}"
            </p>
          </div>
        </div>

        <div className="flex flex-wrap justify-between items-center mt-12 w-full gap-4 relative z-10">
          <button onClick={onBack} className="flex-1 sm:flex-none px-8 py-3 bg-white text-black border-4 border-black font-black uppercase shadow-[4px_4px_0px_#000] impact-btn">
            RETRY
          </button>
          <button onClick={onHome} className="flex-1 sm:flex-none px-8 py-3 bg-amber-400 text-black border-4 border-black font-black uppercase shadow-[4px_4px_0px_#000] impact-btn">
            BASE CAMP
          </button>
          <button onClick={onNext} className="flex-1 sm:flex-none px-10 py-4 bg-yellow-400 text-black border-4 border-black font-black uppercase shadow-[8px_8px_0px_#000] impact-btn text-lg">
            NEXT STAGE 🚀
          </button>
        </div>
      </div>
    </div>
  );
};

export default Results;
