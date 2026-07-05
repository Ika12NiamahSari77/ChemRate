
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ChapterMapProps {
  onBack: () => void;
  onHome: () => void;
  onNext: () => void;
}

const definitions: Record<string, string> = {
  "LAJU REAKSI": "Perubahan konsentrasi reaktan atau produk terhadap waktu. Didefinisikan sebagai laju pengurangan reaktan atau penambahan produk per satuan waktu.",
  "Konsep Laju Reaksi": "Pemahaman dasar mengenai bagaimana kecepatan suatu reaksi kimia diukur dan dinyatakan secara kuantitatif.",
  "Pengertian Laju Reaksi": "Besarnya perubahan perubahan konsentrasi per satuan waktu (Δ[C]/Δt). Menurut Raymond Chang, laju reaksi adalah perubahan konsentrasi reaktan atau produk terhadap waktu.",
  "Hukum Laju Reaksi": "Persamaan yang menyatakan hubungan antara laju reaksi dengan konstanta laju dan konsentrasi reaktan.",
  "Orde Reaksi": "Pangkat konsentrasi reaktan dalam persamaan laju reaksi yang menunjukkan pengaruh konsentrasi terhadap laju reaksi.",
  "Orde Reaksi 0": "Laju reaksi tidak bergantung pada konsentrasi reaktan.",
  "Orde Reaksi 1": "Laju reaksi berbanding lurus dengan konsentrasi reaktan.",
  "Orde Reaksi 2": "Laju reaksi berbanding lurus dengan kuadrat konsentrasi reaktan.",
  "Grafik Orde": "Visualisasi matematis yang menunjukkan karakteristik masing-masing orde reaksi.",
  "Teori Tumbukan": "Model yang menjelaskan bahwa reaksi kimia terjadi karena adanya tumbukan antar partikel yang efektif.",
  "Tumbukan Efektif": "Tumbukan yang memiliki energi cukup dan orientasi yang tepat untuk menghasilkan reaksi.",
  "Energi Aktivasi": "Energi minimum yang diperlukan agar molekul dapat bereaksi saat bertumbukan.",
  "Faktor Yang Mempengaruhi Laju Reaksi": "Berbagai kondisi yang dapat mempercepat atau memperlambat jalannya reaksi kimia.",
  "Konsentrasi": "Semakin besar konsentrasi, semakin banyak partikel, sehingga peluang tumbukan efektif semakin besar.",
  "Suhu": "Peningkatan suhu meningkatkan energi kinetik rata-rata partikel, memperbanyak jumlah tumbukan efektif.",
  "Luas Permukaan": "Semakin luas permukaan bidang sentuh zat padat, semakin banyak peluang partikel untuk bertumbukan.",
  "Katalis": "Zat yang mempercepat laju reaksi dengan cara menurunkan energi aktivasi.",
  "Katalis Homogen": "Katalis yang memiliki fase yang sama dengan reaktan (misal: gas dengan gas).",
  "Katalis Heterogen": "Katalis yang memiliki fase berbeda dengan reaktan (misal: padat dengan cair)."
};

const videoUrls: Record<string, string | string[]> = {
  "LAJU REAKSI": "https://www.youtube.com/embed/U-uYbtpNtBo",
  "Konsep Laju Reaksi": "https://www.youtube.com/embed/1twEZcSAIwE",
  "Pengertian Laju Reaksi": "https://www.youtube.com/embed/yb0J0Yr0kSQ",
  "Teori Tumbukan": [
    "https://www.youtube.com/embed/9wS-z9WOgAs",
    "https://www.youtube.com/embed/WMflz3qyyVQ",
    "https://www.youtube.com/embed/-KRxsg-roPw"
  ],
  "Tumbukan Efektif": [
    "https://www.youtube.com/embed/WMflz3qyyVQ",
    "https://www.youtube.com/embed/-KRxsg-roPw"
  ],
  "Energi Aktivasi": [
    "https://www.youtube.com/embed/WMflz3qyyVQ",
    "https://www.youtube.com/embed/-KRxsg-roPw"
  ],
  "Faktor Yang Mempengaruhi Laju Reaksi": "https://www.youtube.com/embed/pRWSzuruS5s",
  "Hukum Laju Reaksi": "https://www.youtube.com/embed/QPSxYsnknbs",
  "Orde Reaksi": "https://www.youtube.com/embed/yflgR9AunD0",
  "Konsentrasi": "https://www.youtube.com/embed/32CIu-gps80",
  "Suhu": "https://www.youtube.com/embed/R3Us9c9vtiI",
  "Luas Permukaan": "https://www.youtube.com/embed/QxaZlC-BvhY",
  "Katalis": "https://www.youtube.com/embed/gUtbcAQrJnc",
  "Katalis Homogen": "https://www.youtube.com/embed/IeAcfUMF_tc",
  "Katalis Heterogen": "https://www.youtube.com/embed/IeAcfUMF_tc",
  "Persamaan Laju Reaksi": [
    "https://www.youtube.com/embed/yflgR9AunD0",
    "https://www.youtube.com/embed/YWgIVV4Ie9c",
    "https://www.youtube.com/embed/EMDeWkMhavM"
  ],
  "Konstanta Laju Reaksi": [
    "https://www.youtube.com/embed/yflgR9AunD0",
    "https://www.youtube.com/embed/YWgIVV4Ie9c",
    "https://www.youtube.com/embed/EMDeWkMhavM"
  ],
  "Orde Reaksi 0": [
    "https://www.youtube.com/embed/yflgR9AunD0",
    "https://www.youtube.com/embed/YWgIVV4Ie9c",
    "https://www.youtube.com/embed/EMDeWkMhavM"
  ],
  "Orde Reaksi 1": [
    "https://www.youtube.com/embed/yflgR9AunD0",
    "https://www.youtube.com/embed/YWgIVV4Ie9c",
    "https://www.youtube.com/embed/EMDeWkMhavM"
  ],
  "Orde Reaksi 2": [
    "https://www.youtube.com/embed/yflgR9AunD0",
    "https://www.youtube.com/embed/YWgIVV4Ie9c",
    "https://www.youtube.com/embed/EMDeWkMhavM"
  ],
  "Grafik Orde": [
    "https://www.youtube.com/embed/yflgR9AunD0",
    "https://www.youtube.com/embed/YWgIVV4Ie9c",
    "https://www.youtube.com/embed/EMDeWkMhavM"
  ]
};

const simUrls: Record<string, string> = {
  "LAJU REAKSI": "https://phet.colorado.edu/in/simulations/reactions-and-rates"
};

const moduleUrls: Record<string, string> = {
  "LAJU REAKSI": "https://anyflip.com/lgrfw/dykd/basic"
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { type: "spring" as const, stiffness: 260, damping: 20 }
  }
};

const Node = ({ 
  label, 
  className = "", 
  variant = "default",
  isSelected = false,
  onClick
}: { 
  label: string, 
  className?: string, 
  variant?: "default" | "tall" | "main" | "pillar" | "sub",
  isSelected?: boolean,
  onClick: () => void
}) => {
  const baseStyles = "border-[3px] border-black font-black transition-all duration-200 flex items-center justify-center text-center leading-tight hover:-translate-y-1 hover:-translate-x-1 active:scale-95 uppercase tracking-tight z-10";
  
  const variants = {
    main: "bg-[#fbbf24] text-black px-12 py-5 text-xl rounded-xl shadow-[10px_10px_0px_#000] italic",
    pillar: "px-10 py-4 text-base rounded-xl shadow-[8px_8px_0px_#000]",
    tall: "w-24 h-48 px-2 text-sm rounded-xl shadow-[8px_8px_0px_#000]",
    sub: "min-w-[140px] py-2 px-4 text-[10px] rounded-full shadow-[4px_4px_0px_#000]",
    default: "min-w-[120px] py-2 px-4 text-[11px] rounded-xl shadow-[6px_6px_0px_#000]"
  };

  return (
    <motion.button
      variants={itemVariants}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={cn(
        baseStyles,
        variants[variant],
        isSelected ? 'ring-4 ring-yellow-300 scale-105' : '',
        className
      )}
    >
      {label}
    </motion.button>
  );
};

const Line = ({ orientation = "v", length = "h-8", color = "bg-white", className = "" }: { orientation?: "v" | "h", length?: string, color?: string, className?: string }) => (
  <div className={cn(
    orientation === "v" ? `w-[2px] ${length}` : `h-[2px] ${length}`,
    color,
    className
  )} />
);

const ChapterMap: React.FC<ChapterMapProps> = ({ onBack, onHome, onNext }) => {
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-transparent py-12 flex flex-col items-center select-none relative overflow-x-auto overflow-y-auto custom-scrollbar" onClick={() => setSelectedNode(null)}>
      
      {/* Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center mb-16 z-20"
      >
        <div className="relative mb-6">
          <div className="bg-yellow-400 border-[6px] border-black px-16 py-4 shadow-[12px_12px_0px_#000] -skew-x-12">
            <h1 className="text-5xl md:text-6xl font-black text-black italic tracking-tighter uppercase comic-font skew-x-12">
              CHAPTER MAP
            </h1>
          </div>
        </div>
        <div className="bg-black px-8 py-2 rounded-full border-[3px] border-black shadow-[6px_6px_0px_rgba(0,0,0,0.3)]">
          <span className="text-yellow-400 font-black text-sm tracking-[0.2em] uppercase">
            PETA INTELIJEN MATERI 👮‍♂️
          </span>
        </div>
        <p className="mt-6 max-w-2xl text-center text-slate-800 font-bold bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm p-4 rounded-xl border-2 border-black/20 dark:border-amber-200/20 shadow-sm mx-auto">
          <span className="text-xl">💡</span> Klik pada setiap kotak bagan untuk membuka intelijen materi. Kamu akan menemukan definisi singkat, video penjelasan, simulasi PhET, atau flipbook (modul pembelajaran) untuk memperkuat pemahamanmu!
        </p>
      </motion.div>

      {/* Map Content */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center min-w-[1400px] pb-40 scale-[0.75] origin-top"
      >
        {/* Central Node */}
        <div className="flex flex-col items-center">
          <Node 
            label="LAJU REAKSI" 
            variant="main"
            isSelected={selectedNode === "LAJU REAKSI"}
            onClick={() => setSelectedNode("LAJU REAKSI")}
          />
          <Line length="h-16" color="bg-white/60" />
        </div>

        {/* Main Connector Line System */}
        <div className="w-full grid grid-cols-3 h-16">
          <div className="flex flex-col items-center relative text-center">
            <div className="absolute top-0 right-0 left-1/2 h-[2px] bg-white/40"></div>
            <Line length="h-full" color="bg-white/40" />
          </div>
          <div className="flex flex-col items-center relative text-center">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-white/60"></div>
            <Line length="h-full" color="bg-white/60" />
          </div>
          <div className="flex flex-col items-center relative text-center">
            <div className="absolute top-0 left-0 right-1/2 h-[2px] bg-white/40"></div>
            <Line length="h-full" color="bg-white/40" />
          </div>
        </div>

        {/* Three Pillars */}
        <div className="w-full grid grid-cols-3 items-start px-10 gap-0">
          
          {/* Pillar 1: Konsep */}
          <div className="flex flex-col items-center px-4">
            <Node 
              label="Konsep Laju Reaksi" 
              variant="pillar"
              className="bg-[#10b981] text-black w-full"
              isSelected={selectedNode === "Konsep Laju Reaksi"}
              onClick={() => setSelectedNode("Konsep Laju Reaksi")}
            />
            <Line length="h-12" color="bg-[#10b981]" />
            <div className="w-full relative h-12">
              <div className="absolute top-0 left-[25%] right-[25%] h-[2px] bg-[#10b981]"></div>
              <div className="w-full flex h-full">
                <div className="flex-1 flex justify-center"><Line length="h-full" color="bg-[#10b981]" /></div>
                <div className="flex-1 flex justify-center"><Line length="h-full" color="bg-[#10b981]" /></div>
              </div>
            </div>
            
            <div className="flex items-start gap-8 w-full">
              {/* Branch 1.1: Pengertian */}
              <div className="flex-1 flex flex-col items-center">
                <Node 
                  label="Pengertian Laju Reaksi" 
                  variant="tall"
                  className="bg-white text-black border-[#10b981]"
                  isSelected={selectedNode === "Pengertian Laju Reaksi"}
                  onClick={() => setSelectedNode("Pengertian Laju Reaksi")}
                />
              </div>
              
              {/* Branch 1.2: Hukum Laju */}
              <div className="flex-1 flex flex-col items-center">
                <Node 
                  label="Hukum Laju Reaksi" 
                  className="bg-white text-black border-[#10b981]"
                  isSelected={selectedNode === "Hukum Laju Reaksi"}
                  onClick={() => setSelectedNode("Hukum Laju Reaksi")}
                />
                <div className="flex items-start">
                  <Line length="h-[400px]" color="bg-[#10b981]" />
                  <div className="flex flex-col gap-4 pt-8">
                    <div className="flex items-center">
                      <Line orientation="h" length="w-6" color="bg-[#10b981]" />
                      <Node label="Persamaan Laju Reaksi" variant="sub" className="bg-emerald-200" onClick={() => setSelectedNode("Persamaan Laju Reaksi")} isSelected={selectedNode === "Persamaan Laju Reaksi"} />
                    </div>
                    <div className="flex items-center">
                      <Line orientation="h" length="w-6" color="bg-[#10b981]" />
                      <Node label="Konstanta Laju Reaksi" variant="sub" className="bg-emerald-200" onClick={() => setSelectedNode("Konstanta Laju Reaksi")} isSelected={selectedNode === "Konstanta Laju Reaksi"} />
                    </div>
                    
                    {/* Nested Orde Reaksi Branch */}
                    <div className="flex flex-col">
                      <div className="flex items-center">
                        <Line orientation="h" length="w-6" color="bg-[#10b981]" />
                        <Node label="Orde Reaksi" variant="sub" className="bg-teal-300 font-bold" onClick={() => setSelectedNode("Orde Reaksi")} isSelected={selectedNode === "Orde Reaksi"} />
                      </div>
                      <div className="flex items-start ml-[1.5rem]">
                        <Line length="h-48" color="bg-teal-400" />
                        <div className="flex flex-col gap-2 pt-4">
                          <div className="flex items-center">
                            <Line orientation="h" length="w-4" color="bg-teal-400" />
                            <Node label="Orde Reaksi 0" variant="sub" className="bg-teal-100 py-1" onClick={() => setSelectedNode("Orde Reaksi 0")} isSelected={selectedNode === "Orde Reaksi 0"} />
                          </div>
                          <div className="flex items-center">
                            <Line orientation="h" length="w-4" color="bg-teal-400" />
                            <Node label="Orde Reaksi 1" variant="sub" className="bg-teal-100 py-1" onClick={() => setSelectedNode("Orde Reaksi 1")} isSelected={selectedNode === "Orde Reaksi 1"} />
                          </div>
                          <div className="flex items-center">
                            <Line orientation="h" length="w-4" color="bg-teal-400" />
                            <Node label="Orde Reaksi 2" variant="sub" className="bg-teal-100 py-1" onClick={() => setSelectedNode("Orde Reaksi 2")} isSelected={selectedNode === "Orde Reaksi 2"} />
                          </div>
                          <div className="flex items-center mt-2">
                            <Line orientation="h" length="w-4" color="bg-teal-400" />
                            <Node label="Grafik Orde" variant="sub" className="bg-teal-200 py-1 border-dashed" onClick={() => setSelectedNode("Grafik Orde")} isSelected={selectedNode === "Grafik Orde"} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Pillar 2: Teori Tumbukan */}
          <div className="flex flex-col items-center px-4">
            <Node 
              label="Teori Tumbukan" 
              variant="pillar"
              className="bg-[#a855f7] text-white w-full"
              isSelected={selectedNode === "Teori Tumbukan"}
              onClick={() => setSelectedNode("Teori Tumbukan")}
            />
            <Line length="h-12" color="bg-[#a855f7]" />
            <div className="w-full relative h-12">
              <div className="absolute top-0 left-[25%] right-[25%] h-[2px] bg-[#a855f7]"></div>
              <div className="w-full flex h-full">
                <div className="flex-1 flex justify-center"><Line length="h-full" color="bg-[#a855f7]" /></div>
                <div className="flex-1 flex justify-center"><Line length="h-full" color="bg-[#a855f7]" /></div>
              </div>
            </div>
            <div className="flex gap-12 w-full">
              <div className="flex-1 flex justify-center">
                <Node label="Tumbukan Efektif" className="bg-white text-black border-[#a855f7]" onClick={() => setSelectedNode("Tumbukan Efektif")} isSelected={selectedNode === "Tumbukan Efektif"} />
              </div>
              <div className="flex-1 flex justify-center">
                <Node label="Energi Aktivasi" className="bg-white text-black border-[#a855f7]" onClick={() => setSelectedNode("Energi Aktivasi")} isSelected={selectedNode === "Energi Aktivasi"} />
              </div>
            </div>
          </div>

          {/* Pillar 3: Faktor */}
          <div className="flex flex-col items-center px-4">
            <Node 
              label="Faktor Yang Mempengaruhi Laju Reaksi" 
              variant="pillar"
              className="bg-[#f97316] text-white w-full"
              isSelected={selectedNode === "Faktor Yang Mempengaruhi Laju Reaksi"}
              onClick={() => setSelectedNode("Faktor Yang Mempengaruhi Laju Reaksi")}
            />
            <Line length="h-12" color="bg-[#f97316]" />
            <div className="w-full relative h-12">
              <div className="absolute top-0 left-[12.5%] right-[12.5%] h-[2px] bg-[#f97316]"></div>
              <div className="w-full flex h-full">
                <div className="flex-1 flex justify-center"><Line length="h-full" color="bg-[#f97316]" /></div>
                <div className="flex-1 flex justify-center"><Line length="h-full" color="bg-[#f97316]" /></div>
                <div className="flex-1 flex justify-center"><Line length="h-full" color="bg-[#f97316]" /></div>
                <div className="flex-1 flex justify-center"><Line length="h-full" color="bg-[#f97316]" /></div>
              </div>
            </div>
            
            <div className="flex items-start gap-8 w-full">
              <div className="flex-1 flex flex-col items-center">
                <Node label="Konsentrasi" variant="tall" className="bg-white text-black border-[#f97316]" onClick={() => setSelectedNode("Konsentrasi")} isSelected={selectedNode === "Konsentrasi"} />
              </div>
              <div className="flex-1 flex flex-col items-center">
                <Node label="Suhu" variant="tall" className="bg-white text-black border-[#f97316]" onClick={() => setSelectedNode("Suhu")} isSelected={selectedNode === "Suhu"} />
              </div>
              <div className="flex-1 flex flex-col items-center">
                <Node label="Luas Permukaan" variant="tall" className="bg-white text-black border-[#f97316]" onClick={() => setSelectedNode("Luas Permukaan")} isSelected={selectedNode === "Luas Permukaan"} />
              </div>
              <div className="flex-1 flex flex-col items-center">
                <Node label="Katalis" className="bg-white text-black" onClick={() => setSelectedNode("Katalis")} isSelected={selectedNode === "Katalis"} />
                <div className="flex items-start">
                  <Line length="h-32" color="bg-[#f97316]" />
                  <div className="flex flex-col gap-3 pt-6">
                    <div className="flex items-center">
                      <Line orientation="h" length="w-4" color="bg-[#f97316]" />
                      <Node label="Katalis Homogen" variant="sub" className="bg-orange-200" onClick={() => setSelectedNode("Katalis Homogen")} isSelected={selectedNode === "Katalis Homogen"} />
                    </div>
                    <div className="flex items-center">
                      <Line orientation="h" length="w-4" color="bg-[#f97316]" />
                      <Node label="Katalis Heterogen" variant="sub" className="bg-orange-200" onClick={() => setSelectedNode("Katalis Heterogen")} isSelected={selectedNode === "Katalis Heterogen"} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </motion.div>

      {/* Popup Definition Panel */}
      <AnimatePresence>
        {selectedNode && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 100, x: "-50%" }}
            animate={{ opacity: 1, scale: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, scale: 0.8, y: 100, x: "-50%" }}
            className="fixed bottom-24 left-1/2 w-[90%] max-w-xl z-[100]"
          >
            <div className="bg-white p-6 rounded-[2rem] border-[6px] border-black shadow-[15px_15px_0px_rgba(0,0,0,0.8)] relative max-h-[70vh] overflow-y-auto custom-scrollbar">
              <button 
                onClick={(e) => { e.stopPropagation(); setSelectedNode(null); }}
                className="absolute top-2 right-2 bg-red-600 text-white border-[4px] border-black w-10 h-10 flex items-center justify-center font-black text-xl hover:scale-110 transition-transform shadow-[4px_4px_0px_#000] z-50"
              >
                ✕
              </button>
              <h3 className="text-xl font-black text-amber-600 mb-4 uppercase tracking-tighter flex items-center gap-2 comic-font italic">
                <div className="w-3 h-6 bg-yellow-400 border-2 border-black -rotate-12"></div>
                {selectedNode}
              </h3>
              <div className="bg-slate-50 border-[2px] border-black p-4 rounded-xl italic text-slate-900 text-base leading-relaxed font-bold mb-4">
                "{definitions[selectedNode] || "Data intelijen sedang dienkripsi..."}"
              </div>
              {simUrls[selectedNode] && (
                <div className="mb-4 flex flex-wrap gap-3">
                  <a 
                    href={simUrls[selectedNode]} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-emerald-500 text-white px-6 py-3 rounded-xl border-[3px] border-black font-black shadow-[4px_4px_0px_#000] hover:scale-105 transition-transform uppercase text-sm"
                  >
                    🎮 Buka Simulasi PhET
                  </a>
                  {moduleUrls[selectedNode] && (
                    <a 
                      href={moduleUrls[selectedNode]} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-amber-400 text-black px-6 py-3 rounded-xl border-[3px] border-black font-black shadow-[4px_4px_0px_#000] hover:scale-105 transition-transform uppercase text-sm"
                    >
                      📖 Buka Modul Pembelajaran
                    </a>
                  )}
                </div>
              )}
              {videoUrls[selectedNode] && (
                <div className="flex flex-col gap-4">
                  {(Array.isArray(videoUrls[selectedNode]) ? videoUrls[selectedNode] : [videoUrls[selectedNode]]).map((url, idx) => (
                    <div key={idx} className="aspect-video w-full border-[3px] border-black rounded-xl overflow-hidden shadow-[6px_6px_0px_#000] flex-shrink-0">
                      <iframe 
                        width="100%" 
                        height="100%" 
                        src={url} 
                        title={`YouTube video player ${idx + 1}`} 
                        frameBorder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                        allowFullScreen
                      ></iframe>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation Buttons */}
      <div className="fixed bottom-6 left-0 right-0 px-6 flex justify-between items-center z-40">
        <button onClick={onBack} className="bg-white text-black px-4 py-2 rounded-lg font-bold border-2 border-black shadow-[2px_2px_0px_#000] hover:bg-slate-50 active:translate-y-0.5 active:shadow-none transition-all">
          ← Kembali
        </button>
        <button onClick={onHome} className="bg-amber-400 text-black px-4 py-2 rounded-lg font-bold border-2 border-black shadow-[2px_2px_0px_#000] hover:bg-yellow-300 active:translate-y-0.5 active:shadow-none transition-all">
          Menu Utama
        </button>
        <button onClick={onNext} className="bg-yellow-400 text-black px-6 py-2 rounded-lg font-bold border-2 border-black shadow-[2px_2px_0px_#000] hover:bg-yellow-300 active:translate-y-0.5 active:shadow-none transition-all">
          Lanjut Kuis! 🚀
        </button>
      </div>
    </div>
  );
};

export default ChapterMap;
