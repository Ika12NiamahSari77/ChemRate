
import React from 'react';

interface ConceptMapProps {
  onBack: () => void;
  onHome: () => void;
  onNext: () => void;
}

const ConceptMap: React.FC<ConceptMapProps> = ({ onBack, onHome, onNext }) => {
  return (
    <div className="max-w-5xl mx-auto py-12 px-6">
      <div className="glass p-10 rounded-3xl shadow-lg text-center">
        <h2 className="text-3xl font-bold mb-8 text-blue-800">Chapter Map: Laju Reaksi</h2>
        
        <div className="relative p-8 border-2 border-dashed border-blue-200 rounded-2xl bg-white/50">
          <div className="flex flex-col items-center gap-8">
            <div className="bg-blue-600 text-white p-4 rounded-xl shadow-md w-48 font-bold">LAJU REAKSI</div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
              <div className="space-y-4">
                <div className="bg-emerald-500 text-white p-3 rounded-lg text-sm">Teori Tumbukan</div>
                <div className="text-gray-400">↓</div>
                <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-lg text-xs text-emerald-800">Tumbukan Efektif & Energi Aktivasi</div>
              </div>
              
              <div className="space-y-4">
                <div className="bg-blue-500 text-white p-3 rounded-lg text-sm">Faktor-faktor Laju</div>
                <div className="text-gray-400">↓</div>
                <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg text-xs text-blue-800 text-left list-disc list-inside">
                  <li>Konsentrasi</li>
                  <li>Suhu</li>
                  <li>Luas Permukaan</li>
                  <li>Katalis</li>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-purple-500 text-white p-3 rounded-lg text-sm">Persamaan Laju</div>
                <div className="text-gray-400">↓</div>
                <div className="bg-purple-50 border border-purple-200 p-3 rounded-lg text-xs text-purple-800">Orde Reaksi & Konstanta Laju</div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mt-12 justify-center sm:justify-between">
          <button onClick={onBack} className="px-6 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200">Back</button>
          <button onClick={onHome} className="px-6 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200">Home</button>
          <button onClick={onNext} className="px-8 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Mulai Kuis</button>
        </div>
      </div>
    </div>
  );
};

export default ConceptMap;
