
import React from 'react';

interface GuideProps {
  onBack: () => void;
  onHome: () => void;
  onNext: () => void;
}

const Guide: React.FC<GuideProps> = ({ onBack, onHome, onNext }) => {
  const steps = [
    { id: 1, text: "Mulai Petualangan: Tekan tombol 'START EXPLORING' di halaman utama untuk masuk ke menu pendahuluan dan dashboard utama ChemRate.", color: "text-amber-400" },
    { id: 2, text: "Navigasi Dashboard: Gunakan Dashboard sebagai pusat kendali. Kamu bisa mengakses Petunjuk, Chapter Map, Latihan Soal (Quiz), Glosarium, dan Profil Pengembang.", color: "text-yellow-400" },
    { id: 3, text: "Eksplorasi Chapter Map: Klik ikon 'Chapter Map' untuk melihat peta konsep interaktif. Klik setiap kotak materi untuk memunculkan definisi, video pembelajaran YouTube, simulasi PhET, atau modul AnyFlip.", color: "text-amber-500" },
    { id: 4, text: "Misi Latihan Soal: Pilih 'Latihan Soal' untuk menghadapi 40 tantangan HOTS. Kamu bisa memilih topik spesifik atau mengerjakan seluruh soal secara berurutan melalui Question Grid.", color: "text-yellow-500" },
    { id: 5, text: "Evaluasi & Glosarium: Setelah kuis, lihat skor dan evaluasi hasil kerjamu. Gunakan fitur 'Glosarium' untuk mencari istilah-istilah penting dalam materi Laju Reaksi dengan cepat.", color: "text-amber-400" }
  ];

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="relative border-[5px] border-black bg-black/40 backdrop-blur-xl p-10 rounded-[3rem] shadow-[15px_15px_0px_#000] overflow-hidden">
        
        {/* Decorative Corner Element */}
        <div className="absolute top-0 left-0 bg-yellow-400 text-black px-8 py-3 border-r-4 border-b-4 border-black font-black comic-font text-2xl rotate-0 z-20 shadow-[4px_4px_0px_#000]">
          MISSION INTEL
        </div>

        <div className="relative z-10">
          <h2 className="text-5xl font-black mb-10 text-white comic-font uppercase italic tracking-tighter mt-8 action-text">
            Petunjuk Operasi
          </h2>
          
          <div className="space-y-5">
            {steps.map((step) => (
              <div 
                key={step.id} 
                className="flex items-start gap-5 p-5 border-2 border-white/20 rounded-2xl bg-white/5 backdrop-blur-sm transition-all hover:bg-white/10 hover:border-white/40 group"
              >
                <span className="bg-yellow-400 text-black w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 font-black text-xl border-2 border-black shadow-[3px_3px_0px_#000] group-hover:rotate-6 transition-transform">
                  {step.id}
                </span>
                <p className="text-white font-bold text-lg leading-snug">
                  {step.text}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-between items-center mt-12 w-full gap-5">
            <button 
              onClick={onBack} 
              className="flex-1 sm:flex-none px-10 py-4 bg-white text-black border-4 border-black font-black uppercase shadow-[6px_6px_0px_#000] impact-btn text-sm tracking-widest"
            >
              KEMBALI
            </button>
            <button 
              onClick={onHome} 
              className="flex-1 sm:flex-none px-10 py-4 bg-amber-400 text-black border-4 border-black font-black uppercase shadow-[6px_6px_0px_#000] impact-btn text-sm tracking-widest"
            >
              HOME
            </button>
            <button 
              onClick={onNext} 
              className="flex-1 sm:flex-none px-14 py-4 bg-yellow-400 text-black border-4 border-black font-black uppercase shadow-[8px_8px_0px_#000] impact-btn text-sm tracking-widest animate-pulse-glow"
            >
              MENGERTI! 🚀
            </button>
          </div>
        </div>

        {/* Subtle inner glow for depth */}
        <div className="absolute inset-0 border-[1px] border-white/10 rounded-[3rem] pointer-events-none"></div>
      </div>
    </div>
  );
};

export default Guide;
