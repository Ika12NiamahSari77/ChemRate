
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export interface MotivationalData {
  motivation: string;
  action: string;
  timestamp: number;
  isFallback?: boolean;
}

const CACHE_KEY = 'chemrate_motivation_cache';
const CACHE_DURATION = 1000 * 60 * 5; 

// A diverse pool of local fallbacks to ensure variety even when API quota is exhausted
const LOCAL_FALLBACK_POOL: Omit<MotivationalData, 'timestamp'>[] = [
  {
    motivation: "Energi aktivasi kesuksesanmu dimulai dari satu langkah kecil hari ini.",
    action: "Buka buku catatanmu dan tuliskan satu hal yang paling membuatmu penasaran tentang cara kerja katalis."
  },
  {
    motivation: "Jadilah seperti reaksi eksoterm, pancarkan energi positif ke lingkungan sekitarmu!",
    action: "Tuliskan 3 target belajar kimia untuk minggu ini di selembar kertas dan tempel di meja belajarmu."
  },
  {
    motivation: "Konsentrasi tinggi bukan hanya tentang larutan, tapi juga tentang fokusmu saat menghadapi tantangan.",
    action: "Matikan notifikasi HP selama 25 menit (Teknik Pomodoro) dan selesaikan satu soal perhitungan laju reaksi."
  },
  {
    motivation: "Suhu yang tinggi mempercepat reaksi, semangat yang membara mempercepat pencapaian mimpimu.",
    action: "Coba jelaskan konsep Teori Tumbukan kepada teman atau bahkan ke cermin untuk memperkuat ingatanmu."
  },
  {
    motivation: "Katalis tidak ikut habis bereaksi, ia hanya mempermudah jalan. Temukan 'katalis' dalam belajarmu!",
    action: "Cari satu video praktikum laju reaksi di YouTube dan amati bagaimana luas permukaan mempengaruhi kecepatan warna berubah."
  },
  {
    motivation: "Orde reaksi nol berarti laju konstan. Namun dalam belajar, jadilah orde satu: semakin banyak usaha, semakin cepat hasil!",
    action: "Gambarkan grafik hubungan konsentrasi vs waktu untuk orde 0, 1, dan 2 untuk membedakan karakternya secara visual."
  }
];

export const getMotivationalQuote = async (forceRefresh = false): Promise<MotivationalData> => {
  if (!forceRefresh) {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      try {
        const parsed: MotivationalData = JSON.parse(cached);
        const isExpired = Date.now() - parsed.timestamp > CACHE_DURATION;
        if (!isExpired) return parsed;
      } catch (e) {
        console.error("Cache error:", e);
      }
    }
  }

  // Helper to get a random fallback that isn't the same as the current one if possible
  const getRandomFallback = (): MotivationalData => {
    const cachedRaw = localStorage.getItem(CACHE_KEY);
    let currentIndex = -1;
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw);
      currentIndex = LOCAL_FALLBACK_POOL.findIndex(f => f.motivation === cached.motivation);
    }
    
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * LOCAL_FALLBACK_POOL.length);
    } while (randomIndex === currentIndex && LOCAL_FALLBACK_POOL.length > 1);
    
    return {
      ...LOCAL_FALLBACK_POOL[randomIndex],
      timestamp: Date.now(),
      isFallback: true
    };
  };

  try {
    const now = new Date();
    const timeContext = now.getHours() < 12 ? "pagi" : now.getHours() < 18 ? "siang" : "malam";
    
    const randomSeed = Math.random().toString(36).substring(7);
    const focusTopics = ["Suhu", "Konsentrasi", "Luas Permukaan", "Katalis", "Teori Tumbukan", "Hukum Laju", "Orde Reaksi"];
    const randomFocus = focusTopics[Math.floor(Math.random() * focusTopics.length)];
    const personas = ["Filosofis", "Energik/Semangat", "Lucu/Humoris", "Tenang/Zen", "Puitis", "To-the-point"];
    const randomPersona = personas[Math.floor(Math.random() * personas.length)];

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `[Request ID: ${randomSeed}]
      Berikan satu kalimat motivasi pendek dan satu tindakan nyata untuk siswa Kimia SMA.
      
      KONTEKS:
      - Waktu: ${timeContext}
      - Topik Laju Reaksi: ${randomFocus}
      - Gaya: ${randomPersona}
      
      ATURAN:
      1. MOTIVASI: Kreatif, analogi kimia unik.
      2. TINDAKAN: Spesifik, bisa dilakukan < 1 menit.
      3. OUTPUT: Harus JSON.`,
      config: {
        temperature: 1.0,
        topP: 0.95,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            motivation: { type: Type.STRING },
            action: { type: Type.STRING },
          },
          required: ['motivation', 'action'],
        },
      },
    });

    const result = JSON.parse(response.text);
    const finalData: MotivationalData = {
      motivation: result.motivation,
      action: result.action,
      timestamp: Date.now(),
      isFallback: false
    };

    localStorage.setItem(CACHE_KEY, JSON.stringify(finalData));
    return finalData;

  } catch (error: any) {
    console.warn("Gemini API Error (likely 429 Quota): Using local random fallback pool.");
    const fallback = getRandomFallback();
    // We still save the fallback to cache so the next "non-force" load sees it
    localStorage.setItem(CACHE_KEY, JSON.stringify(fallback));
    return fallback;
  }
};
